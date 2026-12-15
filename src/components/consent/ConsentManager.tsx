"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { cacheConsent, captureLanding, fetchConsent, getVisitorId, readCachedConsent, saveConsent, setVisitorId } from "@/lib/api/client";
import type { ConsentChoice } from "@/lib/api/types";
import { OPEN_COOKIE_SETTINGS } from "./events";
import { ctaFrom, trackEvent } from "./tracking";
import "@/styles/consent.css";

const ACCEPT_ALL: ConsentChoice = { essential: true, analytics: true, marketing: true, consent_action: "accept_all" };
const ESSENTIAL_ONLY: ConsentChoice = { essential: true, analytics: false, marketing: false, consent_action: "reject_non_essential" };

/**
 * Cookie consent and visitor tracking, mounted once in the root layout.
 *  - The visitor's saved choice is read from the backend (GET /api/cookie-consent); new visitors
 *    see the banner. A cached copy covers the backend being unreachable.
 *  - A choice is saved to the backend first and only applied once it is confirmed.
 *  - Page views and CTA clicks are sent only with analytics consent.
 *
 * Keyboard and screen-reader use: the banner is the first thing after the skip link in the page
 * (see app/layout.tsx), so it is reached, and can be answered, before the content it covers. While
 * it is open the page keeps focused elements clear of it. Opened from the footer's "Cookie
 * settings", it takes focus, Escape closes it, and focus goes back to that link afterwards.
 */
export function ConsentManager() {
  const id = useId();
  const pathname = usePathname();
  const [consent, setConsent] = useState<ConsentChoice | null>(() => readCachedConsent<ConsentChoice>());
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [draft, setDraft] = useState({ analytics: false, marketing: false });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dialog = useRef<HTMLElement>(null);
  /** The control that opened the settings (the footer link): focus returns to it on close. */
  const opener = useRef<HTMLElement | null>(null);

  // Restore the saved choice; show the banner to new visitors.
  useEffect(() => {
    captureLanding();
    const cached = readCachedConsent<ConsentChoice>();
    fetchConsent(getVisitorId()).then(
      (saved) => {
        if (saved) {
          setConsent(saved);
          cacheConsent(saved);
        } else {
          setConsent(null);
          setOpen(true);
        }
      },
      () => {
        if (!cached) setOpen(true);
      },
    );
  }, []);

  // The footer's "Cookie settings" link.
  useEffect(() => {
    const show = () => {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setDraft({ analytics: !!consent?.analytics, marketing: !!consent?.marketing });
      setCustom(true);
      setError(null);
      setOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS, show);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, show);
  }, [consent]);

  // Opened on request (not the first-visit banner): move focus into it.
  useEffect(() => {
    if (open && opener.current) dialog.current?.focus();
  }, [open]);

  // Keep the banner at the bottom until it needs to clear the footer controls.
  useEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    const root = document.documentElement;
    const footerEnd = document.querySelector(".sx-foot-b");
    let footerVisible = false;
    let frame = 0;
    const sync = () => {
      frame = 0;
      if (footerEnd && footerVisible) {
        const clearance = window.innerHeight - footerEnd.getBoundingClientRect().top + 12;
        el.style.setProperty("--cookie-footer-clearance", `${clearance}px`);
      } else {
        el.style.removeProperty("--cookie-footer-clearance");
      }
      const bottom = parseFloat(getComputedStyle(el).bottom);
      const reserve = `${Math.ceil(el.offsetHeight + bottom) + 16}px`;
      root.style.scrollPaddingBottom = reserve;
      root.style.setProperty("--cookie-reserve", reserve);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    const onScroll = () => {
      if (footerVisible) schedule();
    };
    const footerObserver = new IntersectionObserver(([entry]) => {
      footerVisible = entry.isIntersecting;
      schedule();
    });
    if (footerEnd) footerObserver.observe(footerEnd);
    const bannerObserver = new ResizeObserver(schedule);
    bannerObserver.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      footerObserver.disconnect();
      bannerObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", schedule);
      el.style.removeProperty("--cookie-footer-clearance");
      root.style.scrollPaddingBottom = "";
      root.style.removeProperty("--cookie-reserve");
    };
  }, [open, pathname]);

  /** Closes the banner and puts focus back where it came from (the footer link), if anywhere. */
  const close = () => {
    setOpen(false);
    setCustom(false);
    opener.current?.focus();
    opener.current = null;
  };

  // Page views, once per page (also on client-side navigation).
  const lastView = useRef<string | null>(null);
  useEffect(() => {
    if (!consent?.analytics || lastView.current === pathname) return;
    lastView.current = pathname;
    trackEvent(consent, { event: "page_view" });
  }, [pathname, consent]);

  // CTA clicks.
  useEffect(() => {
    if (!consent?.analytics) return;
    const onClick = (e: MouseEvent) => {
      const cta = ctaFrom(e.target);
      if (cta) trackEvent(consent, { event: "cta_click", ctaLabel: cta.label, ctaTarget: cta.target });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [consent]);

  const choose = async (choice: ConsentChoice) => {
    setSaving(true);
    setError(null);
    try {
      setVisitorId(await saveConsent(getVisitorId(), choice));
      cacheConsent(choice);
      setConsent(choice);
      close();
    } catch {
      setError("We couldn't save your choice. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  return (
    <section
      ref={dialog}
      className="cookie"
      role="dialog"
      aria-labelledby={`${id}-t`}
      aria-describedby={`${id}-d`}
      tabIndex={-1}
      data-no-track
      // Escape closes it only when a choice already exists (the visitor is reviewing settings).
      onKeyDown={(e) => e.key === "Escape" && consent && !saving && close()}
    >
      <h2 id={`${id}-t`}>Your privacy</h2>
      <p id={`${id}-d`}>
        We use essential cookies to run this site. With your permission we also use analytics cookies to understand how it is
        used, and marketing cookies to measure our campaigns.
      </p>

      {custom && (
        <fieldset className="cookie-opts">
          <legend className="visually-hidden">Cookie categories</legend>
          <label>
            <input type="checkbox" checked disabled />
            <span>
              <b>Essential</b> Always on: needed for the site to work.
            </span>
          </label>
          <label>
            <input
              type="checkbox"
              checked={draft.analytics}
              onChange={(e) => setDraft((d) => ({ ...d, analytics: e.target.checked }))}
            />
            <span>
              <b>Analytics</b> Page views and clicks, to improve the site.
            </span>
          </label>
          <label>
            <input
              type="checkbox"
              checked={draft.marketing}
              onChange={(e) => setDraft((d) => ({ ...d, marketing: e.target.checked }))}
            />
            <span>
              <b>Marketing</b> Campaign attribution (UTM parameters).
            </span>
          </label>
        </fieldset>
      )}

      {error && (
        <p className="cookie-err" role="alert">
          {error}
        </p>
      )}

      <div className="cookie-actions">
        {custom ? (
          <button
            className="btn"
            type="button"
            disabled={saving}
            onClick={() => choose({ essential: true, ...draft, consent_action: "custom" })}
          >
            Save choices
          </button>
        ) : (
          <button className="btn" type="button" disabled={saving} onClick={() => choose(ACCEPT_ALL)}>
            Accept all
          </button>
        )}
        <button className="btn light" type="button" disabled={saving} onClick={() => choose(ESSENTIAL_ONLY)}>
          Reject non-essential
        </button>
        {!custom && (
          <button className="cookie-link" type="button" onClick={() => setCustom(true)}>
            Customise
          </button>
        )}
      </div>
    </section>
  );
}
