import type { CSSProperties } from "react";
import {
  PiArrowsClockwise,
  PiCloud,
  PiCoins,
  PiCpu,
  PiCube,
  PiDatabase,
  PiGearSix,
  PiMagnifyingGlass,
  PiRobot,
  PiRocketLaunch,
  PiShieldCheck,
  PiTrendUp,
} from "react-icons/pi";

/**
 * A small line illustration for each of the seven delivery stages, drawn from react-icons glyphs
 * and hairlines in the style of the "Why" tiles. All seven run on one shared cycle (app/home.css
 * `.sa`), so the row moves as one: each drawing does its work in the first 45% of the cycle, lands
 * at the same moment (its result lights in the accent), holds, and resets with the others. With
 * reduced motion each shows its landed state. Decorative: the card's text says it all.
 *   0 Discover    a lens moves along the candidates and settles on the right problem
 *   1 Strategize  on a value / feasibility grid, one use case moves into the top-right cell
 *   2 Architect   a security perimeter is drawn round data, model and cloud
 *   3 Build       work flows from data through processing to the agent, which comes alive
 *   4 Deploy      the pipeline fills step by step, then the release lifts off
 *   5 Govern      three audit-log lines are written, then the shield confirms
 *   6 Scale       a dot goes once round the compute, cost and learning loop, lighting each node,
 *                 and growth lights at the centre
 */
export function StageArt({ stage }: { stage: number }) {
  return (
    <svg className={`sa sa-${stage}`} viewBox="0 0 240 110" aria-hidden="true">
      {art(stage)}
    </svg>
  );
}

/** A round node with a glyph; `land` marks the node that lights when its drawing lands. */
const node = (x: number, y: number, Glyph: typeof PiCube, r = 18, land = false) => (
  <g className={land ? "sa-node sa-land" : "sa-node"}>
    <circle cx={x} cy={y} r={r} />
    <Glyph x={x - 9} y={y - 9} size={18} />
  </g>
);

function art(stage: number) {
  switch (stage) {
    case 0: // Discover
      return (
        <>
          <line className="sa-line" x1={30} y1={96} x2={210} y2={96} />
          {[48, 96, 144, 192].map((x, i) => (
            <rect
              key={x}
              className={i === 2 ? "sa-box sa-pick" : "sa-box"}
              x={x - 15}
              y={62}
              width={30}
              height={24}
              rx={7}
            />
          ))}
          {/* drawn over the third candidate (its glass centred on x 144); the loop brings it from the first */}
          <g className="sa-lens">
            <PiMagnifyingGlass x={132} y={16} size={28} />
          </g>
        </>
      );
    case 1: // Strategize
      return (
        <>
          {/* the high-value, high-feasibility cell, which lights when the use case lands in it */}
          <path className="sa-cell" d="M122 10H156A8 8 0 0 1 164 18V52H122Z" />
          <rect
            className="sa-line"
            x={80}
            y={10}
            width={84}
            height={84}
            rx={8}
          />
          <line className="sa-line" x1={122} y1={10} x2={122} y2={94} />
          <line className="sa-line" x1={80} y1={52} x2={164} y2={52} />
          <circle className="sa-dot" cx={98} cy={32} r={5} />
          <circle className="sa-dot" cx={146} cy={74} r={5} />
          <circle className="sa-dot" cx={110} cy={82} r={5} />
          {/* drawn where it lands; the loop brings it from the bottom-left cell (98, 74) */}
          <circle className="sa-dot sa-move" cx={146} cy={32} r={6} />
        </>
      );
    case 2: // Architect
      return (
        <>
          <rect
            className="sa-line"
            x={24}
            y={14}
            width={192}
            height={82}
            rx={18}
          />
          <rect
            className="sa-trace"
            x={24}
            y={14}
            width={192}
            height={82}
            rx={18}
            pathLength={1}
          />
          <line className="sa-line" x1={82} y1={55} x2={102} y2={55} />
          <line className="sa-line" x1={138} y1={55} x2={158} y2={55} />
          {node(64, 55, PiDatabase)}
          {node(120, 55, PiCube)}
          {node(176, 55, PiCloud)}
        </>
      );
    case 3: // Build
      return (
        <>
          <line className="sa-line" x1={70} y1={55} x2={102} y2={55} />
          <line className="sa-line" x1={138} y1={55} x2={170} y2={55} />
          <line
            className="sa-flow"
            x1={70}
            y1={55}
            x2={102}
            y2={55}
            pathLength={1}
          />
          <line
            className="sa-flow sa-flow--2"
            x1={138}
            y1={55}
            x2={170}
            y2={55}
            pathLength={1}
          />
          {node(52, 55, PiDatabase)}
          <g className="sa-node">
            <circle cx={120} cy={55} r={18} />
            <g className="sa-spin">
              <PiGearSix x={111} y={46} size={18} />
            </g>
          </g>
          {node(188, 55, PiRobot, 18, true)}
        </>
      );
    case 4: // Deploy
      return (
        <>
          <line className="sa-line" x1={28} y1={62} x2={172} y2={62} />
          <line className="sa-fill" x1={28} y1={62} x2={172} y2={62} />
          {[28, 76, 124, 172].map((x, i) => (
            <circle
              key={x}
              className={`sa-step sa-step-${i}`}
              cx={x}
              cy={62}
              r={6}
            />
          ))}
          <g className="sa-lift">
            <PiRocketLaunch x={192} y={48} size={28} />
          </g>
        </>
      );
    case 5: // Govern
      return (
        <>
          {node(60, 55, PiShieldCheck, 22, true)}
          {[32, 55, 78].map((y, i) => (
            <g key={y} className={`sa-log sa-log-${i}`}>
              <circle cx={104} cy={y} r={3.5} />
              <line
                x1={117}
                y1={y}
                x2={i === 1 ? 181 : 203}
                y2={y}
                pathLength={1}
              />
            </g>
          ))}
        </>
      );
    case 6: // Scale
      return (
        <>
          <circle className="sa-line" cx={120} cy={55} r={38} />
          {/* the dot going round the loop: drawn under the nodes, so it passes behind each */}
          <g className="sa-orbit">
            <circle className="sa-orbit-dot" cx={120} cy={17} r={4.5} />
          </g>
          <g className="sa-hub">
            <PiTrendUp x={110} y={45} size={20} />
          </g>
          {/* --at: the third of the lap at which the dot reaches the node (clockwise from the top) */}
          {(
            [
              [120, 17, PiCpu, 3],
              [152.9, 74, PiCoins, 1],
              [87.1, 74, PiArrowsClockwise, 2],
            ] as const
          ).map(([x, y, Glyph, at]) => (
            <g
              key={at}
              className="sa-node sa-ring-node"
              style={{ "--at": at } as CSSProperties}
            >
              <circle cx={x} cy={y} r={16} />
              <Glyph x={x - 8} y={y - 8} size={16} />
            </g>
          ))}
        </>
      );
    default:
      return null;
  }
}
