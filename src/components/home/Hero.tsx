import { Icon } from "@/components/ui/Icon";
import { SplitText } from "@/components/ui/SplitText";
import { CHALLENGES, CLIENTS } from "@/lib/content";
import { CONTACT_PAGE, pageHref } from "@/lib/routes";
import { ChallengePicker } from "./ChallengePicker";
import { ClientMark } from "./ClientMark";
import { HeroGlobe } from "./HeroGlobe";

export function Hero() {
  const items = CHALLENGES.map((c) => ({
    href: pageHref(c.slug),
    question: c.question,
    icon: <Icon name={c.icon} />,
  }));

  return (
    <section className="hero band" id="top">
      <HeroGlobe />
      <div className="in">
        <div className="h-grid">
          <div>
            <h1 className="split">
              <SplitText parts={[{ text: "We take enterprise AI from pilot to production." }]} />
            </h1>
            <p className="lede">
              Secure, governed, cost-efficient AI platforms built inside your core operational stack, with every stage
              measured in PRISM AI, our own observability platform.
            </p>
            <div className="ctas">
              <a className="btn" href={pageHref(CONTACT_PAGE)}>
                Discuss Your AI Roadmap <span aria-hidden="true">&#8594;</span>
              </a>
            </div>
          </div>
          <ChallengePicker title="Where is your AI roadmap encountering friction?" hint="Pick one to start" items={items} />
        </div>

        <div className="h-strip">
          <span>Trusted by teams at</span>
          <div className="names">
            <div className="marq">
              {CLIENTS.map((c) => (
                <ClientMark key={c.name} client={c} />
              ))}
              {CLIENTS.map((c) => (
                <ClientMark key={`${c.name}-dup`} client={c} hidden />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
