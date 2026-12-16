import { TechChips } from "@/components/service/TechChips";
import { CmsImage } from "@/components/ui/CmsImage";
import { Icon } from "@/components/ui/Icon";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { listCaseStudyHighlights, optional } from "@/lib/api/server";
import { mediaUrl } from "@/lib/api/media";
import { pageHref } from "@/lib/routes";

/** The latest case study is featured above the next two. The title link covers the whole card. */
export async function Work() {
  const cases = await optional(listCaseStudyHighlights(3), [], "homepage case studies");

  return (
    <section className="band work" id="work">
      <div className="in">
        <div className="work-h">
          <div>
            <div className="eyebrow">Work we&apos;ve delivered</div>
            <h2>Proof, not promises</h2>
          </div>
        </div>
        {cases.length > 0 && (
          <div className="cases">
            {cases.map((c, i) => {
              const href = pageHref(`case-study/${c.slug}`);
              const img = mediaUrl(c.image);
              const lead = i === 0;
              const meta = [...new Set([c.industry, c.category].filter(Boolean))].join(" ");
              return (
                <article className={lead ? "case lead" : "case"} key={c.slug} data-media>
                  {img && (
                    <div className="case-media">
                      <CmsImage
                        src={img}
                        alt={c.imageAlt ?? ""}
                        width={lead ? 1200 : 800}
                        height={lead ? 900 : 450}
                        sizes={lead ? "(max-width: 900px) 100vw, 680px" : "(max-width: 900px) 100vw, 610px"}
                      />
                    </div>
                  )}
                  <div className="case-copy">
                    <header>
                      {meta && <p className="case-meta">{meta}</p>}
                      <h3>
                        <a className="card-link" href={href}>
                          {c.title}
                        </a>
                      </h3>
                    </header>
                    <div className="case-body">
                      {c.summary && <p className="case-sum">{c.summary}</p>}
                      <TechChips tech={c.tech} className="case-tech" />
                    </div>
                    <footer aria-hidden="true">
                      <span className="case-more">
                        Read case study
                        <span className="case-more-arrow">
                          <Icon name="arrowRight" />
                        </span>
                      </span>
                    </footer>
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
