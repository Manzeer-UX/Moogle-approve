"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

/**
 * Google reCAPTCHA v2 checkbox, as on mooglelabs.com/contact-us. The key in production is the
 * live site's. Google ties it to mooglelabs.com, so localhost needs its own key (or Google's
 * test key) in NEXT_PUBLIC_RECAPTCHA_SITE_KEY.
 */
export const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LdLLoQfAAAAAAqoHCPCmlxWtGImDoAP-Y07sf1b";

type Grecaptcha = {
  ready(cb: () => void): void;
  render(el: HTMLElement, opts: Record<string, unknown>): number;
  reset(id?: number): void;
};
declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    __onRecaptchaLoad?: () => void;
  }
}

const SCRIPT_ID = "recaptcha-api";
let loading: Promise<Grecaptcha> | null = null;

/** Loads api.js once per page and resolves when grecaptcha.render is usable. */
function loadRecaptcha(): Promise<Grecaptcha> {
  if (window.grecaptcha?.render) return Promise.resolve(window.grecaptcha);
  loading ??= new Promise((resolve, reject) => {
    window.__onRecaptchaLoad = () => resolve(window.grecaptcha!);
    if (document.getElementById(SCRIPT_ID)) return;
    const s = document.createElement("script");
    s.id = SCRIPT_ID;
    s.src = "https://www.google.com/recaptcha/api.js?onload=__onRecaptchaLoad&render=explicit";
    s.async = true;
    s.defer = true;
    s.onerror = () => {
      loading = null;
      s.remove();
      reject(new Error("reCAPTCHA failed to load"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

export type RecaptchaHandle = { reset(): void };

/** Calls onChange with the token when ticked, and with null when it expires or errors. */
export const Recaptcha = forwardRef<
  RecaptchaHandle,
  { onChange(token: string | null): void; theme?: "light" | "dark"; invalid?: boolean; describedBy?: string }
>(function Recaptcha({ onChange, theme = "dark", invalid, describedBy }, ref) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<number | null>(null);
  const change = useRef(onChange);
  change.current = onChange;

  useImperativeHandle(ref, () => ({
    reset() {
      if (widget.current !== null) window.grecaptcha?.reset(widget.current);
      change.current(null);
    },
  }));

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let live = true;
    let started = false;

    // Google's script is ~350 KB, so it is fetched only when the visitor is about to need it:
    // the checkbox comes near the screen, or they start filling in the form.
    const start = () => {
      if (started) return;
      started = true;
      io?.disconnect();
      form?.removeEventListener("focusin", start);
      loadRecaptcha()
        .then((g) => {
          if (!live || widget.current !== null) return;
          widget.current = g.render(el, {
            sitekey: RECAPTCHA_SITE_KEY,
            theme,
            callback: (token: string) => change.current(token),
            "expired-callback": () => change.current(null),
            "error-callback": () => change.current(null),
          });
        })
        .catch(() => change.current(null));
    };

    const form = el.closest("form");
    form?.addEventListener("focusin", start);
    const io =
      "IntersectionObserver" in window
        ? new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && start(), { rootMargin: "600px 0px" })
        : null;
    if (io) io.observe(el);
    else start();

    return () => {
      live = false;
      io?.disconnect();
      form?.removeEventListener("focusin", start);
    };
  }, [theme]);

  return <div className="fl-captcha" ref={box} aria-invalid={invalid || undefined} aria-describedby={describedBy} />;
});
