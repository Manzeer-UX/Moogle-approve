import type { Metadata } from "next";
import { Talk } from "@/components/home/Talk";
import { listAllCaseStudies, optional } from "@/lib/api/server";
import { pageHref } from "@/lib/routes";
import {
  PORTFOLIO_SECTION,
  SITEMAP,
  type SitemapItem,
} from "@/lib/sitemap-data";
import "@/styles/talk.css";
import "./sitemap.css";

const title = "Sitemap";
const description =
  "Every MoogleLabs service, industry, knowledge page and portfolio project in one place.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
  twitter: { card: "summary", title, description },
};

function Item({ item }: { item: SitemapItem }) {
  const href = item.href ?? (item.slug ? pageHref(item.slug) : undefined);
  return (
    <li>
      {href ? <a href={href}>{item.label}</a> : <span>{item.label}</span>}
    </li>
  );
}

/** Every published case study from the backend (none when it is unavailable). */
async function portfolioItems(): Promise<SitemapItem[]> {
  const list = await optional(listAllCaseStudies(), [], "sitemap case studies");
  return list.map((c) => ({
    label: c.title.trim(),
    slug: `case-study/${c.slug}`,
  }));
}

export default async function SitemapPage() {
  const portfolio = await portfolioItems();
  const sections = SITEMAP.map((s) =>
    s.title === PORTFOLIO_SECTION
      ? { ...s, groups: s.groups.map((g) => ({ ...g, items: portfolio })) }
      : s,
  ).filter((s) => s.groups.some((g) => g.items.length));
  // Sections with sub-groups (Solutions, Services) get a column per group; the rest share one row.
  const grouped = sections.filter((s) => s.groups.length > 1);
  const rest = sections.filter((s) => s.groups.length <= 1);

  return (
    <>
      <section className="band smp-hero">
        <div className="in">
          <h1>Sitemap</h1>
        </div>
      </section>

      <section className="band smp-body">
        <div className="in">
          {grouped.map((section) => (
            <div
              className="smp-sec"
              id={section.title.toLowerCase()}
              key={section.title}
            >
              <h2>{section.title}</h2>
              <div className="smp-grid smp-services">
                {section.groups.map((g) => (
                  <div key={g.title}>
                    <h3>{g.title}</h3>
                    <ul>
                      {g.items.map((it) => (
                        <Item key={it.label} item={it} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="smp-grid smp-rest">
            {rest.map((s) => (
              <div className="smp-sec" id={s.title.toLowerCase()} key={s.title}>
                <h2>{s.title}</h2>
                <ul>
                  {s.groups
                    .flatMap((g) => g.items)
                    .map((it) => (
                      <Item key={it.label} item={it} />
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Talk />
    </>
  );
}
