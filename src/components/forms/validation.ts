import { ApiError } from "@/lib/api/http";

/** Shared checks and messages for the forms that post to the backend. */

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isEmail = (value: string) => EMAIL.test(value.trim());

/** At least 6 digits, allowing spaces, dashes, dots and brackets. */
export const isPhone = (value: string) => /^[\d\s().-]+$/.test(value.trim()) && value.replace(/\D/g, "").length >= 6;

/**
 * Drops anything isPhone wouldn't accept (letters, symbols) from a phone input as it is typed or
 * pasted, keeping the caret where it was. Use as the input's `input` event handler.
 */
export function keepPhoneChars(input: HTMLInputElement) {
  const clean = input.value.replace(/[^\d\s().-]/g, "");
  if (clean === input.value) return;
  const caret = input.selectionStart ?? clean.length;
  const removedBefore = input.value.slice(0, caret).replace(/[\d\s().-]/g, "").length;
  input.value = clean;
  input.setSelectionRange(caret - removedBefore, caret - removedBefore);
}

/**
 * The message for a failed submission. A 400 is the backend saying what's wrong. Anything else
 * (network, timeout, 5xx) is unclear: the backend saves before e-mailing, so the request may
 * already be in, and the visitor shouldn't be invited to send a duplicate straight away.
 */
export function failureMessage(e: unknown): string {
  if (e instanceof ApiError && e.status === 400 && e.isJson) return e.message || "Please check the highlighted fields.";
  return "We couldn't confirm your request. It may already have reached us, so please wait a moment before sending it again.";
}
