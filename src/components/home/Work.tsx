import type { CSSProperties } from "react";
import { TechChips } from "@/components/service/TechChips";
import { BlurText } from "@/components/ui/BlurText";
import { CmsImage } from "@/components/ui/CmsImage";
import { Icon } from "@/components/ui/Icon";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { RevealSection } from "@/components/ui/RevealSection";
import { listCaseStudyHighlights, optional } from "@/lib/api/server";
import { mediaUrl } from "@/lib/api/media";
import { pageHref } from "@/lib/routes";
import { WorkIndex } from "./WorkIndex";

/** The three latest case studies as an index; the title link covers its whole row. */
export async function Work() {
  const cases = await optional(listCaseStudyHighlights(3), [], "homepage case studies");

  return (
    <RevealSection className="band work" id="work" threshold={0.15}>
      <div className="in">
        <div className="eyebrow" data-rv>
          Work we&apos;ve delivered
        </div>
        <h2>
          <BlurText text="Proof, not promises" />
        </h2>
        {cases.length > 0 && (
          <WorkIndex>
            {cases.map((c, i) => {
              const href = pageHref(`case-study/${c.slug}`);
              const img = mediaUrl(c.image);
              const meta = [...new Set([c.industry, c.category].filter(Boolean))].join(" ");
              return (
                <article className="case" key={c.slug} data-media>
                  {img && (
                    <div className="case-media">
                      <CmsImage
                        src={img}
                        alt={c.imageAlt ?? ""}
                        width={1200}
                        height={900}
                        sizes="(max-width: 900px) 100vw, 700px"
                      />
                    </div>
                  )}
                  <div className="case-copy" data-rv style={{ "--i": i + 1 } as CSSProperties}>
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
                        <Icon name="arrowRight" />
                      </span>
                    </footer>
                  </div>
                </article>
              );
            })}
          </WorkIndex>
        )}
      </div>
      <MediaFallback />
    </RevealSection>
  );
}
