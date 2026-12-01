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
    let live = true;
    loadRecaptcha()
      .then((g) => {
        if (!live || !box.current || widget.current !== null) return;
        widget.current = g.render(box.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          theme,
          callback: (token: string) => change.current(token),
          "expired-callback": () => change.current(null),
          "error-callback": () => change.current(null),
        });
      })
      .catch(() => change.current(null));
    return () => {
      live = false;
    };
  }, [theme]);

  return <div className="fl-captcha" ref={box} aria-invalid={invalid || undefined} aria-describedby={describedBy} />;
});
