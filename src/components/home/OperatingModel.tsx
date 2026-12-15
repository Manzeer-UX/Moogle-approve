import type { CSSProperties } from "react";
import { RevealSection } from "@/components/ui/RevealSection";
import { OM_ROWS, OM_STAGES } from "@/lib/content";
import { CONTACT_PAGE, pageHref } from "@/lib/routes";

const FILL = ["33%", "67%", "100%"];

export function OperatingModel() {
  return (
    <RevealSection className="band omx" id="operating-model">
      <div className="in">
        <header className="omx-h">
          <div>
            <div className="eyebrow">From one use case to an operating model</div>
            <h2>We don&apos;t build isolated AI apps. We build AI that scales.</h2>
          </div>
          <p>
            Once the first use case proves value, we put the architecture, data foundation, governance, reusable
            components and engineering practices in place, so every next use case is faster, cheaper and safer.
          </p>
        </header>

        <div className="omx-g">
          <div className="omx-ax" aria-hidden="true">
            <b>Business value &#8593;</b>
            <span>Foundations that compound &#8595;</span>
          </div>
          {OM_STAGES.map((s, i) => (
            <div className={`omx-st omx-st--${i + 1}`} key={s.title}>
              <div className="omx-c">
                <span>Stage {String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
          <svg className="omx-curve" viewBox="0 0 1000 280" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 128 C62 124 116 120 167 113 S397 81 500 65 S748 31 833 17 S950 8 1000 4" />
          </svg>
          {OM_ROWS.map((row) => (
            <div className="omx-r" key={row.label}>
              <div className="omx-l">{row.label}</div>
              {row.cells.map((cell, i) => (
                <div className={`omx-cell c${i + 1}`} data-s={`Stage ${String(i + 1).padStart(2, "0")}`} key={cell}>
                  <em style={{ "--f": FILL[i] } as CSSProperties} aria-hidden="true" />
                  {cell}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="omx-ft">
          <span>Every stage measured with PRISM AI: quality, cost and reliability</span>
          <a className="btn" href={pageHref(CONTACT_PAGE)}>
            Plan your operating model &#8594;
          </a>
        </div>
      </div>
    </RevealSection>
  );
}
