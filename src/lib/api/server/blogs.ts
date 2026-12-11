import "server-only";
import { REVALIDATE } from "../config";
import { seg } from "../http";
import type { Author, Blog, BlogListQuery, BlogListResponse, BlogSummary, Category, FaqGroup } from "../types";
import { backendGet, backendGetOptional, backendMediaExists } from "./backend";
import { TAGS } from "./tags";

/**
 * The card fields of a post. List responses carry each post's full article HTML; dropping it
 * keeps it out of pages and client props.
 */
export function toBlogSummary(b: BlogSummary): BlogSummary {
  const { _id, slug, title, excerpt, featuredImage, featuredImageAlt, author, tags, publishDate, formattedDate, readTime } = b;
  return { _id, slug, title, excerpt, featuredImage, featuredImageAlt, author, tags, publishDate, formattedDate, readTime };
}

/** One page of published blog posts (defaults: page 1, 12 per page, newest first). */
export async function listBlogs(query: BlogListQuery = {}): Promise<BlogListResponse> {
  const data = await backendGet<BlogListResponse>("/api/blogs", {
    query: { page: 1, limit: 12, sortBy: "publishDate", sortOrder: "desc", ...query },
    tags: [TAGS.blogs],
  });
  return { blogs: (data.blogs ?? []).map(toBlogSummary), pagination: data.pagination };
}

/** A published post, or null when it doesn't exist. Never counts a view (see recordBlogView). */
export async function getBlog(slug: string): Promise<Blog | null> {
  const data = await backendGetOptional<{ blog: Blog }>(`/api/blogs/${seg(slug)}`, {
    query: { skipIncrement: true },
    tags: [TAGS.blogs, TAGS.blog(slug)],
  });
  return data?.blog ?? null;
}

/** Other posts sharing the first tag of a post (the current one excluded). */
export async function relatedBlogs(blog: Pick<Blog, "slug" | "tags">, limit = 3) {
  const { blogs } = await listBlogs({ category: blog.tags?.[0], exclude: blog.slug, limit });
  return blogs;
}

/** Blog categories (`name` matches the post tags). */
export async function listBlogCategories(): Promise<Category[]> {
  const data = await backendGet<{ categories: Category[] }>("/api/categories", {
    query: { type: "blogs" },
    tags: [TAGS.categories],
  });
  return data.categories ?? [];
}

/** FAQ groups of a post. An empty array means the post has no FAQ section. */
export async function getBlogFaqs(slug: string): Promise<FaqGroup[]> {
  const data = await backendGetOptional<{ faqs: FaqGroup[] }>(`/api/faqs/blog/${seg(slug)}`, {
    tags: [TAGS.faqs, TAGS.blog(slug)],
  });
  return data?.faqs ?? [];
}

/** An author's public profile, or null when there is none (keep the byline then). */
export async function getAuthor(name: string): Promise<Author | null> {
  const data = await backendGetOptional<{ author: Author & Record<string, unknown> }>(`/api/authors/${seg(name.trim())}`, {
    tags: [TAGS.authors],
    revalidate: REVALIDATE.content,
  });
  if (!data?.author) return null;
  // Keep only the public display fields: the record also carries e-mail addresses.
  const { fullName, designation, description, avatar } = data.author;
  return {
    fullName: (fullName || name).replace(/\s+/g, " ").trim(),
    designation,
    description,
    // Some author records point at an avatar file that isn't on the backend: show the initials then.
    avatar: (await backendMediaExists(avatar)) ? avatar : undefined,
  };
}
