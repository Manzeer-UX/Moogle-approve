import { PiUploadSimple } from "react-icons/pi";
import { iconSvg } from "@/components/ui/icon-svg";
import { DEFAULT_COUNTRY, DIAL_CODES, dialLabel } from "./dial-codes";

/**
 * The contact form's fields, labels and placeholders, the same as the mooglelabs.com form:
 * Name *, Email *, Phone Number * (with a country picker), Company Name, Message and one
 * attachment. Used by the React forms (components/home/ContactForm.tsx) and, as HTML, by the
 * inner pages' #f form (components/inner/InnerPage.tsx). Field ids: nm, em, cc, ph, co, idea, att.
 */
export const FIELDS = {
  name: { label: "Name *", placeholder: "Enter your full name" },
  email: { label: "Email *", placeholder: "Enter your email address" },
  // Short: the field shares its column with the country picker, and a longer hint was cut off.
  phone: { label: "Phone Number *", placeholder: "Phone number" },
  company: { label: "Company Name", placeholder: "Enter your company name" },
  message: { label: "Message", placeholder: "Tell us about your project or inquiry..." },
  attachments: {
    drop: "Drag & drop files here or",
    browse: "browse files",
    hint: "Support for PDF, DOCX, images, PPT, and all file types • Max 10MB per file • Up to 1 file",
  },
} as const;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** The <option>s of the country picker: "India +91", as on mooglelabs.com. */
export const countryOptionsHtml = (selected = DEFAULT_COUNTRY) =>
  DIAL_CODES.map(
    (d) => `<option value="${d.iso}"${d.iso === selected ? " selected" : ""}>${esc(d.name)} ${d.dial}</option>`,
  ).join("");

/** The attachment box's upload icon (Phosphor, from react-icons), as HTML for both forms. */
export const UPLOAD_ICON = iconSvg(PiUploadSimple, 'class="fl-drop-ic ri" aria-hidden="true" focusable="false"');

/**
 * The fields as HTML, for the inner pages' #f form (everything above its submit button). Required
 * fields carry `required` (the label's * alone is not announced), and each has an empty error
 * slot that components/inner/contact-form.ts fills and links with aria-describedby.
 */
export function contactFieldsHtml() {
  const f = FIELDS;
  const err = (id: string) => `<small class="fl-err" id="${id}-err" hidden></small>`;
  return `<div class="two">
      <div class="fl"><label for="nm">${f.name.label}</label><input id="nm" name="name" placeholder="${f.name.placeholder}" autocomplete="name" required>${err("nm")}</div>
      <div class="fl"><label for="em">${f.email.label}</label><input id="em" name="email" type="email" placeholder="${f.email.placeholder}" autocomplete="email" required>${err("em")}</div>
    </div>
    <div class="two">
      <div class="fl"><label for="ph">${f.phone.label}</label><div class="fl-phone"><div class="fl-cc"><span aria-hidden="true">${dialLabel(DEFAULT_COUNTRY)}</span><select id="cc" aria-label="Country code" autocomplete="tel-country-code">${countryOptionsHtml()}</select></div><input id="ph" name="phone" type="tel" placeholder="${f.phone.placeholder}" autocomplete="tel-national" required></div>${err("ph")}</div>
      <div class="fl"><label for="co">${f.company.label}</label><input id="co" name="company" placeholder="${f.company.placeholder}" autocomplete="organization"></div>
    </div>
    <div class="fl"><label for="idea">${f.message.label}</label><textarea id="idea" name="message" placeholder="${esc(f.message.placeholder)}"></textarea></div>
    <div class="fl"><label class="fl-drop" for="att">${UPLOAD_ICON}<span>${esc(f.attachments.drop)} <b>${f.attachments.browse}</b></span><small>${esc(f.attachments.hint)}</small><em hidden></em></label><input id="att" class="fl-drop-in" name="attachments" type="file">${err("att")}</div>`;
}

/** Keeps the closed country picker's label ("IN +91") in step with its value. */
export function syncCountryLabel(select: HTMLSelectElement | null) {
  const label = select?.previousElementSibling;
  if (select && label) label.textContent = dialLabel(select.value);
}

/**
 * Drag and drop onto the attachment box: the dropped file (one, as on mooglelabs.com) goes into
 * the file input, and the box shows its name.
 */
export function wireDropZone(box: HTMLElement, input: HTMLInputElement, signal: AbortSignal) {
  const name = box.querySelector("em");
  const show = () => {
    const file = input.files?.[0];
    if (!name) return;
    name.textContent = file ? file.name : "";
    name.hidden = !file;
  };
  const on = <K extends keyof HTMLElementEventMap>(type: K, fn: (e: HTMLElementEventMap[K]) => void) =>
    box.addEventListener(type, fn, { signal });
  on("dragover", (e) => {
    e.preventDefault();
    box.classList.add("over");
  });
  on("dragleave", () => box.classList.remove("over"));
  on("drop", (e) => {
    e.preventDefault();
    box.classList.remove("over");
    const file = e.dataTransfer?.files[0];
    if (!file) return;
    const dt = new DataTransfer();
    dt.items.add(file);
    input.files = dt.files;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
  input.addEventListener("change", show, { signal });
  input.form?.addEventListener("reset", () => setTimeout(show), { signal });
}
