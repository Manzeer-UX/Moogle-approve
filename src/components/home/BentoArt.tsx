import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";

const WIRES = [
  "M0 23 C80 23 70 83 150 83",
  "M0 83 H150",
  "M0 143 C80 143 70 83 150 83",
];

/**
 * Small line illustrations for the two large "Why" tiles, drawn from react-icons glyphs and
 * hairlines (decorative; the tile's text says it all). They assemble when the section scrolls
 * into view, then loop gently (app/home.css `.ba`); still with reduced motion.
 * - ownership: your models, pipelines and code flow into an open lock (no lock-in);
 * - foundation: a pulse climbs from the data layer through retrieval and security to the model.
 */
export function BentoArt({ kind }: { kind: "ownership" | "foundation" }) {
  if (kind === "ownership") {
    return (
      <div className="ba ba-own" aria-hidden="true">
        <div className="ba-col">
          {(["cube", "flow", "code"] as const).map((name, n) => (
            <span className="ba-node" key={name} style={{ "--n": n } as CSSProperties}>
              <Icon name={name} />
            </span>
          ))}
        </div>
        {/* 150 x 166: the three nodes' centres are at y 23, 83 and 143, the lock's at 83 */}
        <svg className="ba-wires" viewBox="0 0 150 166">
          {WIRES.map((d) => (
            <path key={d} d={d} />
          ))}
          {WIRES.map((d, p) => (
            <path key={`flow-${d}`} className="ba-flow" d={d} pathLength={1} style={{ "--p": p } as CSSProperties} />
          ))}
        </svg>
        <span className="ba-node ba-end" style={{ "--n": 3 } as CSSProperties}>
          <Icon name="unlock" />
        </span>
      </div>
    );
  }
  return (
    <div className="ba ba-stack" aria-hidden="true">
      <span className="ba-node ba-end" style={{ "--n": 3 } as CSSProperties}>
        <Icon name="cube" />
      </span>
      <span className="ba-stem" />
      {(["shieldCheck", "search", "database"] as const).map((name, n) => (
        <span className="ba-layer" key={name} style={{ "--n": 2 - n, "--w": `${46 + n * 22}%` } as CSSProperties}>
          <Icon name={name} />
        </span>
      ))}
    </div>
  );
}
