"use client";

import { useId, useState, type FormEvent } from "react";
import { subscribeNewsletter } from "@/lib/api/client";
import { ApiError } from "@/lib/api/http";
import { isEmail } from "./validation";

type Status = { kind: "idle" | "sending" } | { kind: "done"; message: string } | { kind: "error"; message: string };

/**
 * Newsletter signup (POST /api/subscribe). `compact` is the footer's version: placeholders instead
 * of labels and heading, and no card styling.
 */
export function NewsletterForm({
  sourceType = "blog",
  compact = false,
}: {
  sourceType?: "blog" | "news" | "thought_leadership";
  compact?: boolean;
}) {
  const id = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.kind === "sending") return;
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    if (!name || !isEmail(email)) {
      setStatus({ kind: "error", message: "Please enter your name and a valid e-mail address." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const r = await subscribeNewsletter({ name, email, sourcePage: location.pathname, sourceType });
      setStatus({ kind: "done", message: r.alreadySubscribed ? "You're already on the list. Thanks!" : r.message });
    } catch (err) {
      const message =
        err instanceof ApiError && err.status === 400 && err.isJson ? err.message : "We couldn't subscribe you right now. Please try again.";
      setStatus({ kind: "error", message });
    }
  };

  if (compact) {
    return status.kind === "done" ? (
      <p className="nl-done" role="status">
        {status.message}
      </p>
    ) : (
      <form className="nl-form" noValidate onSubmit={onSubmit} aria-label="Subscribe to our newsletter">
        <input name="name" placeholder="Name" aria-label="Name" autoComplete="name" />
        <input name="email" type="email" placeholder="Email address" aria-label="Email address" autoComplete="email" required />
        <button type="submit" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Subscribing…" : "Subscribe"}
        </button>
        {status.kind === "error" && (
          <p className="nl-err" role="alert">
            {status.message}
          </p>
        )}
      </form>
    );
  }

  if (status.kind === "done") {
    return (
      <div className="cform cform-done" role="status">
        <b>Subscribed.</b>
        <p>{status.message}</p>
      </div>
    );
  }

  return (
    <form className="cform cform-news" noValidate onSubmit={onSubmit} aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`}>Get new articles by e-mail</h2>
      <div className="cform-f">
        <label htmlFor={`${id}-name`}>Name</label>
        <input id={`${id}-name`} name="name" autoComplete="name" required />
      </div>
      <div className="cform-f">
        <label htmlFor={`${id}-email`}>E-mail</label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" required />
      </div>
      <button className="btn light" type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Subscribing…" : "Subscribe"}
      </button>
      {status.kind === "error" && (
        <p className="cform-err" role="alert">
          {status.message}
        </p>
      )}
    </form>
  );
}
