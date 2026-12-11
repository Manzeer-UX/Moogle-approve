import { TechChips } from "@/components/service/TechChips";
import { CmsImage } from "@/components/ui/CmsImage";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { listCaseStudyHighlights, optional } from "@/lib/api/server";
import { mediaUrl } from "@/lib/api/media";
import { pageHref } from "@/lib/routes";

/**
 * "Work we've delivered": the latest case studies from the backend (no static cards). The newest
 * one gets the full width and a large image; the next two share a row under it.
 */
export async function Work() {
  const cases = await optional(listCaseStudyHighlights(3), [], "homepage case studies");

  return (
    <section className="band work" id="work">
      <div className="in">
        <h2>Work we&apos;ve delivered</h2>
        {cases.length > 0 && (
          <div className="cases">
            {cases.map((c, i) => {
              const href = pageHref(`case-study/${c.slug}`);
              const img = mediaUrl(c.image);
              const lead = i === 0;
              const meta = [c.category, c.industry].filter(Boolean).join(" · ");
              return (
                <article className={lead ? "case lead" : "case"} key={c.slug}>
                  <div className="cv" data-media>
                    {img && (
                      <CmsImage
                        src={img}
                        alt={c.imageAlt ?? ""}
                        width={lead ? 1200 : 640}
                        height={lead ? 760 : 360}
                        sizes={lead ? "(max-width: 1080px) 100vw, 720px" : "(max-width: 1080px) 100vw, 620px"}
                      />
                    )}
                  </div>
                  <div className="cb">
                    {meta && <p className="case-meta">{meta}</p>}
                    <h3>
                      <a href={href}>{c.title}</a>
                    </h3>
                    {c.summary && <p>{c.summary}</p>}
                    <TechChips tech={c.tech} className="case-tech" />
                    <a className="case-more" href={href} aria-hidden="true" tabIndex={-1}>
                      Read case study &#8594;
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
      <MediaFallback />
    </section>
  );
}
