import type { ConsentChoice, VisitorEvent } from "../types";
import { browserRequest, postJson } from "./request";

type ConsentRecord = Partial<ConsentChoice> & { visitorId?: string };

/** The visitor's saved consent, or null for a new visitor. */
export async function fetchConsent(visitorId: string): Promise<ConsentChoice | null> {
  const { data } = await browserRequest<{ success?: boolean; found?: boolean; data?: ConsentRecord | null }>(
    "/api/cookie-consent",
    { query: { visitorId } },
  );
  if (data.success !== true || !data.found || !data.data) return null;
  const d = data.data;
  return {
    essential: true,
    analytics: d.analytics === true,
    marketing: d.marketing === true,
    consent_action: d.consent_action ?? "custom",
  };
}

/** Saves a consent choice. Resolves with the visitor ID the backend stored. */
export async function saveConsent(visitorId: string, choice: ConsentChoice): Promise<string> {
  const { data } = await postJson<{ success?: boolean; data?: ConsentRecord }>("/api/cookie-consent", { visitorId, ...choice });
  if (data.success !== true) throw new Error("Consent was not saved");
  return data.data?.visitorId || visitorId;
}

/** Records a visitor event. Never throws: tracking must not affect the page. */
export async function sendVisitorEvent(event: VisitorEvent): Promise<void> {
  try {
    await postJson("/api/visitor-events", { event: "page_view", timestamp: new Date().toISOString(), ...event }, { keepalive: true });
  } catch {
    // Ignored on purpose.
  }
}
