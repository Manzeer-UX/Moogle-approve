import { withBase } from "@/lib/routes";
import { NEXT_STEPS } from "./next-steps";

/**
 * The body of the 404 page. The page around it (<main> and the footer) comes from whichever
 * layout the 404 is shown in: app/not-found.tsx for unknown URLs, or a route group's own
 * not-found.tsx when a page there calls notFound() (the group's layout is still on screen then).
 */
export function NotFoundContent() {
  return (
    <section className="band nf">
      <div className="in">
        <p className="eyebrow">Error 404</p>
        <h1>We can&apos;t find that page</h1>
        <p className="lede">
          The link may be out of date, or the page may have moved. You can head back to the homepage or pick up from one of
          these:
        </p>
        <ul className="nf-links">
          {NEXT_STEPS.map((l) => (
            <li key={l.href}>
              <a href={l.href}>
                {l.label} <span aria-hidden="true">&#8594;</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="btn" href={withBase("/")}>
          Go to the homepage <span aria-hidden="true">&#8594;</span>
        </a>
      </div>
    </section>
  );
}
