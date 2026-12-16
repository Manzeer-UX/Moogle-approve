import { notFound } from "next/navigation";
import { BlogCard, blogDate } from "@/components/blog/BlogCard";
import { BlogActions } from "@/components/blog/BlogActions";
import { BlogViewCounter } from "@/components/blog/BlogViewCounter";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Talk } from "@/components/home/Talk";
import { JsonLd, toJsonLd } from "@/components/seo/JsonLd";
import { CmsImage } from "@/components/ui/CmsImage";
import { Icon } from "@/components/ui/Icon";
import { absoluteMediaUrl, mediaUrl } from "@/lib/api/media";
import { SITE_URL } from "@/lib/api/config";
import {
  getAuthor,
  getBlog,
  getBlogFaqs,
  getCrawlableLinks,
  getInterlinks,
  getPageImages,
  htmlToText,
  optional,
  relatedBlogs,
  renderStoredHtml,
  safeJsonLd,
  seoMetadata,
} from "@/lib/api/server";
import type { Author, Blog, FaqGroup, PageImage } from "@/lib/api/types";
import { pageHref, withBase } from "@/lib/routes";

type Props = { params: Promise<{ slug: string }> };

/*
 * Every published post is prerendered. On a Node server, a post published after the build
 * renders on its first request (dynamicParams is left at its default) and is then cached.
 */
export async function generateStaticParams() {
  const links = await optional(getCrawlableLinks("blog"), {}, "blog slugs");
  return (links.blogs ?? []).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props) {
  const blog = await getBlog((await params).slug);
  // The 404 page for a missing post is rendered in the browser, which takes its title from here.
  if (!blog) return { title: "Page not found" };
  return seoMetadata(blog, {
    title: blog.title.trim(),
    description: blog.excerpt ?? htmlToText(blog.content).slice(0, 160),
    image: blog.featuredImage,
    type: "article",
  });
}

/** "Gurpreet Singh" -> "GS" (shown when there's no avatar or it fails to load). */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

/** The post's own schema when it enables one, otherwise a BlogPosting built from its fields. */
function articleJsonLd(blog: Blog, images: PageImage[], author: Author | null): string | null {
  if (blog.enableSchema) {
    const own = safeJsonLd(blog.schemaMarkup);
    if (own) return own;
  }
  const image = [absoluteMediaUrl(blog.featuredImage), ...images.map((i) => absoluteMediaUrl(i.url))].filter(Boolean);
  return toJsonLd({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: (blog.metaTitle ?? blog.title).trim(),
    description: blog.metaDescription ?? blog.excerpt,
    image: [...new Set(image)],
    datePublished: blog.publishDate,
    dateModified: blog.lastModified ?? blog.updatedAt,
    author: blog.author ? { "@type": "Person", name: author?.fullName ?? blog.author } : undefined,
    publisher: { "@type": "Organization", name: "MoogleLabs" },
    mainEntityOfPage: blog.canonicalUrl ?? `${SITE_URL}${withBase(`/blog/${blog.slug}`)}`,
  });
}

/** FAQ schema for groups that enable it: the stored markup, or one built from the questions. */
function faqJsonLd(groups: FaqGroup[]): string[] {
  return groups
    .filter((g) => g.schemaEnabled && g.questions?.length)
    .map(
      (g) =>
        safeJsonLd(g.schemaMarkup) ??
        toJsonLd({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: g.questions.map((q) => ({
            "@type": "Question",
            name: q.question,
            acceptedAnswer: { "@type": "Answer", text: htmlToText(q.answer) },
          })),
        }),
    );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) notFound();

  const path = `/blog/${slug}`;
  const [faqs, author, interlinks, images, related] = await Promise.all([
    optional(getBlogFaqs(slug), [], "blog FAQs"),
    blog.author ? optional(getAuthor(blog.author), null, "author") : null,
    optional(getInterlinks(path), [], "interlinks"),
    optional(getPageImages(path), [], "page images"),
    optional(relatedBlogs(blog), [], "related posts"),
  ]);

  const title = blog.title.trim();
  const date = blogDate(blog);
  const hero = mediaUrl(blog.featuredImage);
  const heroAlt = blog.featuredImageAlt?.trim() || images.find((i) => i.url === blog.featuredImage)?.altText || "";
  const questions = faqs.flatMap((g) => g.questions ?? []);
  const authorName = author?.fullName ?? blog.author;
  const avatar = mediaUrl(author?.avatar);

  return (
    <>
      <JsonLd json={articleJsonLd(blog, images, author)} />
      {faqJsonLd(faqs).map((json, i) => (
        <JsonLd json={json} key={i} />
      ))}
      <BlogViewCounter slug={slug} />

      <section className="band blog-hero" id="top">
        <div className="in">
          <nav className="crumb" aria-label="Breadcrumb">
            <a href={withBase("/")}>Home</a>
            <span>/</span>
            <a href={pageHref("blog")}>Blog</a>
            <span>/</span>
            <b>{title}</b>
          </nav>
          {!!blog.tags?.length && (
            <ul className="blog-tags">
              {blog.tags.map((t) => (
                <li className="svc-tag" key={t}>
                  {t}
                </li>
              ))}
            </ul>
          )}
          <h1>{title}</h1>
          <p className="blog-meta">
            {authorName && <span>By {authorName}</span>}
            {date && <time dateTime={blog.publishDate}>{date}</time>}
            {!!blog.readTime && <span>{blog.readTime} min read</span>}
          </p>
        </div>
      </section>

      <section className="band blog-main">
        <div className="in blog-grid">
          <article className="blog-col">
            {hero && (
              <figure className="blog-figure" data-media>
                <CmsImage src={hero} alt={heroAlt} width={1200} height={630} sizes="(max-width: 1080px) 100vw, 860px" preload />
              </figure>
            )}
            <BlogActions title={title} />
            <div className="blog-body" id="article-body" data-media dangerouslySetInnerHTML={{ __html: renderStoredHtml(blog.content, interlinks, path) }} />

            {questions.length > 0 && (
              <section className="svc-faq blog-faq" aria-labelledby="faq-t">
                <h2 id="faq-t">Frequently Asked Questions</h2>
                <div className="svc-faq-l">
                  {questions.map((q, i) => (
                    <details open={i === 0} key={q.id}>
                      <summary>
                        <span className="faq-i" aria-hidden="true">
                          <Icon name="plus" />
                        </span>
                        <span className="faq-t">{q.question}</span>
                      </summary>
                      <div className="blog-faq-a" dangerouslySetInnerHTML={{ __html: renderStoredHtml(q.answer, [], path) }} />
                    </details>
                  ))}
                </div>
              </section>
            )}

            {authorName && (
              <aside className="blog-author" aria-label="About the author">
                <span className="blog-author-av" data-media aria-hidden="true">
                  {initials(authorName)}
                  {avatar && <CmsImage src={avatar} alt="" width={72} height={72} />}
                </span>
                <div>
                  <span>Written by</span>
                  <b>{authorName}</b>
                  {author?.designation && <small>{author.designation}</small>}
                  {author?.description && <p>{author.description}</p>}
                </div>
              </aside>
            )}

            <div className="blog-news">
              <NewsletterForm />
            </div>
          </article>

          <aside className="blog-side">
            <ConsultationForm source={title} />
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="band svc-sec svc-soft" id="related">
          <div className="in">
            <div className="svc-head">
              <div className="eyebrow">Keep reading</div>
              <h2>Related Articles</h2>
            </div>
            <ul className="blog-cards">
              {related.map((post) => (
                <BlogCard post={post} key={post._id} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <Talk />
    </>
  );
}
