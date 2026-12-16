"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Same condition as the CSS that pins the rail (app/home.css `.lc-pin`). */
const PIN_MQ =
  "(prefers-reduced-motion: no-preference) and (min-width: 901px) and (min-height: 780px)";

/**
 * The seven stages as a rail that moves sideways while the section is pinned (a CSS scroll-driven
 * animation, `.lc-rail`). This script only does what CSS cannot:
 * - sizes the pinned stretch to the rail's real overflow (`--travel`), so a scroll down moves the
 *   rail by the same distance;
 * - when a link inside an off-screen stage gets keyboard focus, scrolls the page to the point
 *   where that stage is on screen, so focus is never hidden.
 * Without scroll-driven animations, on narrow screens and with reduced motion, the rail is an
 * ordinary horizontal scroller instead (no pinning).
 */
export function LifecycleRail({ children }: { children: ReactNode }) {
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;
    // Looked up on use, not kept: the rail is server-rendered content inside this component.
    const parts = () => ({
      viewport: pin.querySelector<HTMLElement>(".lc-viewport"),
      rail: pin.querySelector<HTMLElement>(".lc-rail"),
    });
    const overflow = () => {
      const { viewport, rail } = parts();
      return viewport && rail ? Math.max(0, rail.scrollWidth - viewport.clientWidth) : 0;
    };
    const pinned = () =>
      matchMedia(PIN_MQ).matches && CSS.supports("(animation-timeline: view()) and (animation-range: entry)");

    const size = () => pin.style.setProperty("--travel", `${overflow()}px`);
    size();
    const ro = new ResizeObserver(size);
    ro.observe(pin);

    const onFocusIn = (e: FocusEvent) => {
      if (!pinned()) return;
      const card = (e.target as Element).closest<HTMLElement>(".lc-card");
      const { rail } = parts();
      const travel = overflow();
      if (!card || !rail || !travel) return;
      const box = card.getBoundingClientRect();
      if (box.left >= 0 && box.right <= window.innerWidth) return; // already in view
      // The card's place in the rail (the slide moves both boxes alike), less the rail's own start
      // padding, is how far the rail must slide to show it where the first card starts.
      const inRail = box.left - rail.getBoundingClientRect().left;
      const slide = Math.min(travel, Math.max(0, inRail - parseFloat(getComputedStyle(rail).paddingLeft)));
      // The slide runs over the pinned stretch (the section's height less one screen).
      const top = pin.getBoundingClientRect().top + window.scrollY;
      const stretch = pin.offsetHeight - window.innerHeight;
      const target = Math.round(top + (slide / travel) * stretch);
      const go = () => {
        if (Math.abs(window.scrollY - target) > 2) window.scrollTo({ top: target, behavior: "instant" });
      };
      // The browser also scrolls the focused link toward view once this event is done, judging
      // from the rail's old position. Make that scroll instant (the page asks for smooth), then
      // correct it right after, and again if any scrolling settles in the moment after.
      const root = document.documentElement;
      const behavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.setTimeout(() => {
        go();
        root.style.scrollBehavior = behavior;
      }, 0);
      window.addEventListener("scrollend", go);
      window.setTimeout(() => window.removeEventListener("scrollend", go), 1500);
    };
    pin.addEventListener("focusin", onFocusIn);

    return () => {
      ro.disconnect();
      pin.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  return (
    <div ref={pinRef} className="lc-pin">
      {children}
    </div>
  );
}
