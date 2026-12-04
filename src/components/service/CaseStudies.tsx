"use client";

import { useState } from "react";
import { CmsImage } from "@/components/ui/CmsImage";
import { CASE_CATEGORIES, type CaseCard } from "@/lib/case-studies";
import { pageHref } from "@/lib/routes";
import { TechChips } from "./TechChips";

/**
 * Case study cards (from the backend) with the live site's All / AI/ML / DevOps / Blockchain
 * filter. `showAll` adds the "View all Case Studies" link to the /case-study page.
 */
export function CaseStudies({ items, showAll = true }: { items: CaseCard[]; showAll?: boolean }) {
  const [cat, setCat] = useState("All");
  const extra = [...new Set(items.map((c) => c.category).filter((c): c is string => !!c && !CASE_CATEGORIES.includes(c)))];
  const tabs = ["All", ...CASE_CATEGORIES.filter((c) => items.some((i) => i.category === c)), ...extra];
  const shown = cat === "All" ? items : items.filter((c) => c.category === cat);

  return (
    <>
      <div className="svc-tabs" role="group" aria-label="Filter case studies">
        {tabs.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <ul className="svc-cases">
        {shown.map((c) => (
          <li key={c.slug ?? c.title} className={c.image ? "has-img" : undefined}>
            {c.image && (
              <span className="svc-case-img" data-media>
                <CmsImage
                  src={c.image}
                  alt={c.imageAlt ?? ""}
                  width={640}
                  height={360}
                  sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 400px"
                />
              </span>
            )}
            {c.category && <span className="svc-tag">{c.category}</span>}
            <h3>{c.slug ? <a href={pageHref(c.slug)}>{c.title}</a> : c.title}</h3>
            <p>{c.text}</p>
            <TechChips tech={c.tech} />
            {c.slug && (
              <a className="svc-more" href={pageHref(c.slug)} aria-hidden="true" tabIndex={-1}>
                Read case study &#8594;
              </a>
            )}
          </li>
        ))}
      </ul>
      {showAll && (
        <a className="btn light svc-all" href={pageHref("case-study")}>
          View all Case Studies &#8594;
        </a>
      )}
    </>
  );
}
