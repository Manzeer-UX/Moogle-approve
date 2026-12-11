import { Icon } from "@/components/ui/Icon";
import { CAPABILITIES, INDUSTRIES } from "@/lib/content";
import { pageHref } from "@/lib/routes";
import { CapabilitiesExplorer } from "./CapabilitiesExplorer";

/** Capabilities & Solutions: pick one of four categories to see its solutions, then the industries we serve. */
export function Capabilities() {
  const categories = CAPABILITIES.map((cat) => ({
    title: cat.title,
    text: cat.text,
    items: cat.items.map((s) => ({ title: s.title, text: s.text, href: pageHref(s.slug) })),
  }));
  const total = categories.reduce((n, c) => n + c.items.length, 0);

  return (
    <section className="band" id="capabilities">
      <div className="in">
        <h2>
          {total} AI services in {categories.length} groups
        </h2>

        <CapabilitiesExplorer categories={categories} />

        <div className="ind-line">
          <h3>Industries We Serve</h3>
          <ul>
            {INDUSTRIES.map((ind) => (
              <li key={ind.name}>
                <Icon name={ind.icon} />
                <span>{ind.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
