import { sendContact, validateContact, type ContactErrors, type ContactFields } from "@/components/forms/contact";
import { syncCountryLabel, wireDropZone } from "@/components/forms/contact-fields";
import { DEFAULT_COUNTRY, findCountry } from "@/components/forms/dial-codes";
import { failureMessage, keepPhoneChars } from "@/components/forms/validation";
import { fetchVisitorCountry } from "@/lib/api/client";

/** Field ids in the inner pages' HTML form (#f), by validation key. */
const FIELD_IDS: Record<keyof ContactErrors, string> = { name: "nm", email: "em", phone: "ph", attachments: "att" };

/**
 * The inner pages' contact form (#f, static HTML in src/content/pages): validates, posts to
 * POST /api/contact and shows #done on success or #ferr on failure. Same rules as the React
 * #talk form (components/forms/contact.ts).
 */
export function wireContactForm(form: HTMLFormElement, signal: AbortSignal) {
  const field = <T extends HTMLElement>(id: string) => form.querySelector<T>(`#${id}`);
  const value = (id: string) => field<HTMLInputElement>(id)?.value ?? "";
  const country = field<HTMLSelectElement>("cc");
  const error = field<HTMLElement>("ferr");
  const done = field<HTMLElement>("done");
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');

  // Letters and symbols can't be typed or pasted into the phone number.
  const phone = field<HTMLInputElement>("ph");
  phone?.setAttribute("inputmode", "tel");
  phone?.addEventListener("input", () => keepPhoneChars(phone), { signal });

  // The closed country picker shows "IN +91"; files can be dropped onto the attachment box.
  country?.addEventListener("change", () => syncCountryLabel(country), { signal });
  const box = form.querySelector<HTMLElement>(".fl-drop");
  const files = field<HTMLInputElement>("att");
  if (box && files) wireDropZone(box, files, signal);

  // Preselect the visitor's country when the backend can tell.
  fetchVisitorCountry().then((c) => {
    const match = findCountry(c);
    if (match && country && !signal.aborted) {
      country.value = match.iso;
      syncCountryLabel(country);
    }
  });

  const showError = (message: string | null) => {
    if (!error) return;
    error.textContent = message ?? "";
    error.hidden = !message;
  };

  let sending = false;
  form.addEventListener(
    "submit",
    async (e) => {
      e.preventDefault();
      if (sending) return;

      const fields: ContactFields = {
        name: value("nm"),
        email: value("em"),
        phone: value("ph"),
        country: country?.value || DEFAULT_COUNTRY,
        company: value("co"),
        message: value("idea"),
        files: Array.from(field<HTMLInputElement>("att")?.files ?? []),
      };

      const errors = validateContact(fields);
      let firstInvalid: HTMLElement | null = null;
      for (const [key, id] of Object.entries(FIELD_IDS)) {
        const input = field(id);
        const slot = field(`${id}-err`);
        const message = errors[key as keyof ContactErrors];
        if (message) {
          // The message sits under its field and is read out with it (aria-describedby).
          input?.setAttribute("aria-invalid", "true");
          if (slot) {
            slot.textContent = message;
            slot.hidden = false;
            input?.setAttribute("aria-describedby", slot.id);
          }
          firstInvalid ??= input;
        } else {
          input?.removeAttribute("aria-invalid");
          input?.removeAttribute("aria-describedby");
          if (slot) {
            slot.textContent = "";
            slot.hidden = true;
          }
        }
      }
      if (done) done.hidden = true;
      if (Object.keys(errors).length) {
        // Pages built before the error slots existed fall back to the single message.
        showError(field("nm-err") ? null : Object.values(errors).join(" "));
        // Keyboard and screen-reader users land on the first field to fix.
        firstInvalid?.focus();
        return;
      }

      showError(null);
      sending = true;
      if (button) {
        button.disabled = true;
        button.setAttribute("aria-busy", "true");
      }
      try {
        await sendContact(fields);
        const picked = country?.value;
        form.reset();
        if (country && picked) {
          country.value = picked;
          syncCountryLabel(country);
        }
        if (done) {
          done.hidden = false;
          // Focus the confirmation so it is announced and the visitor isn't left on a disabled button.
          done.setAttribute("tabindex", "-1");
          done.focus();
        }
      } catch (err) {
        showError(failureMessage(err));
      } finally {
        sending = false;
        if (button) {
          button.disabled = false;
          button.removeAttribute("aria-busy");
        }
      }
    },
    { signal },
  );
}
