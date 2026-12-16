"use client";

import { useEffect } from "react";
import { NEXT_STEPS } from "@/components/layout/next-steps";
import { withBase } from "@/lib/routes";

type Props = {
  /** The thrown value. Server errors arrive with a generic message; details stay in the server log. */
  error: unknown;
  /** Fetches and renders the failed part of the page again. */
  retry: () => void;
};

/**
 * The error page: shown when a page can't be rendered (for example the backend is unreachable
 * while a post that isn't cached yet is being built) or a component fails in the browser. Without
 * it the framework shows a bare screen with no title, language, header or way onward.
 *
 * It replaces everything below the root layout, so the header stays and this brings its own
 * <main>, the skip link's target. The footer is built on the server from backend data and can't be
 * rendered from here. It looks like the 404 page and reuses its styles (globals.css). This is the
 * only error boundary on purpose: each one adds a script file to every page of the site.
 */
export default function AppError({ retry }: Props) {
  useEffect(() => {
    // The page that failed couldn't supply a title, so the tab would otherwise be unnamed.
    document.title = "Something went wrong | MoogleLabs";
  }, []);

  return (
    <main id="main" className="inner-page">
      <section className="band nf">
        <div className="in">
          <p className="eyebrow">Something went wrong</p>
          <h1>We couldn&apos;t load this page</h1>
          <p className="lede">
            The problem is on our side, not with your link. Please try again in a moment, or continue from one of these:
          </p>
          <ul className="nf-links">
            <li>
              <a href={withBase("/")}>
                Homepage <span aria-hidden="true">&#8594;</span>
              </a>
            </li>
            {NEXT_STEPS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>
                  {l.label} <span aria-hidden="true">&#8594;</span>
                </a>
              </li>
            ))}
          </ul>
          <button className="btn" type="button" onClick={() => retry()}>
            Try again
          </button>
        </div>
      </section>
    </main>
  );
}
