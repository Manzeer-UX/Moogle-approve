import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { DEVFORGE_INNER, DEVFORGE_OUTER } from "@/lib/content";
import { EXTERNAL, newTab } from "@/lib/routes";

const products = [...DEVFORGE_INNER, ...DEVFORGE_OUTER];
const byName = new Map(products.map((p) => [p.name, p]));

/**
 * Where the products work in our delivery, as the service pages list them under "Tools we use":
 * Pulse-Ai to agree the scope, ThinkDocs, VIRA and REX to profile and assess, Autonomo AI,
 * Agent-Pipeline and Alluvium to build, STAGE to validate, IAN to run. The rest of the suite follows.
 */
const FLOW: { step: string; names: string[] }[] = [
  { step: "Scope", names: ["Pulse-Ai"] },
  { step: "Assess", names: ["ThinkDocs", "VIRA", "REX"] },
  { step: "Build", names: ["Autonomo AI", "Agent-Pipeline", "Alluvium"] },
  { step: "Validate", names: ["STAGE"] },
  { step: "Run", names: ["IAN"] },
];
const inFlow = new Set(FLOW.flatMap((s) => s.names));
const more = products.filter((p) => !inFlow.has(p.name));

function Chip({ name }: { name: string }) {
  const product = byName.get(name);
  if (!product) return null;
  return (
    <li>
      <a className="dfw-chip" href={`${EXTERNAL.devforge}/${product.path}`} {...newTab}>
        {product.name}
        <Icon name="arrowUpRight" className="dfw-chip-a" />
      </a>
    </li>
  );
}

/**
 * The DevForge.ai suite along our delivery: a rail of five steps, each with the products used in it,
 * then the rest of the suite. The steps light up one after another down the rail, in a slow loop
 * that holds while the pointer is over it (app/home.css); with reduced motion nothing moves.
 */
export function DevForgeProducts() {
  return (
    <div className="dfw" style={{ "--n": FLOW.length } as CSSProperties}>
      <a className="dfw-hub" href={EXTERNAL.devforge} {...newTab}>
        <span className="dfw-hub-t">DevForge.ai</span>
        <span className="dfw-hub-c">{products.length} AI products, used across our delivery</span>
        <Icon name="arrowUpRight" className="dfw-hub-a" />
      </a>

      <ol className="dfw-flow">
        {FLOW.map((s, i) => (
          <li key={s.step} className="dfw-step" style={{ "--i": i } as CSSProperties}>
            <span className="dfw-dot" aria-hidden="true" />
            <span className="dfw-step-t">{s.step}</span>
            <ul className="dfw-chips" aria-label={`Used to ${s.step.toLowerCase()}`}>
              {s.names.map((name) => (
                <Chip key={name} name={name} />
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="dfw-more">
        <span className="dfw-step-t">More in the suite</span>
        <ul className="dfw-chips">
          {more.map((p) => (
            <Chip key={p.path} name={p.name} />
          ))}
        </ul>
      </div>
    </div>
  );
}
