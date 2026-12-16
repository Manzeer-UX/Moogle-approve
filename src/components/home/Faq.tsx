import type { CSSProperties } from "react";
import { BlurText } from "@/components/ui/BlurText";
import { Icon } from "@/components/ui/Icon";
import { RevealSection } from "@/components/ui/RevealSection";
import { FAQS } from "@/lib/content";

/**
 * Frequently Asked Questions: native <details> accordion (keyboard and screen-reader friendly,
 * no JavaScript). The first answer starts open. Items open independently, so answers can be
 * compared; they slide open where the browser can animate to an intrinsic size.
 */
export function Faq() {
  return (
    <RevealSection className="band" id="faq" threshold={0.15}>
      <div className="in">
        <div className="faq">
          <h2>
            <BlurText text="Frequently Asked Questions" />
          </h2>
          <div className="faq-list">
            {FAQS.map((f, i) => (
              <details className="faq-q" open={i === 0} key={f.q} data-rv style={{ "--i": i + 1 } as CSSProperties}>
                <summary>
                  <span className="faq-i" aria-hidden="true">
                    <Icon name="plus" />
                  </span>
                  <span className="faq-t">
                    <span className="faq-n">{String(i + 1).padStart(2, "0")}</span> {f.q}
                  </span>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
