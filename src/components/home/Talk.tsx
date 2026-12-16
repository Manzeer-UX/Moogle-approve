import type { CSSProperties } from "react";
import { BlurText } from "@/components/ui/BlurText";
import { RevealSection } from "@/components/ui/RevealSection";
import { ContactForm } from "./ContactForm";

export function Talk() {
  return (
    <RevealSection className="band" id="talk" threshold={0.15}>
      <div className="in cta">
        <div>
          <div className="eyebrow" data-rv>
            Next Steps
          </div>
          <h2>
            <BlurText text="Discuss your roadmap with an AI solutions architect." />
          </h2>
          <p className="lede" data-rv style={{ "--i": 2 } as CSSProperties}>
            Share where your team is facing friction. In a focused 30-minute technical session, we will assess your current
            constraints and outline a practical path toward production. No sales pitch, no commitment.
          </p>
        </div>
        <div data-rv style={{ "--i": 3 } as CSSProperties}>
          <ContactForm />
        </div>
      </div>
    </RevealSection>
  );
}
