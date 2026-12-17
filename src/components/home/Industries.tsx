import type { CSSProperties } from "react";
import { BlurText } from "@/components/ui/BlurText";
import { Icon } from "@/components/ui/Icon";
import { RevealSection } from "@/components/ui/RevealSection";
import { INDUSTRIES } from "@/lib/content";

/**
 * Industries We Serve: every sector at once, as an index of numbered tiles in one ruled panel
 * (three across on wide screens, a list on narrow ones), rising in one after another.
 */
export function Industries() {
  return (
    <RevealSection className="band ind" id="industries" threshold={0.15}>
      <div className="in">
        <div className="sec-head">
          <h2>
            <BlurText text="Industries We Serve" />
          </h2>
          <p className="lede" data-rv style={{ "--i": 1 } as CSSProperties}>
            Intelligence built around how your sector actually operates.
          </p>
        </div>
        <div className="ind-wrap">
          <ul className="ind-grid">
            {INDUSTRIES.map((ind, i) => (
              <li key={ind.name} className="ind-i" data-rv style={{ "--i": i + 2 } as CSSProperties}>
                <span className="ind-ic" aria-hidden="true">
                  <Icon name={ind.icon} />
                </span>
                <span className="ind-n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="ind-name">{ind.name}</h3>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </RevealSection>
  );
}
