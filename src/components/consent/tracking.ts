import { getSessionId, getUtm, getVisitorId, sendVisitorEvent } from "@/lib/api/client";
import type { ConsentChoice, VisitorEvent } from "@/lib/api/types";

/**
 * Visitor events. Callers only send them with analytics consent; UTM parameters are added only
 * with marketing consent. Pages are sent as pathnames (query strings can hold personal data).
 */

function device(): Pick<VisitorEvent, "deviceType" | "browser" | "os"> {
  const ua = navigator.userAgent;
  const deviceType = /iPad|Tablet/i.test(ua) ? "tablet" : /Mobi|Android|iPhone/i.test(ua) ? "mobile" : "desktop";
  const browser = /Edg\//.test(ua)
    ? "Edge"
    : /OPR\//.test(ua)
      ? "Opera"
      : /Firefox\//.test(ua)
        ? "Firefox"
        : /Chrome\//.test(ua)
          ? "Chrome"
          : /Safari\//.test(ua)
            ? "Safari"
            : "Other";
  const os = /Windows/.test(ua)
    ? "Windows"
    : /Android/.test(ua)
      ? "Android"
      : /iPhone|iPad|iPod/.test(ua)
        ? "iOS"
        : /Mac OS X/.test(ua)
          ? "macOS"
          : /Linux/.test(ua)
            ? "Linux"
            : "Other";
  return { deviceType, browser, os };
}

export function trackEvent(consent: ConsentChoice, event: Partial<VisitorEvent> & { event: string }) {
  void sendVisitorEvent({
    visitorId: getVisitorId(),
    sessionId: getSessionId(),
    page: location.pathname,
    consentStatus: consent.marketing ? "analytics+marketing" : "analytics",
    consent_action: consent.consent_action,
    referrer: document.referrer || undefined,
    screenResolution: `${screen.width}x${screen.height}`,
    language: navigator.language,
    ...device(),
    ...(consent.marketing ? getUtm() : {}),
    ...event,
  });
}

/** The CTA a click landed on: buttons and links styled as .btn, or anything with data-cta. */
export function ctaFrom(target: EventTarget | null): { label: string; target?: string } | null {
  const el = target instanceof Element ? target.closest<HTMLElement>("a.btn, button.btn, [data-cta]") : null;
  if (!el || el.closest("[data-no-track]")) return null;
  const label = (el.dataset.cta || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120);
  const href = el.getAttribute("href") ?? undefined;
  return label ? { label, target: href } : null;
}
