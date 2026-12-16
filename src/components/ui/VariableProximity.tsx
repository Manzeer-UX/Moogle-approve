"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";

export interface ProximityPart {
  text: string;
  className?: string;
}

/**
 * VariableProximity, ported from React Bits (reactbits.dev, `@react-bits/VariableProximity-TS-CSS`):
 * letters near the pointer swell along the variable font's weight axis and ease back as it moves
 * on (gaussian falloff, smoothed per frame). Needs the variable build of the font (layout.tsx loads
 * Plus Jakarta Sans with `weight: "variable"`). Each line is its own unbreakable row, so a letter
 * getting heavier never re-wraps the heading. Mouse and pen only; static with reduced motion.
 *
 * The words also carry `.bt-w`, so the heading still comes into focus on load (BlurText). Screen
 * readers get the plain sentence; the split letters are hidden from them.
 */
export function VariableProximity({
  lines,
  from = 560,
  to = 820,
  radius = 150,
}: {
  /** One entry per line; a line can mix parts with different classes. */
  lines: ProximityPart[][];
  /** Resting weight. */
  from?: number;
  /** Weight right under the pointer. */
  to?: number;
  /** Reach of the effect, in px. */
  radius?: number;
}) {
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = Array.from(root.querySelectorAll<HTMLElement>(".vp-l"));
    const levels = letters.map(() => 0);
    const targets = letters.map(() => 0);
    const written = letters.map(() => "");
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    let last = 0;

    const measure = () => {
      targets.fill(0);
      if (!pointer) return;
      const box = root.getBoundingClientRect();
      const dx = Math.max(box.left - pointer.x, 0, pointer.x - box.right);
      const dy = Math.max(box.top - pointer.y, 0, pointer.y - box.bottom);
      if (dx * dx + dy * dy >= radius * radius) return;
      letters.forEach((letter, i) => {
        const r = letter.getBoundingClientRect();
        const d = Math.hypot(pointer!.x - (r.left + r.width / 2), pointer!.y - (r.top + r.height / 2));
        // gaussian falloff, rescaled so it reaches exactly 0 at the radius
        const edge = Math.exp(-2);
        targets[i] = d >= radius ? 0 : (Math.exp(-2 * (d / radius) ** 2) - edge) / (1 - edge);
      });
    };

    const tick = (now: number) => {
      frame = 0;
      const dt = last ? Math.min(now - last, 64) : 16;
      last = now;
      measure();
      const ease = 1 - Math.exp(-dt / 90);
      let settling = false;
      letters.forEach((letter, i) => {
        let next = levels[i] + (targets[i] - levels[i]) * ease;
        if (Math.abs(targets[i] - next) < 0.003) next = targets[i];
        else settling = true;
        levels[i] = next;
        const value = next === 0 ? "" : `'wght' ${(from + (to - from) * next).toFixed(0)}`;
        if (written[i] !== value) {
          written[i] = value;
          letter.style.fontVariationSettings = value;
        }
      });
      if (settling || pointer) frame = requestAnimationFrame(tick);
      else last = 0;
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer = { x: e.clientX, y: e.clientY };
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };
    // Listen on the hero, not the window: the loop only runs while the pointer is near the heading.
    const area = root.closest("section") ?? root;
    area.addEventListener("pointermove", onMove, { passive: true });
    area.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      letters.forEach((letter) => (letter.style.fontVariationSettings = ""));
    };
  }, [from, to, radius]);

  let word = 0;
  return (
    <>
      <span className="visually-hidden">{lines.flat().map((p) => p.text).join(" ")}</span>
      <span ref={rootRef} className="vp" aria-hidden="true" style={{ "--vp-from": from } as CSSProperties}>
        {lines.map((line, li) => {
          const words = line.flatMap((part) =>
            part.text
              .split(/\s+/)
              .filter(Boolean)
              .map((w) => ({ w, className: part.className })),
          );
          return (
            <Fragment key={li}>
              <span className="vp-line">
                {words.map(({ w, className }, wi) => (
                  <Fragment key={wi}>
                    <span className={className ? `bt-w ${className}` : "bt-w"} style={{ "--i": word++ } as CSSProperties}>
                      {Array.from(w).map((ch, ci) => (
                        <span key={ci} className="vp-l">
                          {ch}
                        </span>
                      ))}
                    </span>
                    {wi < words.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
              {/* a real space between lines, for the narrow layout where the lines run together */}
              {li < lines.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </span>
    </>
  );
}
