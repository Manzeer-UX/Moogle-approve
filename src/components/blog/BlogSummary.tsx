"use client";

import { useState } from "react";
import { summarizeArticle } from "@/lib/api/client";

type State = { status: "idle" | "loading" } | { status: "done"; summary: string } | { status: "error"; message: string };

/** Splits a summary into bullet points ("- ", "* ", "• ", "1. ") or plain paragraphs. */
function parse(summary: string): { bullets: boolean; lines: string[] } {
  const lines = summary
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);
  const bullet = /^([-*•]|\d+[.)])\s+/;
  const bullets = lines.length > 1 && lines.every((l) => bullet.test(l) || l.endsWith(":"));
  return { bullets, lines: lines.map((l) => l.replace(bullet, "").replace(/\*\*(.+?)\*\*/g, "$1")) };
}

/**
 * "Summarize with AI": sends the article text (read from #article-body) to the backend on
 * request, and shows the summary as plain text.
 */
export function BlogSummary({ title }: { title: string }) {
  const [state, setState] = useState<State>({ status: "idle" });

  const run = async () => {
    const content = document.getElementById("article-body")?.innerText.replace(/\s+\n/g, "\n").trim();
    if (!content) {
      setState({ status: "error", message: "There is no article text to summarise." });
      return;
    }
    setState({ status: "loading" });
    try {
      setState({ status: "done", summary: await summarizeArticle({ title, content: content.slice(0, 50_000) }) });
    } catch {
      setState({ status: "error", message: "The summary isn't available right now." });
    }
  };

  const summary = state.status === "done" ? parse(state.summary) : null;

  return (
    <section className="blog-sum" aria-label="AI summary">
      <div className="blog-sum-h">
        <div>
          <b>Short on time?</b>
          <span>Get the key points of this article.</span>
        </div>
        {state.status !== "done" && (
          <button className="btn" type="button" onClick={run} disabled={state.status === "loading"}>
            {state.status === "loading" ? "Summarising…" : state.status === "error" ? "Try again" : "Summarise with AI"}
          </button>
        )}
      </div>
      <div aria-live="polite">
        {state.status === "error" && <p className="blog-sum-err">{state.message}</p>}
        {summary &&
          (summary.bullets ? (
            <ul>
              {summary.lines.map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ul>
          ) : (
            summary.lines.map((l, i) => <p key={i}>{l}</p>)
          ))}
      </div>
    </section>
  );
}
