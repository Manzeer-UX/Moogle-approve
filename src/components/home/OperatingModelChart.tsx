"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { IconType } from "react-icons";
import {
  PiChatCircleText,
  PiFileText,
  PiFlowArrow,
  PiLightbulb,
  PiMagnifyingGlass,
  PiRobot,
  PiShieldCheck,
  PiStack,
  PiTrendUp,
} from "react-icons/pi";
import { Icon } from "@/components/ui/Icon";
import { useArmedReveal } from "@/components/ui/useArmedReveal";

/** How long each stage shows while the chart plays on its own: stage 01, the simplest, is shorter. */
const DWELL_MS = [1200, 2600, 2600];
/** One beat for every loop in the drawing (app/home.css --beat), so all its motion stays in step. */
const BEAT_MS = 2200;
const R = 30;
const CX = 320;
const CY = 220;

/**
 * The use cases around the shared platform (on an ellipse), and the stage each first appears in:
 * three pilots at first, five once there is a shared platform, eight across the enterprise.
 */
const NODES: { x: number; y: number; from: number; icon: IconType }[] = [
  { x: 106, y: 169, from: 0, icon: PiRobot },
  { x: 224, y: 84, from: 1, icon: PiFileText },
  { x: 416, y: 84, from: 2, icon: PiLightbulb },
  { x: 534, y: 169, from: 0, icon: PiChatCircleText },
  { x: 534, y: 271, from: 2, icon: PiMagnifyingGlass },
  { x: 416, y: 356, from: 0, icon: PiTrendUp },
  { x: 224, y: 356, from: 1, icon: PiShieldCheck },
  { x: 106, y: 271, from: 2, icon: PiFlowArrow },
];

const stageLabel = (i: number) => `Stage ${String(i + 1).padStart(2, "0")}`;

/**
 * "From one use case to an operating model" as an animated illustration. Stage 01: a few AI use
 * cases, each fenced off on its own. Stage 02: the silos give way to a shared
 * platform that the use cases (and new ones) plug into. Stage 03: use cases across the enterprise,
 * all connected, with work flowing to and from the
 * platform. Below, the five foundations show where each one stands at the selected stage.
 * The places still to fill are drawn faintly from the start.
 *
 * Every loop in the drawing runs on one beat: work leaves every connected use case together and
 * reaches the platform together, the platform answers on arrival, and across the enterprise the
 * replies go back out on the half beat.
 *
 * The stages are tabs in a row above the drawing. The chart plays through them on its own, without
 * stopping, while it is on screen. Choosing a stage (click, or arrow keys) stops the play on that
 * stage and shows it as the active card, so its part of the drawing stays in view; a click
 * anywhere outside the stages, Escape, or scrolling the chart out of view lets the play carry on.
 * It also holds while a keyboard user is on the tabs. Off screen
 * before its turn it waits at stage 01; without JavaScript, or with reduced motion, it shows
 * stage 03 and changes only when a stage is chosen.
 */
export function OperatingModelChart({
  stages,
  rows,
}: {
  stages: { title: string; text: string }[];
  rows: { label: string; cells: string[] }[];
}) {
  const [ref, phase] = useArmedReveal<HTMLDivElement>(0.05);
  const last = stages.length - 1;
  const [tick, setTick] = useState(-1);
  // a chosen stage stays until a click outside the stages, Escape, or the chart leaving the screen
  const [pinned, setPinned] = useState(false);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const tablist = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotion(!reduce.matches);
    sync();
    reduce.addEventListener("change", sync);
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (!entry.isIntersecting) setPinned(false);
      },
      { threshold: 0.05 },
    );
    if (el) io.observe(el);
    return () => {
      reduce.removeEventListener("change", sync);
      io.disconnect();
    };
  }, [ref]);

  // While a stage is held, a press anywhere outside the stage cards (or Escape) lets the play go on.
  useEffect(() => {
    if (!pinned) return;
    const onDown = (e: globalThis.PointerEvent) => {
      if (!tablist.current?.contains(e.target as Node)) setPinned(false);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setPinned(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pinned]);

  // Before it plays: stage 01 while waiting off screen (or just revealed), otherwise the last stage.
  const idle = phase === "armed" || phase === "play" ? 0 : last;
  const playing = motion && !pinned && !hold && visible && phase !== "armed";

  const stage = tick < 0 ? idle : tick;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => setTick((stage + 1) % stages.length),
      DWELL_MS[stage] ?? DWELL_MS[DWELL_MS.length - 1],
    );
    return () => clearTimeout(timer);
  }, [playing, stage, stages.length]);
  const pick = (i: number, focus = false) => {
    const n = (i + stages.length) % stages.length;
    setTick(n);
    setPinned(true);
    if (focus) tabs.current[n]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: stage + 1,
      ArrowRight: stage + 1,
      ArrowUp: stage - 1,
      ArrowLeft: stage - 1,
      Home: 0,
      End: last,
    };
    if (e.key in keys) {
      e.preventDefault();
      pick(keys[e.key], true);
    }
  };

  const shown = (from: number) => stage >= from;

  return (
    <div
      ref={ref}
      className="omg"
      data-stage={stage}
      data-playing={playing || undefined}
      data-pinned={pinned || undefined}
    >
      <div className="omg-head">
        <div className="omx-ax" aria-hidden="true">
          Business value <Icon name="arrowUp" className="ax-i" />
        </div>
        <div
          ref={tablist}
          className="omg-tabs"
          role="tablist"
          aria-label="Stages"
          onKeyDown={onKeyDown}
          onFocus={(e) => setHold(e.target.matches(":focus-visible"))}
          onBlur={() => setHold(false)}
        >
          {stages.map((s, i) => (
            <button
              key={s.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`omg-tab-${i}`}
              className="omg-tab"
              aria-selected={i === stage}
              tabIndex={i === stage ? 0 : -1}
              onClick={() => pick(i)}
            >
              <span className="omg-tab-n">{stageLabel(i)}</span>
              <b>{s.title}</b>
              <span className="omg-tab-t">{s.text}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="omg-main" role="tabpanel" aria-labelledby={`omg-tab-${stage}`}>
        <svg className="omg-art" viewBox="0 0 640 440" aria-hidden="true" style={{ "--beat": `${BEAT_MS}ms` } as CSSProperties}>
          {/* the whole map from the start, faint: every place a use case will take and the
              platform, their dotted outlines turning until what belongs there arrives */}
          <g className="omg-ghost">
            <rect className={shown(1) ? "filled" : undefined} x={CX - 66} y={CY - 36} width={132} height={72} rx={18} />
            {NODES.map((n, i) => (
              <circle key={`ghost-${i}`} className={shown(n.from) ? "filled" : undefined} cx={n.x} cy={n.y} r={R} />
            ))}
          </g>

          {/* spokes from each connected use case to the platform, with work flowing along them */}
          {NODES.map((n, i) => {
            const on = shown(Math.max(1, n.from));
            const d = `M${n.x} ${n.y} L${CX} ${CY}`;
            return (
              <g key={`spoke-${i}`} className={on ? "omg-spoke on" : "omg-spoke"}>
                <path className="omg-wire" d={d} pathLength={1} />
                <path className="omg-packet" d={d} pathLength={1} />
                <path className="omg-packet omg-packet--back" d={`M${CX} ${CY} L${n.x} ${n.y}`} pathLength={1} />
              </g>
            );
          })}

          {/* stage 01: each pilot fenced off on its own, with a link toward the platform that stops short */}
          {NODES.filter((n) => n.from === 0).map((n, i) => {
            const len = Math.hypot(CX - n.x, CY - n.y);
            const ux = (CX - n.x) / len;
            const uy = (CY - n.y) / len;
            return (
              <g key={`silo-${i}`} className={stage === 0 ? "omg-silo on" : "omg-silo"}>
                <circle className="omg-fence" cx={n.x} cy={n.y} r={R + 14} />
                <line className="omg-stub" x1={n.x + ux * (R + 22)} y1={n.y + uy * (R + 22)} x2={n.x + ux * (R + 62)} y2={n.y + uy * (R + 62)} />
                <circle className="omg-stub-end" cx={n.x + ux * (R + 68)} cy={n.y + uy * (R + 68)} r={3.5} />
              </g>
            );
          })}

          {/* the shared platform */}
          <g className={shown(1) ? "omg-core on" : "omg-core"}>
            <rect x={CX - 66} y={CY - 36} width={132} height={72} rx={18} />
            <PiStack className="omg-core-i" x={CX - 16} y={CY - 16} size={32} />
          </g>

          {/* the use cases */}
          {NODES.map((n, i) => {
            const on = shown(n.from);
            const Glyph = n.icon;
            return (
              <g key={`node-${i}`} className={on ? "omg-node on" : "omg-node"}>
                <circle cx={n.x} cy={n.y} r={R} />
                <Glyph x={n.x - 12} y={n.y - 12} size={24} />
              </g>
            );
          })}
        </svg>

        <div className="omg-found">
          <div className="omx-ax" aria-hidden="true">
            Foundations that compound <Icon name="arrowDown" className="ax-i" />
          </div>
          <ul>
            {rows.map((row) => (
              <li key={row.label}>
                <span className="omg-f-label">{row.label}</span>
                <span className="omg-f-stack">
                  {row.cells.map((cell, c) => (
                    <span key={cell} className={c === stage ? "on" : undefined} aria-hidden={c !== stage || undefined}>
                      {cell}
                    </span>
                  ))}
                </span>
                <span className="omg-pips" aria-hidden="true">
                  {row.cells.map((cell, c) => (
                    <i key={cell} data-on={c <= stage || undefined} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
