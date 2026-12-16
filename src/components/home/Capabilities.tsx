import type { CSSProperties } from "react";
import { BlurText } from "@/components/ui/BlurText";
import { Icon } from "@/components/ui/Icon";
import { RevealSection } from "@/components/ui/RevealSection";
import { CAPABILITIES } from "@/lib/content";
import { pageHref } from "@/lib/routes";
import { ScrollStack } from "./ScrollStack";

/** Capabilities & Solutions: the four categories as a ScrollStack of cards, each listing its solutions. */
export function Capabilities() {
  return (
    <RevealSection className="band" id="capabilities" threshold={0.1}>
      <div className="in">
        <h2>
          <BlurText text="Capabilities & Solutions" />
        </h2>

        <ScrollStack>
          {CAPABILITIES.map((cat, i) => (
            <article className="ss-card cap-card" key={cat.title} style={{ "--i": i } as CSSProperties}>
              <header className="cap-card-h">
                <span className="cap-card-n">
                  <Icon name={cat.icon} />
                  Category {i + 1}:
                </span>
                <h3>{cat.title}</h3>
                <p>{cat.text}</p>
              </header>
              <ul className="cap-items">
                {cat.items.map((s) => (
                  <li key={s.slug}>
                    <a className="cap-it" href={pageHref(s.slug)}>
                      <b>{s.title}</b>
                      <span className="cap-it-desc">{s.text}</span>
                      <span className="cap-it-arrow">
                        <Icon name="arrowRight" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </ScrollStack>
      </div>
    </RevealSection>
  );
}
