import { DIFFERENTIATORS } from "@/lib/content";

/**
 * Why MoogleLabs: a ruled list, title beside its one-line proof. The "operating model"
 * differentiator is left out here: the operating model section just above makes that case in full.
 */
export function Why() {
  const items = DIFFERENTIATORS.filter((d) => d.title !== "From one use case to an operating model");

  return (
    <section className="band" id="why">
      <div className="in">
        <div className="eyebrow">Why MoogleLabs</div>
        <h2>We do not sell headcount or prototypes. We deliver operational capability.</h2>
        <dl className="why-list">
          {items.map((d) => (
            <div className="wy" key={d.title}>
              <dt>{d.title}</dt>
              <dd>{d.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
