import { BlurText } from "@/components/ui/BlurText";
import { Icon } from "@/components/ui/Icon";
import { RevealSection } from "@/components/ui/RevealSection";
import { CAPABILITIES } from "@/lib/content";
import { pageHref } from "@/lib/routes";
import { CapIndex } from "./CapIndex";

const groupId = (i: number) => `cap-${i + 1}`;

/**
 * Capabilities & Solutions: the heading and a sticky index of the four categories on the left, and
 * every category with all its solutions on the right, one group under another. The index marks the
 * group being read as the page scrolls (CapIndex) and jumps to a group when chosen. On narrow screens
 * the index is left out and the groups simply follow one another.
 */
export function Capabilities() {
  return (
    <RevealSection className="band" id="capabilities" threshold={0.1}>
      <div className="in cx">
        <div className="cx-side">
          <h2>
            <BlurText text="Capabilities & Solutions" />
          </h2>
          <CapIndex
            label="Capability categories"
            items={CAPABILITIES.map((cat, i) => ({
              id: groupId(i),
              title: cat.title,
              icon: cat.icon,
              count: cat.items.length,
            }))}
          />
        </div>

        <div className="cx-groups">
          {CAPABILITIES.map((cat, i) => (
            <section className="cx-g" id={groupId(i)} tabIndex={-1} key={cat.title} aria-labelledby={`${groupId(i)}-h`}>
              <header className="cx-g-h">
                <span className="cx-g-n">
                  <Icon name={cat.icon} />
                  Category {String(i + 1).padStart(2, "0")}
                </span>
                <h3 id={`${groupId(i)}-h`}>{cat.title}</h3>
                <p>{cat.text}</p>
              </header>
              <ul className="cx-cards">
                {cat.items.map((s) => (
                  <li key={s.slug}>
                    <a className="cx-card" href={pageHref(s.slug)}>
                      <span className="cx-card-top" aria-hidden="true">
                        <span className="cx-card-i">
                          <Icon name={s.icon} />
                        </span>
                        <span className="cx-card-a">
                          <Icon name="arrowUpRight" />
                        </span>
                      </span>
                      <b>{s.title}</b>
                      <span className="cx-card-d">{s.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
