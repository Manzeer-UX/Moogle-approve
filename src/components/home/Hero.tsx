import { Icon } from "@/components/ui/Icon";
import { Magnet } from "@/components/ui/Magnet";
import { VariableProximity } from "@/components/ui/VariableProximity";
import { CHALLENGES } from "@/lib/content";
import { CONTACT_PAGE, pageHref } from "@/lib/routes";
import { FlowingMenu } from "./FlowingMenu";
import { HeroGlobe } from "./HeroGlobe";

export function Hero() {
  const challenges = CHALLENGES.map((c) => ({
    href: pageHref(c.slug),
    text: c.question,
    marquee: c.label,
    icon: <Icon name={c.icon} />,
  }));

  return (
    <section className="hero band" id="top">
      <HeroGlobe />
      <div className="in">
        <div className="h-grid">
          <div className="eyebrow">Enterprise AI Engineering</div>
          <h1 className="h-title">
            <VariableProximity
              lines={[
                [{ text: "From Experimental" }],
                [{ text: "AI to" }, { text: "Production", className: "hero-emphasis" }],
                [{ text: "Intelligence", className: "hero-emphasis" }],
              ]}
            />
          </h1>
          <div className="h-foot">
            <p className="lede">
              We bridge the gap between AI pilots and live deployment by engineering secure, governed, cost-efficient
              platforms inside your core operational stack.
            </p>
            <div className="ctas">
              <Magnet>
                <a className="btn" href={pageHref(CONTACT_PAGE)}>
                  Discuss Your AI Roadmap <Icon name="arrowRight" className="btn-i" />
                </a>
              </Magnet>
            </div>
          </div>
          {/* Where the globe sits on wide screens (HeroGlobe centres it on this box). */}
          <div className="globe-anchor" aria-hidden="true" />
        </div>

        {/* The five challenge entry points, as a FlowingMenu row along the foot of the hero. */}
        <div className="h-pick" id="pick">
          <div className="h-pick-h">
            <b id="pick-title">Where is your AI roadmap encountering friction?</b>
          </div>
          <FlowingMenu items={challenges} labelledBy="pick-title" />
        </div>
      </div>
    </section>
  );
}
