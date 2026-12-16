"use client";

import { useEffect, useRef, useState } from "react";
import { fetchBlogs } from "@/lib/api/client";
import type { BlogListResponse, Category } from "@/lib/api/types";
import { BlogCard } from "./BlogCard";

type Query = { category: string; search: string; page: number };

const DEFAULT: Query = { category: "", search: "", page: 1 };
const keyOf = (q: Query) => JSON.stringify(q);

/** The view in the address bar: /blog?category=AI%2FML&q=agents&page=3 (defaults left out). */
function readUrl(): Query {
  const p = new URLSearchParams(location.search);
  const page = Number.parseInt(p.get("page") ?? "", 10);
  return { category: p.get("category")?.trim() ?? "", search: p.get("q")?.trim().slice(0, 100) ?? "", page: page > 1 ? page : 1 };
}

function writeUrl(q: Query) {
  const p = new URLSearchParams(location.search);
  const set = (key: string, value: string) => (value ? p.set(key, value) : p.delete(key));
  set("category", q.category);
  set("q", q.search);
  set("page", q.page > 1 ? String(q.page) : "");
  const qs = p.toString();
  // replaceState: the view is restored on refresh, on a shared link and when coming back from an
  // article, without adding a history entry for every keystroke or page.
  history.replaceState(history.state, "", `${location.pathname}${qs ? `?${qs}` : ""}${location.hash}`);
}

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
 * the server; other views are fetched from the backend (through the site's proxy). The view is
 * kept in the URL, so a refresh, a shared link or coming back from an article shows it again.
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
  /** False until the URL has been read once, so the default view never overwrites a linked one. */
  const urlRead = useRef(false);

  // Restore the view from the URL, once the page has hydrated (the server always renders the
  // first page, so the first client render has to match it).
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const fromUrl = readUrl();
      urlRead.current = true;
      if (keyOf(fromUrl) === keyOf(DEFAULT)) return;
      setTerm(fromUrl.search);
      setQuery(fromUrl);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Keep the URL in step with the view.
  useEffect(() => {
    if (urlRead.current) writeUrl(JSON.parse(key) as Query);
  }, [key]);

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
      (data) => {
        // A page number past the end (an old link, or fewer results now): show the last page.
        const last = data.pagination.pages;
        if (last >= 1 && q.page > last) setQuery((cur) => (keyOf(cur) === key ? { ...cur, page: last } : cur));
        else setResult({ key, data });
      },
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
    // No explicit "smooth": the page's own scroll-behavior applies, which is off for visitors
    // who ask for reduced motion.
    listRef.current?.scrollIntoView({ block: "start" });
  };

  // One short line for screen readers when the list changes (not the whole list read out again).
  const total = data?.pagination.total ?? 0;
  const summary = loading
    ? ""
    : result.error
      ? ""
      : total === 0
        ? "No articles found."
        : `${total} ${total === 1 ? "article" : "articles"}${query.category ? ` in ${query.category}` : ""}${query.search ? ` matching “${query.search}”` : ""}${pages > 1 ? `, page ${Math.min(query.page, pages)} of ${pages}` : ""}.`;

  return (
    <div className="blog-x" ref={listRef}>
      <search className="blog-x-bar">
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
          <input type="search" name="q" placeholder="Search articles" maxLength={100} value={term} onChange={(e) => setTerm(e.target.value)} />
        </label>
      </search>

      {/* Names the card list for the page outline (h1 -> h2 -> card h3); hidden because the filters already show it. */}
      <h2 className="visually-hidden">All articles</h2>
      <p className="visually-hidden" role="status">
        {summary}
      </p>
      <div aria-busy={loading}>
        {result.error && !loading ? (
          <div className="blog-state">
            <p role="alert">{result.error}</p>
            <button className="btn light" type="button" onClick={() => setRetry((r) => r + 1)}>
              Try again
            </button>
          </div>
        ) : data && data.blogs.length === 0 && !loading ? (
          <div className="blog-state">
            <p>No articles match {query.search ? `“${query.search}”` : "this category"} yet.</p>
          </div>
        ) : (
          // The first page leads with its newest article (wider, image beside the text): .lead
          <ul className={`blog-cards${query.page === 1 ? " lead" : ""}${loading ? " is-loading" : ""}`}>
            {/* The first row sits in the first screen: its images must not be lazy (the first one is the LCP). */}
            {data?.blogs.map((post, i) => <BlogCard post={post} key={post._id} image={i === 0 ? "lcp" : i < 3 ? "eager" : undefined} />)}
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
