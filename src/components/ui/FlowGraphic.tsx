import type { CSSProperties, ReactNode } from "react";
import type { FlowIcon, HeroFlow } from "@/lib/service-types";

/**
 * The hero flow graphic (styles: styles/flow-graphic.css): input -> three steps -> two endings.
 * The same markup the solution pages carry as HTML, built here from a page's `flow` data.
 */

const ICONS: Record<FlowIcon, ReactNode> = {
  check: <path d="M5 12l5 5L20 7" />,
  up: (
    <>
      <path d="M5 19L19 5" />
      <path d="M9 5h10v10" />
    </>
  ),
  growth: (
    <>
      <path d="M4 20h16" />
      <path d="M5 16l4-4 4 3 6-7" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </>
  ),
  alert: (
    <>
      <path d="M12 7v6" />
      <path d="M12 17h.01" />
    </>
  ),
};

function Icon({ name }: { name: FlowIcon }) {
  return (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

/** Custom properties the stylesheet times the animation with. */
const v = (vars: Record<string, number>) => vars as CSSProperties;

export function FlowGraphic({ flow }: { flow: HeroFlow }) {
  const { input, steps, ends } = flow;
  return (
    <div className="wfa" role="img" aria-label={flow.label}>
      <div className="wfa-top">
        <b>{flow.title}</b>
        <span className="wfa-live">Live</span>
      </div>
      <div className={`wfa-in${input.raw ? " raw" : ""}`} style={v({ "--i": 0 })}>
        <span className="wfa-tag">{input.tag}</span>
        <div className="wfa-chips">
          {input.chips.map((c, n) => (
            <span key={c} style={v({ "--n": n })}>
              {c}
            </span>
          ))}
        </div>
        {input.note && <span className="wfa-st">{input.note}</span>}
      </div>
      <span className="wfa-link">
        <i style={v({ "--d": 0.5 })} />
      </span>
      <div className="wfa-run">
        <div className="wfa-rh">
          <b>{steps.title}</b>
          {steps.note && <span>{steps.note}</span>}
        </div>
        {steps.rows.map((r, k) => (
          <div className="wfa-row" style={v({ "--i": k + 1 })} key={r.tag}>
            <span className={`wfa-m t${(k % 3) + 1}`}>{r.tag}</span>
            <span className="wfa-t">{r.text}</span>
            {r.value && <em>{r.value}</em>}
            <span className="wfa-ok">
              <Icon name="check" />
            </span>
          </div>
        ))}
      </div>
      <div className="wfa-fork">
        {ends.map((e, k) => (
          <span className={`wfa-link${e.tone === "wn" ? " wn" : ""}`} key={e.title}>
            <i style={v({ "--d": steps.rows.length + 0.5 + k })} />
          </span>
        ))}
      </div>
      <div className="wfa-ends">
        {ends.map((e, k) => (
          <div className={`wfa-end ${e.tone}`} style={v({ "--i": steps.rows.length + 1 + k })} key={e.title}>
            <span className="wfa-ic">
              <Icon name={e.icon} />
            </span>
            <div>
              <b>{e.title}</b>
              <small>{e.text}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
