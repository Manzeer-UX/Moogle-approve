import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { RevealSection } from "@/components/ui/RevealSection";
import { ScrollRevealText } from "@/components/ui/ScrollRevealText";
import { DIFFERENTIATORS } from "@/lib/content";
import { BentoArt } from "./BentoArt";
import { MagicBento } from "./MagicBento";

export function Why() {
  return (
    <RevealSection className="band" id="why" threshold={0.1}>
      <div className="in">
        <header className="why-intro">
          <div className="eyebrow" data-rv>
            Why MoogleLabs
          </div>
          <h2>
            <ScrollRevealText text="We do not sell headcount or prototypes. We deliver operational capability." />
          </h2>
          <p className="lede" data-rv style={{ "--i": 1 } as CSSProperties}>
            An end-to-end transformation partner, taking ownership from the business problem to secure, governed, and
            scalable AI/ML solutions.
          </p>
        </header>
        <MagicBento>
          {DIFFERENTIATORS.map((d, i) => (
            <div className="bento-tile" key={d.title} data-rv style={{ "--i": i + 2 } as CSSProperties}>
              <dl>
                <dt>
                  <span className="why-icon">
                    <Icon name={d.icon} />
                  </span>
                  {d.title}
                </dt>
                <dd>{d.text}</dd>
                <dd className="why-diff">
                  <b>Differentiator:</b> {d.short}
                </dd>
              </dl>
              {/* the two large tiles (third and fourth) get an illustration below their text */}
              {i === 2 && <BentoArt kind="ownership" />}
              {i === 3 && <BentoArt kind="foundation" />}
            </div>
          ))}
        </MagicBento>
      </div>
    </RevealSection>
  );
}
