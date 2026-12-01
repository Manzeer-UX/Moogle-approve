"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { DEFAULT_COUNTRY, DIAL_CODES, findCountry } from "@/components/forms/dial-codes";
import { Recaptcha, type RecaptchaHandle } from "@/components/forms/Recaptcha";
import { sendContact, validateContact, type ContactErrors, type ContactFields } from "@/components/forms/contact";
import { failureMessage, keepPhoneChars } from "@/components/forms/validation";
import { fetchVisitorCountry } from "@/lib/api/client";
import "@/styles/contact-form.css";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string };

const NOT_SURE = "Not sure yet";

/** Field labels and button text. "talk" is the #talk section; "contact" is the /contact-us page. */
const COPY = {
  talk: {
    message: "What’s happening today?",
    messagePlaceholder: "A few lines about your goal, your pilot, your data or your AI costs.",
    name: "Your name",
    email: "Work email",
    phone: "Phone",
    company: "Company",
    attachments: "(optional, up to 10 MB each)",
    submit: "Schedule a Technical Discovery Call",
    note: "Direct access to senior engineering leads · Zero obligation",
  },
  contact: {
    message: "Message",
    messagePlaceholder: "Write us a few words about your project.",
    name: "Name *",
    email: "Email *",
    phone: "Phone Number *",
    company: "Company Name",
    attachments: "(PDF, DOCX, images, PPT and all file types · max 10 MB per file · up to 1 file)",
    submit: "Send Message",
    note: "We reply within [one business day] · NDA available on request",
  },
} as const;

/** The #talk contact form: sends to the backend (POST /api/contact) and confirms on success. */
export function ContactForm({
  challenges = [],
  variant = "talk",
}: {
  challenges?: string[];
  variant?: keyof typeof COPY;
}) {
  const copy = COPY[variant];
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [country, setCountry] = useState<string>(DEFAULT_COUNTRY);
  // The /contact-us form asks for reCAPTCHA, as mooglelabs.com does.
  const withCaptcha = variant === "contact";
  const [captcha, setCaptcha] = useState<string | null>(null);
  const captchaRef = useRef<RecaptchaHandle>(null);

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
    const challenge = text("challenge");
    const fields: ContactFields = {
      name: text("name"),
      email: text("email"),
      phone: text("phone"),
      country,
      company: text("company"),
      message: text("message"),
      topic: challenge && challenge !== NOT_SURE ? { label: "Challenge", value: challenge } : undefined,
      files: data.getAll("attachments").filter((f): f is File => f instanceof File && f.size > 0),
      recaptchaToken: withCaptcha ? captcha : undefined,
    };

    const found = validateContact(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ kind: "idle" });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      await sendContact(fields);
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: failureMessage(err) });
    } finally {
      // A token is single-use: ask for a fresh tick after every attempt.
      captchaRef.current?.reset();
    }
  };

  const invalid = (name: keyof ContactErrors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-err` : undefined,
  });
  const error = (name: keyof ContactErrors) =>
    errors[name] && (
      <small className="fl-err" id={`${name}-err`}>
        {errors[name]}
      </small>
    );

  const message = (
    <div className="fl">
      <label htmlFor="idea">{copy.message}</label>
      <textarea id="idea" name="message" placeholder={copy.messagePlaceholder} />
    </div>
  );
  // The /contact-us page asks for the message last, as mooglelabs.com does.
  const messageLast = variant === "contact";

  return (
    <form noValidate onSubmit={onSubmit}>
      {challenges.length > 0 && (
        <div className="fl">
          <label htmlFor="ch">Which challenge sounds most like yours?</label>
          <select id="ch" name="challenge" defaultValue={NOT_SURE}>
            <option>{NOT_SURE}</option>
            {challenges.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      )}
      {!messageLast && message}
      <div className="two">
        <div className="fl">
          <label htmlFor="nm">{copy.name}</label>
          <input id="nm" name="name" placeholder="Full name" autoComplete="name" {...invalid("name")} />
          {error("name")}
        </div>
        <div className="fl">
          <label htmlFor="em">{copy.email}</label>
          <input id="em" name="email" type="email" placeholder="name@company.com" autoComplete="email" {...invalid("email")} />
          {error("email")}
        </div>
      </div>
      <div className="two">
        <div className="fl">
          <label htmlFor="ph">{copy.phone}</label>
          <div className="fl-phone">
            <select aria-label="Country code" value={country} onChange={(e) => setCountry(e.target.value)}>
              {DIAL_CODES.map((d) => (
                <option key={d.iso} value={d.iso}>
                  {d.iso} {d.dial}
                </option>
              ))}
            </select>
            <input
              id="ph"
              name="phone"
              type="tel"
              inputMode="tel"
              placeholder="Phone number"
              autoComplete="tel-national"
              onInput={(e) => keepPhoneChars(e.currentTarget)}
              {...invalid("phone")}
            />
          </div>
          {error("phone")}
        </div>
        <div className="fl">
          <label htmlFor="co">{copy.company}</label>
          <input id="co" name="company" placeholder="Company name" autoComplete="organization" />
        </div>
      </div>
      {messageLast && message}
      <div className="fl">
        <label htmlFor="att">
          Attachments <small>{copy.attachments}</small>
        </label>
        <input id="att" name="attachments" type="file" multiple={variant !== "contact"} {...invalid("attachments")} />
        {error("attachments")}
      </div>
      {withCaptcha && (
        <div className="fl">
          <Recaptcha
            ref={captchaRef}
            onChange={(token) => {
              setCaptcha(token);
              if (token) setErrors(({ captcha: _, ...rest }) => rest);
            }}
            invalid={!!errors.captcha}
            describedBy={errors.captcha ? "captcha-err" : undefined}
          />
          {error("captcha")}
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
      <div className="done" role="status" hidden={status.kind !== "sent"}>
        Thanks. An expert will reply within one business day to book your call.
      </div>
    </form>
  );
}
