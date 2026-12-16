"use client";

import { useEffect, useRef, type ReactNode } from "react";

const COPIES = 4;

/**
 * ScrollVelocity, ported from React Bits (reactbits.dev, `@react-bits/ScrollVelocity-TS-CSS`)
 * without its motion library: rows of large text drift sideways, alternating direction; scrolling
 * the page speeds them up (up to 5x at 1000 px/s, eased like the original's spring) and scrolling
 * up turns them around. Runs only while on screen and while the tab is visible; static with
 * reduced motion. Decorative: give the same content to assistive technology separately.
 */
export function ScrollVelocity({ rows, velocity = 26 }: { rows: ReactNode[]; velocity?: number }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tracks = Array.from(root.querySelectorAll<HTMLElement>(".sv-track"));
    const offsets = tracks.map(() => 0);
    let widths = tracks.map((t) => (t.firstElementChild as HTMLElement | null)?.getBoundingClientRect().width ?? 0);
    let visible = false;
    let frame = 0;
    let last = 0;
    let lastY = window.scrollY;
    let speed = 0; // smoothed scroll speed, px/s (signed)
    let direction = 1;

    const tick = (now: number) => {
      frame = 0;
      const dt = last ? Math.min((now - last) / 1000, 1 / 20) : 1 / 60;
      last = now;
      const y = window.scrollY;
      const raw = (y - lastY) / dt;
      lastY = y;
      speed += (raw - speed) * (1 - Math.exp(-dt / 0.12));
      const factor = Math.min(5, Math.abs(speed) / 200);
      if (speed < -5) direction = -1;
      else if (speed > 5) direction = 1;
      tracks.forEach((track, i) => {
        const w = widths[i];
        if (!w) return;
        const sign = i % 2 === 0 ? -1 : 1;
        offsets[i] += sign * direction * velocity * (1 + factor) * dt;
        // wrap within one copy's width so the row never runs out
        offsets[i] = ((((offsets[i] % w) + w) % w) - w) % w;
        track.style.translate = `${offsets[i].toFixed(2)}px 0`;
      });
      if (visible && !document.hidden) frame = requestAnimationFrame(tick);
      else last = 0;
    };
    const wake = () => {
      if (!frame && visible && !document.hidden) {
        lastY = window.scrollY;
        frame = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    io.observe(root);
    const ro = new ResizeObserver(() => {
      widths = tracks.map((t) => (t.firstElementChild as HTMLElement | null)?.getBoundingClientRect().width ?? 0);
    });
    tracks.forEach((t) => t.firstElementChild && ro.observe(t.firstElementChild));
    document.addEventListener("visibilitychange", wake);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", wake);
      tracks.forEach((t) => (t.style.translate = ""));
    };
  }, [velocity]);

  return (
    <div ref={rootRef} className="sv" aria-hidden="true">
      {rows.map((row, i) => (
        <div className="sv-row" key={i}>
          <div className="sv-track">
            {Array.from({ length: COPIES }, (_, k) => (
              <div className="sv-copy" key={k}>
                {row}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
