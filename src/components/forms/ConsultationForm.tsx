"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { fetchVisitorCountry, getFirstPage, submitConsultation } from "@/lib/api/client";
import { DEFAULT_COUNTRY, DIAL_CODES, findCountry } from "./dial-codes";
import { failureMessage, isEmail, isPhone } from "./validation";

type Status = { kind: "idle" | "sending" } | { kind: "sent"; message: string } | { kind: "error"; message: string };
type Errors = Partial<Record<"name" | "email" | "phone", string>>;

function validate(form: FormData): Errors {
  const errors: Errors = {};
  if (!String(form.get("name") ?? "").trim()) errors.name = "Please enter your name.";
  if (!isEmail(String(form.get("email") ?? ""))) errors.email = "Please enter a valid e-mail address.";
  if (!isPhone(String(form.get("phone") ?? ""))) errors.phone = "Please enter a valid phone number.";
  return errors;
}

/**
 * Consultation request (POST /api/consultation). Used on blog articles: `source` is sent as
 * `blogcontactform` so the team knows which article it came from.
 */
export function ConsultationForm({ source, title = "Talk to an expert" }: { source?: string; title?: string }) {
  const id = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Errors>({});
  const [country, setCountry] = useState<string>(DEFAULT_COUNTRY);
  const doneRef = useRef<HTMLDivElement>(null);

  // Preselect the visitor's country when the backend can tell; keep the default otherwise.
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
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const found = validate(form);
    // Shown before focus moves, so the field is announced together with its message.
    flushSync(() => setErrors(found));
    const firstInvalid = (["name", "email", "phone"] as const).find((k) => found[k]);
    if (firstInvalid) {
      // Keyboard and screen-reader users land on the first field to fix.
      formEl.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const dial = DIAL_CODES.find((d) => d.iso === country)?.dial ?? "";
    const text = (k: string) => String(form.get(k) ?? "").trim();
    setStatus({ kind: "sending" });
    try {
      const message = await submitConsultation({
        name: text("name"),
        email: text("email"),
        phone: `${dial} ${text("phone")}`.trim(),
        companyname: text("company") || undefined,
        message: text("message") || undefined,
        blogcontactform: source,
        firstPage: getFirstPage(),
      });
      flushSync(() => setStatus({ kind: "sent", message }));
      // Focus the confirmation: it is announced, and focus is not lost with the removed form.
      doneRef.current?.focus();
    } catch (err) {
      setStatus({ kind: "error", message: failureMessage(err) });
    }
  };

  if (status.kind === "sent") {
    return (
      <div className="cform cform-done" role="status" tabIndex={-1} ref={doneRef}>
        <b>Thank you.</b>
        <p>{status.message}</p>
      </div>
    );
  }

  const field = (name: keyof Errors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-e` : undefined,
  });
  const error = (name: keyof Errors) =>
    errors[name] && (
      <small className="cform-err" id={`${id}-${name}-e`}>
        {errors[name]}
      </small>
    );

  return (
    <form className="cform" noValidate onSubmit={onSubmit} aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`}>{title}</h2>
      <div className="cform-f">
        <label htmlFor={`${id}-name`}>Name *</label>
        <input id={`${id}-name`} name="name" autoComplete="name" required {...field("name")} />
        {error("name")}
      </div>
      <div className="cform-f">
        <label htmlFor={`${id}-email`}>Work e-mail *</label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" required {...field("email")} />
        {error("email")}
      </div>
      <div className="cform-f">
        <label htmlFor={`${id}-phone`}>Phone *</label>
        <div className="cform-phone">
          <select aria-label="Country code" autoComplete="tel-country-code" value={country} onChange={(e) => setCountry(e.target.value)}>
            {DIAL_CODES.map((d) => (
              <option key={d.iso} value={d.iso}>
                {d.iso} {d.dial}
              </option>
            ))}
          </select>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel-national" required {...field("phone")} />
        </div>
        {error("phone")}
      </div>
      <div className="cform-f">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} name="company" autoComplete="organization" />
      </div>
      <div className="cform-f">
        <label htmlFor={`${id}-message`}>How can we help?</label>
        <textarea id={`${id}-message`} name="message" rows={3} />
      </div>
      <button className="btn" type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : "Request a consultation"}
      </button>
      {status.kind === "error" && (
        <p className="cform-err" role="alert">
          {status.message}
        </p>
      )}
    </form>
  );
}
