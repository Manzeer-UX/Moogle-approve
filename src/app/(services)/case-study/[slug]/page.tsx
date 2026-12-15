import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServicePage } from "@/components/service/ServicePage";
import { getCaseStudy, getCrawlableLinks, listCaseStudies, optional, safeJsonLd, seoMetadata } from "@/lib/api/server";
import { caseStudyPage } from "@/lib/case-study-page";

type Props = { params: Promise<{ slug: string }> };

/*
 * Case studies come from the backend only (/case-study/<slug>); there is no static copy.
 * Every published one is prerendered. On a Node server, one published after the build renders
 * on its first request (dynamicParams is left at its default) and is then cached.
 */

export async function generateStaticParams() {
  const links = await optional(getCrawlableLinks("case-study"), {}, "case-study slugs");
  return (links.caseStudies ?? []).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const cs = await getCaseStudy((await params).slug);
  // The 404 page for a missing case study is rendered in the browser, which takes its title from here.
  if (!cs) return { title: "Page not found" };
  return seoMetadata(cs, {
    title: cs.title.trim(),
    description: cs.shortDescription ?? "",
    image: cs.featuredImage || cs.heroBannerImage,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  // A missing case study is a 404; a backend failure shows the error page (never stale copy).
  const cs = await getCaseStudy(slug);
  if (!cs) notFound();

  const similar = await optional(listCaseStudies({ category: cs.category, limit: 4 }), null, "similar case studies");
  const others = (similar?.caseStudies ?? []).filter((c) => c.slug !== cs.slug).slice(0, 3);

  return (
    <>
      <JsonLd json={cs.enableSchema ? safeJsonLd(cs.schemaMarkup) : null} />
      {/* .svc-case: the tighter, balanced case study layout (app/(services)/service.css). */}
      <div className="svc-case">
        <ServicePage data={caseStudyPage(cs, others)} />
      </div>
    </>
  );
}
