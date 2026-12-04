import { Talk } from "@/components/home/Talk";
import { JsonLd } from "@/components/seo/JsonLd";
import { TestimonialCard, type TestimonialItem } from "@/components/service/Testimonials";
import { mediaUrl } from "@/lib/api/media";
import { listTestimonials, optional, routeJsonLd, routeMetadata } from "@/lib/api/server";
import type { Testimonial } from "@/lib/api/types";
import { withBase } from "@/lib/routes";

const DEFAULTS = {
  title: "Testimonials",
  description: "What clients say about working with MoogleLabs on AI, blockchain, data and DevOps projects.",
};

export const generateMetadata = () => routeMetadata("testimonial", DEFAULTS);

/** Placeholder values the backend stores for "no company". */
const blank = (s: string | undefined) => {
  const v = s?.trim();
  return !v || /^n\/?a$/i.test(v) ? undefined : v;
};

function platformName(logo: string | undefined) {
  if (!logo) return undefined;
  if (/upwork/i.test(logo)) return "Upwork";
  if (/clutch/i.test(logo)) return "Clutch";
  return undefined;
}

function toItem(t: Testimonial): TestimonialItem {
  const logo = mediaUrl(t.platformLogo);
  return {
    id: t._id,
    name: t.clientName.trim(),
    title: blank(t.clientDesignation),
    company: blank(t.clientCompany),
    heading: blank(t.reviewHeading),
    paras: t.review.map((p) => p.trim()).filter(Boolean),
    rating: t.rating,
    logo,
    platform: platformName(logo),
  };
}

/** /testimonial: every active client testimonial, from the backend (as on mooglelabs.com/testimonial). */
export default async function TestimonialPage() {
  const [list, jsonLd] = await Promise.all([
    optional(listTestimonials(100), [], "testimonials"),
    routeJsonLd("testimonial"),
  ]);
  const items = list.map(toItem).filter((t) => t.name && t.paras.length);
  // The hero shows the featured review (or the newest); the grid shows the rest.
  const featuredId = list.find((t) => t.isFeatured)?._id;
  const lead = items.find((t) => t.id === featuredId) ?? items[0];
  const rest = items.filter((t) => t !== lead);

  return (
    <>
      <JsonLd json={jsonLd} />
      <section className={lead ? "band svc-hero tm-hero" : "band svc-hero svc-hero-solo"} id="top">
        <div className="in">
          <div>
            <nav className="crumb" aria-label="Breadcrumb">
              <a href={withBase("/")}>Home</a>
              <span>/</span>
              <b>Testimonials</b>
            </nav>
            <h1>
              Customers love our team,
              <br />
              <span className="tm-accent">So will you.</span>
            </h1>
          </div>
          {lead && <TestimonialCard t={lead} featured />}
        </div>
      </section>

      <section className="band svc-sec tm-sec" id="testimonials">
        <div className="in">
          {rest.length ? (
            <ul className="tm-grid">
              {rest.map((t) => (
                <li key={t.id}>
                  <TestimonialCard t={t} />
                </li>
              ))}
            </ul>
          ) : (
            !lead && <p className="lede">Testimonials can&apos;t be loaded right now. Please try again shortly.</p>
          )}
        </div>
      </section>

      <Talk />
    </>
  );
}
