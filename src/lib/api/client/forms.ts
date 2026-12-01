import { TIMEOUT } from "../config";
import type { ConsultationInput, ContactInput, NewsletterInput } from "../types";
import { browserRequest, postJson } from "./request";

type Confirmation = { success?: boolean; message?: string };

/** The backend's per-file limit for contact attachments. */
export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;

/**
 * Sends the contact form as multipart (the browser sets the boundary). Resolves with the
 * backend's message only on a confirmed `201 { success: true }`; anything else throws, and the
 * caller keeps the form filled in. The backend saves the inquiry before sending e-mails, so an
 * unclear failure may still have been saved.
 */
export async function submitContact(input: ContactInput): Promise<string> {
  const body = new FormData();
  body.append("name", input.name.trim());
  body.append("email", input.email.trim());
  body.append("phone", input.phone.trim());
  if (input.countryCode) body.append("countryCode", input.countryCode);
  if (input.companyname) body.append("companyname", input.companyname);
  if (input.comment) body.append("comment", input.comment);
  for (const file of input.attachments ?? []) body.append("attachments", file);
  // Google's standard field name; the backend holds the secret and verifies it.
  if (input.recaptchaToken) body.append("g-recaptcha-response", input.recaptchaToken);

  const { status, data } = await browserRequest<Confirmation>("/api/contact", { method: "POST", body, timeout: TIMEOUT.upload });
  if (status !== 201 || data.success !== true) throw new Error("Submission was not confirmed");
  return data.message ?? "Thanks, we'll be in touch shortly.";
}

/**
 * Sends a consultation request. Resolves with the backend's message only on a confirmed
 * `201 { success: true }`; anything else throws, and the caller keeps the form filled in.
 */
export async function submitConsultation(input: ConsultationInput): Promise<string> {
  const { status, data } = await postJson<Confirmation>("/api/consultation", input);
  if (status !== 201 || data.success !== true) throw new Error("Submission was not confirmed");
  return data.message ?? "Thanks, we'll be in touch shortly.";
}

/** Newsletter signup. `alreadySubscribed` is true for a 200 (the e-mail was on the list). */
export async function subscribeNewsletter(input: NewsletterInput): Promise<{ message: string; alreadySubscribed: boolean }> {
  const body = new FormData();
  body.append("name", input.name.trim());
  body.append("email", input.email.trim());
  if (input.sourcePage) body.append("sourcePage", input.sourcePage);
  if (input.sourceType) body.append("sourceType", input.sourceType);

  const { status, data } = await browserRequest<Confirmation>("/api/subscribe", { method: "POST", body });
  if ((status !== 200 && status !== 201) || data.success !== true) throw new Error("Subscription was not confirmed");
  return { message: data.message ?? "You're subscribed.", alreadySubscribed: status === 200 };
}

/** The visitor's country for the phone picker, or null (use the site default then). */
export async function fetchVisitorCountry(): Promise<string | null> {
  try {
    const { data } = await browserRequest<{ country?: string | null }>("/api/location/country");
    return typeof data.country === "string" && data.country ? data.country : null;
  } catch {
    return null;
  }
}
