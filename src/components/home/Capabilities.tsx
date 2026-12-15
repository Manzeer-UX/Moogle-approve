import { Icon } from "@/components/ui/Icon";
import { CAPABILITIES, INDUSTRIES } from "@/lib/content";
import { pageHref } from "@/lib/routes";
import { CapabilitiesExplorer } from "./CapabilitiesExplorer";

/** Capabilities & Solutions: pick one of four categories to see its solutions, then the industries we serve. */
export function Capabilities() {
  const categories = CAPABILITIES.map((cat) => ({
    title: cat.title,
    icon: cat.icon,
    text: cat.text,
    items: cat.items.map((s) => ({ title: s.title, text: s.text, href: pageHref(s.slug) })),
  }));
  return (
    <section className="band" id="capabilities">
      <div className="in">
        <h2>Capabilities &amp; Solutions</h2>

        <CapabilitiesExplorer categories={categories} />

        <div className="ind-line">
          <h3>Industries We Serve</h3>
          <p className="lede">Intelligence built around how your sector actually operates.</p>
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
