import { blogDate, blogHref } from "@/components/blog/BlogCard";
import { mediaUrl } from "@/lib/api/media";
import { listBlogs, optional } from "@/lib/api/server";
import { imgTag } from "./case-studies-html";

/**
 * Where an inner page's HTML wants blog posts about a topic: `<!--blogs:databricks-->` becomes
 * the latest three published posts that match "databricks".
 */
export const RELATED_BLOGS_MARKER = /<!--blogs:([^>]+?)-->/g;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Up to three posts about `topic` as light cards, or an empty string when there are none. The
 * backend search also matches the article body, so posts naming the topic in their title,
 * summary or tags come first; body-only matches are used only when there are none of those.
 */
export async function relatedBlogsHtml(topic: string): Promise<string> {
  const found = await optional(
    listBlogs({ search: topic, limit: 12 }).then((r) => r.blogs),
    [],
    `inner page blogs ${topic}`,
  );
  const t = topic.toLowerCase();
  const about = found.filter((b) => [b.title, b.excerpt ?? "", ...(b.tags ?? [])].some((s) => s.toLowerCase().includes(t)));
  const blogs = (about.length ? about : found).slice(0, 3);
  if (!blogs.length) return "";
  const cards = blogs.map((b) => {
    const href = esc(blogHref(b.slug));
    const img = mediaUrl(b.featuredImage);
    const date = blogDate(b);
    const meta = [date, b.readTime ? `${b.readTime} min read` : ""].filter(Boolean).join(" &#183; ");
    return [
      `<a class="pt-blog" href="${href}">`,
      `<span class="pt-blog-img" data-media>${img ? imgTag(img, b.featuredImageAlt?.trim() ?? "") : ""}</span>`,
      `<span class="pt-blog-b">`,
      b.tags?.[0] ? `<small>${esc(b.tags[0])}</small>` : "",
      `<b>${esc(b.title.trim())}</b>`,
      b.excerpt ? `<span class="pt-blog-x">${esc(b.excerpt)}</span>` : "",
      meta ? `<em>${meta}</em>` : "",
      `</span></a>`,
    ].join("");
  });
  return `<div class="pt-blogs">${cards.join("")}</div>`;
}
