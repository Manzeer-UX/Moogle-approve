import { Talk } from "@/components/home/Talk";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseStudies } from "@/components/service/CaseStudies";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { mediaUrl } from "@/lib/api/media";
import { listAllCaseStudies, optional, routeJsonLd, routeMetadata } from "@/lib/api/server";
import { CASE_STUDIES_INTRO, type CaseCard } from "@/lib/case-studies";
import { withBase } from "@/lib/routes";

const DEFAULTS = { title: CASE_STUDIES_INTRO.title, description: CASE_STUDIES_INTRO.text };

export const generateMetadata = () => routeMetadata("case-study", DEFAULTS);

/** /case-study: every published case study, from the backend only. */
export default async function CaseStudyIndexPage() {
  const [list, jsonLd] = await Promise.all([optional(listAllCaseStudies(), [], "case studies"), routeJsonLd("case-study")]);
  const items: CaseCard[] = list.map((c) => ({
    title: c.title.trim(),
    text: c.shortDescription?.trim() ?? "",
    category: c.category,
    slug: `case-study/${c.slug}`,
    image: mediaUrl(c.featuredImage),
    imageAlt: c.featuredImageAlt?.trim() || c.title.trim(),
    tech: c.chips,
  }));

  return (
    <>
      <JsonLd json={jsonLd} />
      <section className="band svc-hero svc-hero-solo" id="top">
        <div className="in">
          <div>
            <nav className="crumb" aria-label="Breadcrumb">
              <a href={withBase("/")}>Home</a>
              <span>/</span>
              <b>{CASE_STUDIES_INTRO.title}</b>
            </nav>
            <h1>{CASE_STUDIES_INTRO.title}</h1>
            <p className="lede">{CASE_STUDIES_INTRO.text}</p>
          </div>
        </div>
      </section>

      <section className="band svc-sec" id="case-studies">
        <div className="in">
          {/* Names the card list for the page outline (h1 -> h2 -> card h3) without changing the layout. */}
          <h2 className="visually-hidden">All case studies</h2>
          {items.length ? (
            <CaseStudies items={items} showAll={false} firstScreen />
          ) : (
            <p className="lede">Case studies can&apos;t be loaded right now. Please try again shortly.</p>
          )}
        </div>
      </section>

      <MediaFallback />
      <Talk />
    </>
  );
}
