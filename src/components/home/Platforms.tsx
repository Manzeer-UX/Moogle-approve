import type { CSSProperties } from "react";
import { BlurText } from "@/components/ui/BlurText";
import { Icon } from "@/components/ui/Icon";
import { RevealSection } from "@/components/ui/RevealSection";
import { PRISM_CHIPS, PRISM_TRACE, STACK } from "@/lib/content";
import { EXTERNAL, newTab, pageHref } from "@/lib/routes";
import { DevForgeProducts } from "./DevForgeProducts";
import { PrismTrace } from "./PrismTrace";

export function Platforms() {
  return (
    <RevealSection className="band" id="platforms" threshold={0.1}>
      <div className="in">
        <div className="sec-head">
          <div>
            <div className="eyebrow" data-rv>
              End-to-End Enterprise Delivery
            </div>
            <h2>
              <BlurText text="One unified team across the full enterprise AI lifecycle." />
            </h2>
          </div>
          <div>
            <p className="lede" data-rv style={{ "--i": 2 } as CSSProperties}>
              One team across the whole AI stack, backed by our own platform and product suite.
            </p>
            <ul className="stack">
              {STACK.map((s, i) => (
                <li key={s} data-rv style={{ "--i": i + 3 } as CSSProperties}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <article className="pf-panel pf-panel--dark platform-card--prism" data-rv style={{ "--i": 2 } as CSSProperties}>
          <div className="pf-copy">
            <span className="platform-label">Our platform</span>
            <h3>PRISM AI</h3>
            <p>Our AI observability and governance platform. See and control every AI system in one place.</p>
            <ul className="platform-features" role="list" aria-label="PRISM AI features">
              {PRISM_CHIPS.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a className="platform-link" href={pageHref("ai-security-governance", "#prism")}>
              See PRISM AI in action <Icon name="arrowRight" className="link-i" />
            </a>
          </div>
          <div className="pf-visual">
            <PrismTrace rows={PRISM_TRACE} />
          </div>
        </article>

        <article className="pf-panel" data-rv style={{ "--i": 3 } as CSSProperties}>
          <div className="pf-copy">
            <span className="platform-label">Our product suite</span>
            <h3>DevForge.ai</h3>
            <p>Purpose-built AI products we designed and run in production, reused in client work.</p>
            <a className="platform-link" href={EXTERNAL.devforge} {...newTab}>
              devforge.ai <Icon name="arrowUpRight" className="link-i" />
            </a>
          </div>
          <div className="pf-visual">
            <DevForgeProducts />
          </div>
        </article>
      </div>
    </RevealSection>
  );
}
