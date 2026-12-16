"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
 * Magnet, from React Bits (reactbits.dev, `@react-bits/Magnet-TS-CSS`, which has no dependencies).
 * Kept close to the original: a pointer near the element pulls it a few pixels toward the cursor
 * and a spring settles it back. Trimmed to what this site uses (no tilt, scale or axis options).
 * Mouse and pen only, never touch; nothing moves when the visitor prefers reduced motion. Several
 * magnets share one set of window listeners and only the nearest one moves.
 */

type Point = { x: number; y: number };
type Settings = { padding: number; strength: number; maxOffset: number };
type Entry = { wrapper: HTMLSpanElement; settings: { current: Settings }; wake: () => void };

const STIFFNESS = 170;
const DAMPING = 16;

const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

const registry = new Set<Entry>();
const field: { pointer: Point | null; owner: Entry | null } = { pointer: null, owner: null };
let detach: (() => void) | null = null;

const reach = (rect: DOMRect, pointer: Point) => {
  const dx = pointer.x - (rect.left + rect.width / 2);
  const dy = pointer.y - (rect.top + rect.height / 2);
  const outside = Math.hypot(Math.max(0, Math.abs(dx) - rect.width / 2), Math.max(0, Math.abs(dy) - rect.height / 2));
  return { dx, dy, outside };
};

/** The magnet nearest the pointer (within its padding) owns it; the others settle back. */
const arbitrate = () => {
  let winner: Entry | null = null;
  let nearest = Infinity;
  for (const entry of registry) {
    if (!field.pointer) break;
    const { outside } = reach(entry.wrapper.getBoundingClientRect(), field.pointer);
    if (outside <= entry.settings.current.padding && outside < nearest) {
      winner = entry;
      nearest = outside;
    }
  }
  const previous = field.owner;
  field.owner = winner;
  if (previous && previous !== winner) previous.wake();
  if (winner) winner.wake();
};

const attach = () => {
  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    field.pointer = { x: event.clientX, y: event.clientY };
    arbitrate();
  };
  const onLeave = () => {
    field.pointer = null;
    arbitrate();
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("scroll", arbitrate, { passive: true, capture: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  window.addEventListener("blur", onLeave);
  return () => {
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("scroll", arbitrate, { capture: true });
    document.documentElement.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("blur", onLeave);
  };
};

export function Magnet({
  children,
  padding = 70,
  strength = 4,
  maxOffset = 10,
  className,
}: {
  children: ReactNode;
  /** How far outside the element (px) the pull starts. */
  padding?: number;
  /** Higher is weaker: the offset is the pointer's distance from the centre divided by this. */
  strength?: number;
  /** Largest offset in px. */
  maxOffset?: number;
  className?: string;
}) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const settings = useRef<Settings>({ padding, strength, maxOffset });

  useEffect(() => {
    settings.current = { padding, strength: Math.max(0.1, strength), maxOffset };
  }, [padding, strength, maxOffset]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const current = { x: 0, y: 0 };
    const velocity = { x: 0, y: 0 };
    let raf = 0;
    let last = 0;

    const target = () => {
      const s = settings.current;
      if (!field.pointer || field.owner !== entry) return { x: 0, y: 0 };
      const { dx, dy, outside } = reach(wrapper.getBoundingClientRect(), field.pointer);
      const pull = 1 - smoothstep(s.padding * 0.5, s.padding, outside);
      let x = (dx / s.strength) * pull;
      let y = (dy / s.strength) * pull;
      const length = Math.hypot(x, y);
      if (length > s.maxOffset) {
        x *= s.maxOffset / length;
        y *= s.maxOffset / length;
      }
      return { x, y };
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;
      const goal = target();
      // Spring integration in small sub-steps keeps it stable at low frame rates.
      const steps = Math.ceil(dt / (1 / 120));
      let resting = true;
      for (let i = 0; i < steps; i++) {
        const h = dt / steps;
        for (const k of ["x", "y"] as const) {
          const force = STIFFNESS * (goal[k] - current[k]) - DAMPING * velocity[k];
          velocity[k] += force * h;
          current[k] += velocity[k] * h;
          if (Math.abs(goal[k] - current[k]) > 0.05 || Math.abs(velocity[k]) > 0.05) resting = false;
        }
      }
      if (resting) {
        current.x = goal.x;
        current.y = goal.y;
        velocity.x = velocity.y = 0;
      }
      inner.style.translate = current.x || current.y ? `${current.x.toFixed(2)}px ${current.y.toFixed(2)}px` : "";
      if (resting) last = 0;
      else raf = requestAnimationFrame(frame);
    };

    function wake() {
      if (!raf) raf = requestAnimationFrame(frame);
    }

    const entry: Entry = { wrapper, settings, wake };
    registry.add(entry);
    if (!detach) detach = attach();

    return () => {
      cancelAnimationFrame(raf);
      inner.style.translate = "";
      registry.delete(entry);
      if (field.owner === entry) field.owner = null;
      if (!registry.size && detach) {
        detach();
        detach = null;
      }
    };
  }, []);

  return (
    <span ref={wrapperRef} className={className ? `magnet ${className}` : "magnet"}>
      <span ref={innerRef} className="magnet-in">
        {children}
      </span>
    </span>
  );
}
