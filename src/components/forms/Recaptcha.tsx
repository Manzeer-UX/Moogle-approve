"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

/**
 * reCAPTCHA Enterprise for the /contact-us form. The key is a score-based (invisible) key, so
 * there is no checkbox to tick; Google's "protected by reCAPTCHA" badge is shown inline in the
 * form, above the submit button. On submit, execute() returns a token that is sent with the form
 * for the backend to verify. A token is valid for two minutes, so one is fetched per submission.
 */
export const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LeHTzsuAAAAAAFZRBPa-ccR5NPlRT_Cf3EqTctn";

/** The action name each token carries; the backend can check it when it verifies the token. */
export const RECAPTCHA_ACTION = "CONTACT";

type Enterprise = {
  ready(cb: () => void): void;
  render(el: HTMLElement, opts: Record<string, unknown>): number;
  execute(widgetId: number, opts: { action: string }): Promise<string>;
};
declare global {
  interface Window {
    grecaptcha?: { enterprise?: Enterprise };
    __onRecaptchaEnterprise?: () => void;
  }
}

const TIMEOUT_MS = 10_000;
let loading: Promise<Enterprise> | null = null;

function withTimeout<T>(p: Promise<T>, what: string): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = window.setTimeout(() => reject(new Error(`${what} timed out`)), TIMEOUT_MS);
    p.then(
      (v) => (clearTimeout(t), resolve(v)),
      (e) => (clearTimeout(t), reject(e)),
    );
  });
}

/**
 * Loads enterprise.js once per page in explicit mode (so Google doesn't add its floating corner
 * badge) and resolves when grecaptcha.enterprise is ready to render.
 */
function loadRecaptcha(): Promise<Enterprise> {
  loading ??= new Promise<Enterprise>((resolve, reject) => {
    const done = () => {
      const g = window.grecaptcha?.enterprise;
      if (g?.render) g.ready(() => resolve(g));
      else reject(new Error("reCAPTCHA Enterprise did not initialise"));
    };
    if (window.grecaptcha?.enterprise?.render) return done();
    window.__onRecaptchaEnterprise = done;
    const s = document.createElement("script");
    s.src = "https://www.google.com/recaptcha/enterprise.js?render=explicit&onload=__onRecaptchaEnterprise";
    s.async = true;
    s.defer = true;
    s.onerror = () => {
      s.remove();
      reject(new Error("reCAPTCHA Enterprise failed to load"));
    };
    document.head.appendChild(s);
  }).catch((err) => {
    loading = null; // let a later attempt try again
    throw err;
  });
  return loading;
}

export type RecaptchaHandle = {
  /** A fresh token for one submission. Rejects if Google can't be reached or doesn't answer. */
  getToken(): Promise<string>;
};

/**
 * The inline "protected by reCAPTCHA" badge. Google's script (~350 KB) is fetched only when the
 * form comes near the screen or the visitor starts filling it in; submitting before then still
 * works, since getToken() loads and renders it on demand.
 */
export const Recaptcha = forwardRef<RecaptchaHandle, { theme?: "light" | "dark" }>(function Recaptcha(
  { theme = "dark" },
  ref,
) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<Promise<{ g: Enterprise; id: number }> | null>(null);

  // Renders the invisible widget (and its inline badge) once.
  const ensureWidget = () => {
    widget.current ??= loadRecaptcha().then((g) => {
      if (!box.current) throw new Error("reCAPTCHA container is gone");
      const id = g.render(box.current, { sitekey: RECAPTCHA_SITE_KEY, size: "invisible", badge: "inline", theme });
      return { g, id };
    });
    widget.current.catch(() => (widget.current = null)); // retry on the next attempt
    return widget.current;
  };

  useImperativeHandle(ref, () => ({
    async getToken() {
      const { g, id } = await withTimeout(ensureWidget(), "reCAPTCHA load");
      const token = await withTimeout(g.execute(id, { action: RECAPTCHA_ACTION }), "reCAPTCHA execute");
      if (!token) throw new Error("reCAPTCHA returned no token");
      return token;
    },
  }));

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      io?.disconnect();
      form?.removeEventListener("focusin", start);
      ensureWidget().catch(() => {}); // a failure is reported on submit instead
    };
    const form = el.closest("form");
    form?.addEventListener("focusin", start);
    const io =
      "IntersectionObserver" in window
        ? // 200px ahead: the badge is ready before it scrolls into view, but phones that never reach
          // the form don't download Google's script. Its 60px slot is reserved, so nothing shifts.
          new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && start(), { rootMargin: "200px 0px" })
        : null;
    if (io) io.observe(el);
    else start();
    return () => {
      io?.disconnect();
      form?.removeEventListener("focusin", start);
    };
    // ensureWidget only reads refs; running once per mount is intended
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div className="fl-captcha" ref={box} />;
});
