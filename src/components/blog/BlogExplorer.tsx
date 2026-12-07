"use client";

import { useEffect, useRef, useState } from "react";
import { fetchBlogs } from "@/lib/api/client";
import type { BlogListResponse, Category } from "@/lib/api/types";
import { BlogCard } from "./BlogCard";

type Query = { category: string; search: string; page: number };

const DEFAULT: Query = { category: "", search: "", page: 1 };
const keyOf = (q: Query) => JSON.stringify(q);

/** Page numbers to show around the current one: 1 … 4 5 6 … 13. */
function pageWindow(page: number, pages: number): (number | "…")[] {
  const out: (number | "…")[] = [];
  for (let p = 1; p <= pages; p++) {
    if (p === 1 || p === pages || Math.abs(p - page) <= 1) out.push(p);
    else if (out[out.length - 1] !== "…") out.push("…");
  }
  return out;
}

/**
 * The blog list with category tabs, search and paging. The first page comes prerendered from
 * the server; other views are fetched from the backend (through the site's proxy).
 */
export function BlogExplorer({
  initial,
  categories,
  pageSize,
}: {
  initial: BlogListResponse;
  categories: Category[];
  pageSize: number;
}) {
  const [query, setQuery] = useState<Query>(DEFAULT);
  const [term, setTerm] = useState("");
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState<{ key: string; data?: BlogListResponse; error?: string }>({
    key: keyOf(DEFAULT),
    data: initial,
  });
  const listRef = useRef<HTMLDivElement>(null);
  const key = keyOf(query);

  // Search as the visitor types, after a short pause (and back to page 1).
  useEffect(() => {
    const t = setTimeout(() => setQuery((q) => (q.search === term.trim() ? q : { ...q, search: term.trim(), page: 1 })), 350);
    return () => clearTimeout(t);
  }, [term]);

  useEffect(() => {
    const ctrl = new AbortController();
    const q = JSON.parse(key) as Query;
    const load =
      key === keyOf(DEFAULT) && retry === 0
        ? Promise.resolve(initial)
        : fetchBlogs({ page: q.page, limit: pageSize, category: q.category, search: q.search }, ctrl.signal);
    load.then(
      (data) => setResult({ key, data }),
      () => {
        if (!ctrl.signal.aborted) setResult({ key, error: "We couldn't load articles right now." });
      },
    );
    return () => ctrl.abort();
  }, [key, retry, initial, pageSize]);

  const loading = result.key !== key;
  const data = result.data;
  const pages = data?.pagination.pages ?? 1;

  const goTo = (page: number) => {
    setQuery((q) => ({ ...q, page }));
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="blog-x" ref={listRef}>
      <div className="blog-x-bar">
        <div className="svc-tabs" role="group" aria-label="Filter articles by category">
          {[{ name: "All", value: "" }, ...categories.map((c) => ({ name: c.name, value: c.name }))].map((c) => (
            <button
              key={c.name}
              type="button"
              aria-pressed={query.category === c.value}
              onClick={() => setQuery((q) => ({ ...q, category: c.value, page: 1 }))}
            >
              {c.name}
            </button>
          ))}
        </div>
        <label className="blog-search">
          <span className="visually-hidden">Search articles</span>
          <input type="search" placeholder="Search articles" value={term} onChange={(e) => setTerm(e.target.value)} />
        </label>
      </div>

      {/* Names the card list for the page outline (h1 -> h2 -> card h3); hidden because the filters already show it. */}
      <h2 className="visually-hidden">All articles</h2>
      <div aria-live="polite" aria-busy={loading}>
        {result.error && !loading ? (
          <div className="blog-state">
            <p>{result.error}</p>
            <button className="btn light" type="button" onClick={() => setRetry((r) => r + 1)}>
              Try again
            </button>
          </div>
        ) : data && data.blogs.length === 0 && !loading ? (
          <div className="blog-state">
            <p>No articles match {query.search ? `“${query.search}”` : "this category"} yet.</p>
          </div>
        ) : (
          <ul className={`blog-cards${loading ? " is-loading" : ""}`}>
            {data?.blogs.map((post) => <BlogCard post={post} key={post._id} />)}
          </ul>
        )}
      </div>

      {pages > 1 && !result.error && (
        <nav className="blog-pager" aria-label="Article pages">
          <button type="button" disabled={query.page <= 1 || loading} onClick={() => goTo(query.page - 1)}>
            &#8592; Previous
          </button>
          {pageWindow(query.page, pages).map((p, i) =>
            p === "…" ? (
              <span key={`gap${i}`} aria-hidden="true">
                …
              </span>
            ) : (
              <button
                key={p}
                type="button"
                aria-current={p === query.page ? "page" : undefined}
                disabled={loading}
                onClick={() => goTo(p)}
              >
                {p}
              </button>
            ),
          )}
          <button type="button" disabled={query.page >= pages || loading} onClick={() => goTo(query.page + 1)}>
            Next &#8594;
          </button>
        </nav>
      )}
    </div>
  );
}
