import { TIMEOUT } from "../config";
import { seg } from "../http";
import type { BlogListQuery, BlogListResponse } from "../types";
import { browserRequest, postJson } from "./request";

/** One page of blog posts, for client-side filtering and paging. */
export function fetchBlogs(query: BlogListQuery, signal?: AbortSignal) {
  return browserRequest<BlogListResponse>("/api/blogs", {
    query: { page: 1, limit: 12, sortBy: "publishDate", sortOrder: "desc", ...query },
    signal,
  }).then((r) => r.data);
}

/**
 * Counts one view of a post: the detail request without skipIncrement. Sent at most once per
 * post per browser session, so reloads and back/forward don't inflate the count.
 */
export async function recordBlogView(slug: string): Promise<void> {
  const key = `ml_viewed:${slug}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    // Storage blocked: still count the view once for this page load.
  }
  await browserRequest(`/api/blogs/${seg(slug)}`).catch(() => undefined);
}

/** An AI summary of article text. Call it on a user action only. */
export async function summarizeArticle(input: { title?: string; content: string }): Promise<string> {
  const { data } = await postJson<{ success?: boolean; summary?: unknown }>("/api/blogs/summarize", input, {
    timeout: TIMEOUT.summary,
  });
  if (data.success !== true || typeof data.summary !== "string" || !data.summary.trim()) {
    throw new Error("The summary was not returned");
  }
  return data.summary;
}
