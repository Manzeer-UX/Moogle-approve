import { TechChips } from "@/components/service/TechChips";
import { CmsImage } from "@/components/ui/CmsImage";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { listCaseStudyHighlights, optional } from "@/lib/api/server";
import { mediaUrl } from "@/lib/api/media";
import { CLIENTS } from "@/lib/content";
import { pageHref } from "@/lib/routes";
import { ClientMark } from "./ClientMark";

/** "Work we've delivered": the latest case studies from the backend (no static cards). */
export async function Work() {
  const cases = await optional(listCaseStudyHighlights(3), [], "homepage case studies");

  return (
    <section className="band work" id="work">
      <div className="in">
        <div className="eyebrow">Work we&apos;ve delivered</div>
        <h2>Proof, not promises</h2>
        {cases.length > 0 && (
          <div className="cases">
            {cases.map((c, i) => {
              const href = pageHref(`case-study/${c.slug}`);
              const img = mediaUrl(c.image);
              return (
                <article className="case" key={c.slug}>
                  <div className={`cv c${(i % 3) + 1}`} data-media>
                    {img && (
                      <CmsImage src={img} alt={c.imageAlt ?? ""} width={640} height={280} sizes="(max-width: 1080px) 100vw, 400px" />
                    )}
                    {c.industry && <span className="ind">{c.industry}</span>}
                  </div>
                  <div className="cb">
                    {c.category && <small>{c.category}</small>}
                    <h3>
                      <a href={href}>{c.title}</a>
                    </h3>
                    {c.summary && <p>{c.summary}</p>}
                    <TechChips tech={c.tech} className="case-tech" />
                    {c.result && (
                      <div className="res">
                        <b>{c.result.value}</b>
                        <span>{c.result.label}</span>
                      </div>
                    )}
                    <a className="case-more" href={href} aria-hidden="true" tabIndex={-1}>
                      Read case study &#8594;
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
        <div className="trust">
          <div className="names">
            {CLIENTS.map((c) => (
              <ClientMark key={c.name} client={c} />
            ))}
          </div>
          <small>Replace names with logos once each client approves.</small>
        </div>
      </div>
      <MediaFallback />
    </section>
  );
}
