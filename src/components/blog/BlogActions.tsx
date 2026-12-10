"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type Speech = "idle" | "playing" | "paused";

/** Longest piece spoken at once (the word-split regex below uses MAX - 1 = 219). */
const MAX = 220;

/**
 * Splits the article into short pieces to speak one after another: some browsers stop a long
 * utterance part-way (Chrome after about 15 seconds). Sentences end at . ! ? followed by a
 * space, so "3.5" stays whole; a sentence longer than MAX is split between words.
 */
function chunks(text: string): string[] {
  const out: string[] = [];
  for (const para of text.split(/\n+/)) {
    const p = para.replace(/\s+/g, " ").trim();
    if (!p) continue;
    let cur = "";
    for (const sentence of p.match(/\S.*?(?:[.!?]+["')\]]*(?=\s|$)|$)/g) ?? [p]) {
      const parts = sentence.length > MAX ? (sentence.match(/\S.{0,219}(?=\s|$)/g) ?? [sentence]) : [sentence];
      for (const part of parts) {
        if (cur && cur.length + part.length > MAX) {
          out.push(cur);
          cur = "";
        }
        cur = cur ? `${cur} ${part}` : part;
      }
    }
    if (cur) out.push(cur);
  }
  return out;
}

const noSubscribe = () => () => {};

/** "Read aloud" (speech synthesis of #article-body) and "Share article" (share sheet, or copy link). */
export function BlogActions({ title }: { title: string }) {
  const canSpeak = useSyncExternalStore(noSubscribe, () => "speechSynthesis" in window, () => true);
  const [speech, setSpeech] = useState<Speech>("idle");
  const [status, setStatus] = useState("");
  const queue = useRef<string[]>([]);
  const index = useRef(0);
  // Held so the current utterance isn't garbage-collected before its "end" event (Chrome), and so
  // events from an utterance that was cancelled can be told apart and ignored.
  const current = useRef<SpeechSynthesisUtterance | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastMessage = useRef("");

  /** Visible and announced message (role="status"); cleared after a few seconds. */
  const report = (message: string) => {
    // VoiceOver skips a message identical to the last one; a no-break space makes it differ.
    const text = message === lastMessage.current ? `${message} ` : message;
    lastMessage.current = text;
    clearTimeout(timer.current);
    setStatus(text);
    timer.current = setTimeout(() => setStatus(""), 2500);
  };

  // Stop speaking when leaving the page or navigating to another one.
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const stop = () => {
      current.current = null;
      speechSynthesis.cancel();
    };
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("pagehide", stop);
      stop();
      clearTimeout(timer.current);
    };
  }, []);

  const speakNext = () => {
    const text = queue.current[index.current];
    if (text === undefined) {
      current.current = null;
      index.current = 0;
      setSpeech("idle");
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = document.documentElement.lang || "en";
    u.onend = () => {
      if (current.current !== u) return;
      index.current += 1;
      speakNext();
    };
    u.onerror = (e) => {
      if (current.current !== u || e.error === "interrupted" || e.error === "canceled") return;
      current.current = null;
      index.current = 0;
      setSpeech("idle");
      report("Read aloud isn't available right now");
    };
    current.current = u;
    speechSynthesis.speak(u);
  };

  const toggleSpeech = () => {
    if (speech === "playing") {
      // Pause by cancelling and remembering the piece: speechSynthesis.pause() is unreliable
      // (it stops for good on Android). Resume replays the current piece from its start.
      current.current = null;
      speechSynthesis.cancel();
      setSpeech("paused");
      return;
    }
    if (speech === "idle") {
      const body = document.getElementById("article-body")?.innerText ?? "";
      queue.current = chunks(`${title}.\n${body}`);
      index.current = 0;
    }
    speechSynthesis.cancel();
    setSpeech("playing");
    speakNext();
  };

  const share = async () => {
    const url = location.origin + location.pathname;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return; // closed the share sheet
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      report("Link copied");
    } catch {
      report("Couldn't copy the link");
    }
  };

  return (
    <div className="blog-act">
      {canSpeak && (
        <button className="btn light" type="button" onClick={toggleSpeech}>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
            {speech === "playing" ? (
              <path d="M9 5v14M15 5v14" />
            ) : speech === "paused" ? (
              <path d="M7 4.5v15l12-7.5z" />
            ) : (
              <path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
            )}
          </svg>
          {speech === "playing" ? "Pause" : speech === "paused" ? "Resume" : "Read aloud"}
        </button>
      )}
      <button className="btn light" type="button" onClick={share}>
        <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
        </svg>
        Share article
      </button>
      <span className="blog-act-msg" role="status">
        {status}
      </span>
    </div>
  );
}
