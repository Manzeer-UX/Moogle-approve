"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

/** Tawk.to property/widget of the live chat (from the mooglelabs.com embed code). */
const TAWK_SRC = "https://embed.tawk.to/625512d67b967b11798a449f/1g0e535n0";

/*
 * Site colours for the chat window. Tawk draws its widget in same-origin (about:blank) iframes and
 * colours them from the dashboard (purple), so this sheet is added inside each of them. `html:root`
 * outranks Tawk's own `:root` rule whatever order the sheets end up in.
 */
const THEME_ID = "ml-tawk-theme";
const THEME_CSS = `
html:root {
  --tawk-header-background-color: var(--ml-tawk-accent) !important;
  --tawk-header-background-color-alpha: color-mix(in srgb, var(--ml-tawk-accent) 31%, transparent) !important;
}
html .tawk-custom-color { background: var(--ml-tawk-accent) !important; }
html .tawk-home-bg { background: var(--ml-tawk-accent) !important; }
html .tawk-header-text { background: transparent !important; }
html .tawk-agent-chat-bubble, html .tawk-agent-chat-bubble-dots { background: var(--ml-tawk-accent) !important; }
`;

/** Adds the theme sheet to every Tawk iframe that doesn't have it yet. */
function themeTawkFrames() {
  for (const frame of document.querySelectorAll<HTMLIFrameElement>('iframe[title="Chat widget"], iframe[title="Visit tawk.to"]')) {
    let doc: Document | null = null;
    try {
      doc = frame.contentDocument;
    } catch {
      continue;
    }
    if (!doc?.head || doc.getElementById(THEME_ID)) continue;
    const style = doc.createElement("style");
    style.id = THEME_ID;
    // Tawk's text is white, so its embedded theme uses the deeper link color.
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent-ink").trim();
    style.textContent = `html:root { --ml-tawk-accent: ${accent}; }\n${THEME_CSS}`;
    doc.head.appendChild(style);
  }
}

type TawkApi = {
  hideWidget?: () => void;
  showWidget?: () => void;
  maximize?: () => void;
  isChatMaximized?: () => boolean;
  onLoad?: () => void;
  onChatMinimized?: () => void;
  onChatMaximized?: () => void;
  onUnreadCountChanged?: (count: number) => void;
};

declare global {
  interface Window {
    Tawk_API?: TawkApi;
    Tawk_LoadStart?: Date;
  }
}

/**
 * Tawk.to live chat, on every page. Tawk's own bubble takes its colour from the Tawk dashboard, so
 * it is kept hidden and this themed launcher opens the chat instead: the Tawk widget is shown only
 * while the chat window is open. Tawk's script (several hundred ms of main-thread work on a phone)
 * loads on the visitor's first interaction, or after LOAD_FALLBACK_MS, so it never competes with
 * the page's own loading; the launcher shows from the start and opens the chat once it has loaded.
 */
const LOAD_FALLBACK_MS = 12_000;
const INTERACTIONS = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"] as const;

export function TawkChat() {
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const openWhenReady = useRef(false);

  useEffect(() => {
    const api: TawkApi = (window.Tawk_API = window.Tawk_API || {});
    window.Tawk_LoadStart = new Date();
    api.onLoad = () => {
      // Tawk restores a chat window the visitor left open; keep it, otherwise hide Tawk's bubble.
      if (api.isChatMaximized?.()) setOpen(true);
      else if (openWhenReady.current) {
        api.showWidget?.();
        api.maximize?.();
      } else api.hideWidget?.();
      setReady(true);
    };
    api.onChatMaximized = () => {
      setOpen(true);
      setUnread(0);
    };
    api.onChatMinimized = () => {
      api.hideWidget?.();
      setOpen(false);
    };
    api.onUnreadCountChanged = (count) => setUnread(count);
  }, []);

  // Load Tawk on the first interaction, or after a fallback delay for visitors who only read.
  useEffect(() => {
    const start = () => setLoad(true);
    const opts = { once: true, passive: true } as const;
    for (const type of INTERACTIONS) window.addEventListener(type, start, opts);
    const timer = window.setTimeout(start, LOAD_FALLBACK_MS);
    return () => {
      for (const type of INTERACTIONS) window.removeEventListener(type, start);
      window.clearTimeout(timer);
    };
  }, []);

  // Recolour the chat window: Tawk adds and rewrites its iframes as it loads and switches views.
  useEffect(() => {
    if (!ready) return;
    themeTawkFrames();
    let queued = 0;
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(queued);
      queued = requestAnimationFrame(themeTawkFrames);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    // Tawk fills an iframe's document after inserting it, which the observer above doesn't see.
    const timer = window.setInterval(themeTawkFrames, 1000);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(queued);
      window.clearInterval(timer);
    };
  }, [ready]);

  const openChat = () => {
    if (!ready) {
      // Not loaded yet: load it now and open the chat as soon as it is ready.
      openWhenReady.current = true;
      setLoad(true);
      return;
    }
    const api = window.Tawk_API;
    api?.showWidget?.();
    api?.maximize?.();
  };

  return (
    <>
      {load && <Script id="tawk-to" src={TAWK_SRC} strategy="afterInteractive" crossOrigin="anonymous" />}
      {!open && (
        <button type="button" className="chat-float" onClick={openChat} aria-label="Chat with us">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z" />
            <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" strokeWidth="2.6" />
          </svg>
          {unread > 0 && <span className="chat-badge">{unread > 9 ? "9+" : unread}</span>}
        </button>
      )}
    </>
  );
}
