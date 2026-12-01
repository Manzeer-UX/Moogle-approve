import { MAX_ATTACHMENT_BYTES, submitContact } from "@/lib/api/client";
import { DIAL_CODES } from "./dial-codes";
import { isEmail, isPhone } from "./validation";

/**
 * The contact forms (the React #talk form and the inner pages' HTML form) share this: the same
 * checks and the same POST /api/contact payload.
 */
export interface ContactFields {
  name: string;
  email: string;
  phone: string;
  /** ISO code from the country picker. */
  country: string;
  company?: string;
  message?: string;
  /** The form's extra choice (the visitor's challenge or goal), added to the comment. */
  topic?: { label: string; value: string };
  files: File[];
  /**
   * The reCAPTCHA token, on forms that show the checkbox. `null` means it is shown but not ticked;
   * `undefined` means the form has no captcha.
   */
  recaptchaToken?: string | null;
}

export type ContactErrors = Partial<Record<"name" | "email" | "phone" | "attachments" | "captcha", string>>;

const MB = MAX_ATTACHMENT_BYTES / (1024 * 1024);

export function validateContact(f: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  if (!f.name.trim()) errors.name = "Please enter your name.";
  if (!isEmail(f.email)) errors.email = "Please enter a valid work e-mail.";
  if (!isPhone(f.phone)) errors.phone = "Please enter a valid phone number.";
  const big = f.files.find((file) => file.size > MAX_ATTACHMENT_BYTES);
  if (big) errors.attachments = `"${big.name}" is larger than ${MB} MB.`;
  if (f.recaptchaToken === null) errors.captcha = "Please complete the reCAPTCHA verification.";
  return errors;
}

/** Sends a validated contact form. Resolves with the backend's confirmation message. */
export function sendContact(f: ContactFields): Promise<string> {
  const comment = [
    f.topic?.value ? `${f.topic.label}: ${f.topic.value}` : "",
    f.message?.trim() ?? "",
    `Sent from: ${location.pathname}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  return submitContact({
    name: f.name,
    email: f.email,
    phone: f.phone,
    countryCode: DIAL_CODES.find((d) => d.iso === f.country)?.dial,
    companyname: f.company?.trim() || undefined,
    comment,
    attachments: f.files,
    recaptchaToken: f.recaptchaToken ?? undefined,
  });
}
