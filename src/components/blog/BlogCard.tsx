import { CmsImage } from "@/components/ui/CmsImage";
import { mediaUrl } from "@/lib/api/media";
import type { BlogSummary } from "@/lib/api/types";
import { pageHref } from "@/lib/routes";

/** "November 11, 2026": the backend's formatted date, or the publish date formatted here. */
export function blogDate(post: Pick<BlogSummary, "formattedDate" | "publishDate">): string | undefined {
  if (post.formattedDate) return post.formattedDate;
  if (!post.publishDate) return undefined;
  const d = new Date(`${post.publishDate}T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? undefined
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

export const blogHref = (slug: string) => pageHref(`blog/${encodeURIComponent(slug)}`);

/**
 * A post in a list: image, first tag, title, excerpt, date and reading time. `image` is for the
 * cards in a page's first screen: "lcp" for the first one (the page's largest paint, fetched with
 * high priority), "eager" for the rest of its row. Other cards load their image lazily.
 */
export function BlogCard({ post, image }: { post: BlogSummary; image?: "lcp" | "eager" }) {
  const img = mediaUrl(post.featuredImage);
  const date = blogDate(post);
  const tag = post.tags?.[0];
  return (
    <li>
      <a className="blog-card" href={blogHref(post.slug)}>
        <span className="blog-card-img" data-media>
          {img && (
            <CmsImage
              src={img}
              alt={post.featuredImageAlt?.trim() ?? ""}
              width={640}
              height={360}
              // The blog's first card leads its page, wider (styles/blog.css .blog-cards.lead).
              sizes={image === "lcp" ? "(max-width: 900px) 100vw, 720px" : "(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 400px"}
              preload={image === "lcp"}
              eager={image === "eager"}
            />
          )}
        </span>
        <span className="blog-card-b">
          {tag && <span className="svc-tag">{tag}</span>}
          <h3>{post.title.trim()}</h3>
          {post.excerpt && <p>{post.excerpt}</p>}
          {(date || post.readTime) && (
            <small>
              {date}
              {date && post.readTime ? " · " : ""}
              {post.readTime ? `${post.readTime} min read` : ""}
            </small>
          )}
        </span>
      </a>
    </li>
  );
}
