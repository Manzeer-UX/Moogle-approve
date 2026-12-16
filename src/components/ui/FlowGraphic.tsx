import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { PiArrowUpRight, PiChartLineUp, PiCheckBold, PiExclamationMark, PiShieldCheck, PiUser } from "react-icons/pi";
import type { FlowIcon, HeroFlow } from "@/lib/service-types";

/**
 * The hero flow graphic (styles: styles/flow-graphic.css): input -> three steps -> two endings.
 * The same markup the solution pages carry as HTML, built here from a page's `flow` data.
 */

/** Phosphor glyphs (the solution pages' copies of this graphic get theirs in components/inner/icons-html.ts). */
const ICONS: Record<FlowIcon, IconType> = {
  check: PiCheckBold,
  up: PiArrowUpRight,
  growth: PiChartLineUp,
  shield: PiShieldCheck,
  user: PiUser,
  alert: PiExclamationMark,
};

function Icon({ name }: { name: FlowIcon }) {
  const Glyph = ICONS[name];
  return <Glyph className="ico ri" aria-hidden="true" focusable="false" />;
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
