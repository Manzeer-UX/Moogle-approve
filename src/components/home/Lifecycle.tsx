import type { CSSProperties } from "react";
import { BlurText } from "@/components/ui/BlurText";
import { Icon } from "@/components/ui/Icon";
import { RevealSection } from "@/components/ui/RevealSection";
import { LIFECYCLE } from "@/lib/content";
import { pageHref } from "@/lib/routes";
import { LifecycleRail } from "./LifecycleRail";
import { StageArt } from "./StageArt";

const num = (i: number) => String(i + 1).padStart(2, "0");

/** The seven delivery stages: the section pins and the stages slide past sideways as the page scrolls. */
export function Lifecycle() {
  return (
    <RevealSection className="band life" id="lifecycle" threshold={0.05}>
      <LifecycleRail>
        <div className="lc-sticky">
          <div className="in lc-head">
            <div className="sec-head">
              <h2>
                <BlurText text="The 7 Delivery Stages" />
              </h2>
              <p className="islc" data-rv style={{ "--i": 1 } as CSSProperties}>
                <b>Governed end to end.</b> Security, data and AI governance checks run at every stage, not just at the end.
              </p>
            </div>
          </div>
          <div className="lc-viewport">
            <ol className="lc-rail">
              {LIFECYCLE.map((s, i) => (
                <li className="lc-card" key={s.name} data-rv style={{ "--i": i + 2 } as CSSProperties}>
                  <div className="lc-card-top">
                    <span className="lc-num">{num(i)}</span>
                    <h3>{s.name}</h3>
                  </div>
                  <dl className="lc-dl">
                    <div>
                      <dt>Focus:</dt>
                      <dd>{s.focus}</dd>
                    </div>
                    <div>
                      <dt>Engineering Execution:</dt>
                      <dd>{s.execution}</dd>
                    </div>
                    <div>
                      <dt>Enterprise Outcome:</dt>
                      <dd>{s.outcome}</dd>
                    </div>
                  </dl>
                  <div className="lc-art">
                    <StageArt stage={i} />
                  </div>
                  <div className="lc-solves">
                    <span>Solves:</span>
                    {s.solves.map((l) => (
                      <a key={l.label} href={pageHref(l.slug)}>
                        {l.label} <Icon name="arrowRight" className="link-i" />
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </LifecycleRail>
    </RevealSection>
  );
}
