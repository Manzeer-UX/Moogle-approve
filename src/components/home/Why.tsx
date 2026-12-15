import { Icon } from "@/components/ui/Icon";
import { DIFFERENTIATORS } from "@/lib/content";

export function Why() {
  return (
    <section className="band" id="why">
      <div className="in why-layout">
        <header className="why-intro">
          <div className="eyebrow">Why MoogleLabs</div>
          <h2>We do not sell headcount or prototypes. We deliver operational capability.</h2>
          <p className="lede">
            An end-to-end transformation partner, taking ownership from the business problem to secure, governed, and
            scalable AI/ML solutions.
          </p>
        </header>
        <dl className="why-list">
          {DIFFERENTIATORS.map((d) => (
            <div className="why-item" key={d.title}>
              <dt>
                <span className="why-icon">
                  <Icon name={d.icon} />
                </span>
                {d.title}
              </dt>
              <dd>{d.text}</dd>
              <dd>
                <b>Differentiator:</b> {d.short}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
