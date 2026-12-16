"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * LogoLoop, after React Bits (reactbits.dev, `@react-bits/LogoLoop-TS-CSS`), trimmed to what this
 * strip needs: an endless row of client logos that eases to a stop while the pointer is over it
 * (the original's smoothed velocity, time constant 0.25 s), fades out at both edges (CSS mask),
 * and only animates while it is on screen and the tab is visible. With reduced motion, or before
 * this script runs, it is a static row; reduced motion also wraps it and drops the copy.
 */
export function LogoLoop({
  label,
  items,
  copy,
  speed = 34,
  hoverSpeed = 0,
}: {
  label: string;
  /** The logos, read by assistive technology. */
  items: ReactNode;
  /** The same logos again, hidden from assistive technology, so the loop has no gap. */
  copy: ReactNode;
  /** Pixels per second. */
  speed?: number;
  hoverSpeed?: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const first = track?.firstElementChild;
    if (!root || !track || !(first instanceof HTMLElement)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let period = first.getBoundingClientRect().width;
    let offset = 0;
    let velocity = 0;
    let target = speed;
    let visible = false;
    let raf = 0;
    let last = 0;

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 1 / 20) : 1 / 60;
      last = now;
      velocity += (target - velocity) * (1 - Math.exp(-dt / 0.25));
      if (Math.abs(target - velocity) < 0.01) velocity = target;
      if (period > 0) offset = (offset + velocity * dt) % period;
      track.style.translate = `${(-offset).toFixed(2)}px 0`;
      if (visible && !document.hidden && (velocity !== 0 || target !== 0)) raf = requestAnimationFrame(frame);
      else last = 0;
    };
    const wake = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    io.observe(root);
    const ro = new ResizeObserver(() => {
      period = first.getBoundingClientRect().width;
    });
    ro.observe(first);
    const slow = () => {
      target = hoverSpeed;
      wake();
    };
    const resume = () => {
      target = speed;
      wake();
    };
    root.addEventListener("pointerenter", slow);
    root.addEventListener("pointerleave", resume);
    document.addEventListener("visibilitychange", wake);
    root.dataset.running = "";

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      root.removeEventListener("pointerenter", slow);
      root.removeEventListener("pointerleave", resume);
      document.removeEventListener("visibilitychange", wake);
      track.style.translate = "";
      delete root.dataset.running;
    };
  }, [speed, hoverSpeed]);

  return (
    <div ref={rootRef} className="ll" role="group" aria-label={label}>
      <div ref={trackRef} className="ll-track">
        <div className="ll-list">{items}</div>
        <div className="ll-list" aria-hidden="true">
          {copy}
        </div>
      </div>
    </div>
  );
}
