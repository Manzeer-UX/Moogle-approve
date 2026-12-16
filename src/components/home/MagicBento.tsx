"use client";

import { useEffect, useRef, type ReactNode } from "react";

const TILT = 5; // degrees at the tile's edge
const PULL = 0.04; // share of the pointer's distance from the centre the tile leans toward it

/**
 * MagicBento, after React Bits (reactbits.dev, `@react-bits/MagicBento-TS-CSS`): the bento grid
 * (four columns; the third and fourth tiles span two by two) with the original's tilt and
 * magnetism on hover. Its glow, spotlight, particle and ripple effects are left out: this site
 * keeps surfaces flat. Mouse and pen only; nothing moves with reduced motion.
 */
export function MagicBento({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tiles = Array.from(grid.children).filter((c): c is HTMLElement => c instanceof HTMLElement);
    const cleanups = tiles.map((tile) => {
      const move = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        const r = tile.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        const rx = (-y / (r.height / 2)) * TILT;
        const ry = (x / (r.width / 2)) * TILT;
        tile.style.transform = `perspective(1000px) translate(${(x * PULL).toFixed(2)}px, ${(y * PULL).toFixed(2)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      };
      const leave = () => {
        tile.style.transform = "";
      };
      tile.addEventListener("pointermove", move);
      tile.addEventListener("pointerleave", leave);
      return () => {
        tile.removeEventListener("pointermove", move);
        tile.removeEventListener("pointerleave", leave);
        tile.style.transform = "";
      };
    });
    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <div ref={ref} className="bento">
      {children}
    </div>
  );
}
