import type { CSSProperties } from "react";
import { BlurText } from "@/components/ui/BlurText";
import { Icon } from "@/components/ui/Icon";
import { Magnet } from "@/components/ui/Magnet";
import { RevealSection } from "@/components/ui/RevealSection";
import { OM_ROWS, OM_STAGES } from "@/lib/content";
import { CONTACT_PAGE, pageHref } from "@/lib/routes";
import { OperatingModelChart } from "./OperatingModelChart";

export function OperatingModel() {
  return (
    <RevealSection className="band omx" id="operating-model" threshold={0.1}>
      <div className="in">
        <header className="sec-head">
          <div>
            <div className="eyebrow" data-rv>
              From one use case to an operating model
            </div>
            <h2>
              <BlurText text="We don't build isolated AI apps. We build AI that scales." />
            </h2>
          </div>
          <p data-rv style={{ "--i": 2 } as CSSProperties}>
            Once the first use case proves value, we put the architecture, data foundation, governance, reusable
            components and engineering practices in place, so every next use case is faster, cheaper and safer.
          </p>
        </header>

        <OperatingModelChart stages={OM_STAGES} rows={OM_ROWS} />

        <div className="omx-ft" data-rv style={{ "--i": 4 } as CSSProperties}>
          <span>Every stage measured with PRISM AI: quality, cost and reliability</span>
          <Magnet>
            <a className="btn" href={pageHref(CONTACT_PAGE)}>
              Plan your operating model <Icon name="arrowRight" className="btn-i" />
            </a>
          </Magnet>
        </div>
      </div>
    </RevealSection>
  );
}
