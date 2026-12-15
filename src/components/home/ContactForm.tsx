"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { FIELDS, UPLOAD_ICON, wireDropZone } from "@/components/forms/contact-fields";
import { DEFAULT_COUNTRY, DIAL_CODES, dialLabel, findCountry } from "@/components/forms/dial-codes";
import { Recaptcha, type RecaptchaHandle } from "@/components/forms/Recaptcha";
import { sendContact, validateContact, type ContactErrors, type ContactFields } from "@/components/forms/contact";
import { failureMessage, keepPhoneChars } from "@/components/forms/validation";
import { fetchVisitorCountry } from "@/lib/api/client";
import "@/styles/contact-form.css";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string };

/**
 * Button text per form. "talk" is the #talk section; "contact" is the /contact-us page. The
 * fields themselves are the same in both, as on mooglelabs.com (forms/contact-fields.ts).
 */
const COPY = {
  talk: {
    submit: "Schedule a Technical Discovery Call",
    note: "Direct access to senior engineering leads · Zero obligation",
  },
  contact: {
    submit: "Send Message",
    note: "We reply within one business day · NDA available on request",
  },
} as const;

/** The contact form: sends to the backend (POST /api/contact) and confirms on success. */
export function ContactForm({ variant = "talk" }: { variant?: keyof typeof COPY }) {
  const copy = COPY[variant];
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [country, setCountry] = useState<string>(DEFAULT_COUNTRY);
  // The /contact-us form is protected by reCAPTCHA Enterprise (invisible, score-based).
  const withCaptcha = variant === "contact";
  const captchaRef = useRef<RecaptchaHandle>(null);
  const dropRef = useRef<HTMLLabelElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const formId = useId();

  // Files can be dropped onto the attachment box.
  useEffect(() => {
    if (!dropRef.current || !fileRef.current) return;
    const off = new AbortController();
    wireDropZone(dropRef.current, fileRef.current, off.signal);
    return () => off.abort();
  }, []);

  // Preselect the visitor's country when the backend can tell.
  useEffect(() => {
    let live = true;
    fetchVisitorCountry().then((c) => {
      const match = findCountry(c);
      if (live && match) setCountry(match.iso);
    });
    return () => {
      live = false;
    };
  }, []);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.kind === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (k: string) => String(data.get(k) ?? "");
    const fields: ContactFields = {
      name: text("name"),
      email: text("email"),
      phone: text("phone"),
      country,
      company: text("company"),
      message: text("message"),
      files: data.getAll("attachments").filter((f): f is File => f instanceof File && f.size > 0),
    };

    const found = validateContact(fields);
    // Shown before focus moves, so the field is announced together with its message.
    flushSync(() => setErrors(found));
    const firstInvalid = (["name", "email", "phone", "attachments"] as const).find((k) => found[k]);
    if (firstInvalid) {
      setStatus({ kind: "idle" });
      // Keyboard and screen-reader users land on the first field to fix.
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    if (withCaptcha) {
      // A fresh token for every submission (each one is valid for two minutes).
      try {
        if (!captchaRef.current) throw new Error("reCAPTCHA is not ready");
        fields.recaptchaToken = await captchaRef.current.getToken();
      } catch {
        setStatus({
          kind: "error",
          message: "We couldn't verify your request. Please check your connection and try again.",
        });
        return;
      }
    }
    try {
      await sendContact(fields);
      form.reset();
      flushSync(() => setStatus({ kind: "sent" }));
      // Focus the confirmation: it is announced, and focus doesn't stay on the submit button.
      doneRef.current?.focus();
    } catch (err) {
      setStatus({ kind: "error", message: failureMessage(err) });
    }
  };

  // Ids are per form instance: a page can hold more than one form.
  const invalid = (name: keyof ContactErrors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${formId}-${name}-err` : undefined,
  });
  const error = (name: keyof ContactErrors) =>
    errors[name] && (
      <small className="fl-err" id={`${formId}-${name}-err`}>
        {errors[name]}
      </small>
    );

  return (
    <form noValidate onSubmit={onSubmit} aria-label={variant === "contact" ? "Contact form" : "Request a discovery call"}>
      <div className="two">
        <div className="fl">
          <label htmlFor="nm">{FIELDS.name.label}</label>
          <input id="nm" name="name" placeholder={FIELDS.name.placeholder} autoComplete="name" required {...invalid("name")} />
          {error("name")}
        </div>
        <div className="fl">
          <label htmlFor="em">{FIELDS.email.label}</label>
          <input
            id="em"
            name="email"
            type="email"
            placeholder={FIELDS.email.placeholder}
            autoComplete="email"
            required
            {...invalid("email")}
          />
          {error("email")}
        </div>
      </div>
      <div className="two">
        <div className="fl">
          <label htmlFor="ph">{FIELDS.phone.label}</label>
          <div className="fl-phone">
            <div className="fl-cc">
              <span aria-hidden="true">{dialLabel(country)}</span>
              <select aria-label="Country code" autoComplete="tel-country-code" value={country} onChange={(e) => setCountry(e.target.value)}>
                {DIAL_CODES.map((d) => (
                  <option key={d.iso} value={d.iso}>
                    {d.name} {d.dial}
                  </option>
                ))}
              </select>
            </div>
            <input
              id="ph"
              name="phone"
              type="tel"
              inputMode="tel"
              placeholder={FIELDS.phone.placeholder}
              autoComplete="tel-national"
              required
              onInput={(e) => keepPhoneChars(e.currentTarget)}
              {...invalid("phone")}
            />
          </div>
          {error("phone")}
        </div>
        <div className="fl">
          <label htmlFor="co">{FIELDS.company.label}</label>
          <input id="co" name="company" placeholder={FIELDS.company.placeholder} autoComplete="organization" />
        </div>
      </div>
      <div className="fl">
        <label htmlFor="idea">{FIELDS.message.label}</label>
        <textarea id="idea" name="message" placeholder={FIELDS.message.placeholder} />
      </div>
      <div className="fl">
        <label className="fl-drop" htmlFor="att" ref={dropRef}>
          <span dangerouslySetInnerHTML={{ __html: UPLOAD_ICON }} className="fl-drop-icw" />
          <span>
            {FIELDS.attachments.drop} <b>{FIELDS.attachments.browse}</b>
          </span>
          <small>{FIELDS.attachments.hint}</small>
          <em hidden />
        </label>
        <input id="att" className="fl-drop-in" name="attachments" type="file" ref={fileRef} {...invalid("attachments")} />
        {error("attachments")}
      </div>
      {withCaptcha && (
        <div className="fl">
          <Recaptcha ref={captchaRef} />
        </div>
      )}
      <div className="sub">
        <button className="btn" type="submit" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : copy.submit}
        </button>
        <small>{copy.note}</small>
      </div>
      {status.kind === "error" && (
        <p className="form-err" role="alert">
          {status.message}
        </p>
      )}
      <div className="done" role="status" tabIndex={-1} ref={doneRef} hidden={status.kind !== "sent"}>
        Thanks. An expert will reply within one business day to book your call.
      </div>
    </form>
  );
}
