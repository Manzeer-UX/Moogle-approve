import { TechChips } from "@/components/service/TechChips";
import { CmsImage } from "@/components/ui/CmsImage";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { listCaseStudyHighlights, optional } from "@/lib/api/server";
import { mediaUrl } from "@/lib/api/media";
import { pageHref } from "@/lib/routes";

/**
 * "Work we've delivered": the latest case studies from the backend (no static cards). The newest
 * one is featured across the full width; the next two share a row under it. Each card leads with
 * its headline result from the case study ("1,800 Calls Handled Per Day") when it has one.
 * The heading link is stretched over the whole card, so the card is one click target.
 */
export async function Work() {
  const cases = await optional(listCaseStudyHighlights(3), [], "homepage case studies");

  return (
    <section className="band work" id="work">
      <div className="in">
        <div className="work-h">
          <h2>Work we&apos;ve delivered</h2>
          <a className="work-all" href={pageHref("case-study")}>
            All case studies <span aria-hidden="true">&#8594;</span>
          </a>
        </div>
        {cases.length > 0 && (
          <div className="cases">
            {cases.map((c, i) => {
              const href = pageHref(`case-study/${c.slug}`);
              const img = mediaUrl(c.image);
              const lead = i === 0;
              const meta = [c.category, c.industry].filter(Boolean).join(" · ");
              return (
                <article className={lead ? "case lead" : "case"} key={c.slug} data-media>
                  {img && (
                    <CmsImage
                      src={img}
                      alt={c.imageAlt ?? ""}
                      width={lead ? 1200 : 800}
                      height={lead ? 900 : 450}
                      sizes={lead ? "(max-width: 900px) 100vw, 680px" : "(max-width: 900px) 100vw, 610px"}
                    />
                  )}
                  <header>
                    {meta && <p className="case-meta">{meta}</p>}
                    <h3>
                      <a className="card-link" href={href}>
                        {c.title}
                      </a>
                    </h3>
                  </header>
                  <div className="case-body">
                    {c.result && (
                      <p className="case-result">
                        <b>{c.result.value}</b>
                        <span>{c.result.label}</span>
                      </p>
                    )}
                    {c.summary && <p className="case-sum">{c.summary}</p>}
                    <TechChips tech={c.tech} className="case-tech" />
                  </div>
                  <footer aria-hidden="true">
                    <span className="case-more">Read case study &#8594;</span>
                  </footer>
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
