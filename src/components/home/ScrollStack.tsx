"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** The CSS makes the cards sticky only here (app/home.css `.ss-card`): wide and tall enough for a whole card. */
const STACK_MQ = "(min-width: 901px) and (min-height: 700px)";
/** ScrollStack's defaults: each stuck card 24px below the last, 5% smaller per card on top of it, never below 80%. */
const STEP = 24;
const ITEM_SCALE = 0.05;
const BASE_SCALE = 0.8;
/** Blur per card on top, in px (the original's blurAmount), up to MAX_BLUR. */
const BLUR = 2.5;
const MAX_BLUR = 6;

/**
 * ScrollStack, after React Bits (reactbits.dev, `@react-bits/ScrollStack-TS-CSS`): cards pin one
 * under the other as the page scrolls, and each card shrinks a little as the next slides over it,
 * so they settle into a deck; a covered card also blurs as it recedes. The pinning is plain CSS
 * (`position: sticky`); this script only scales and blurs the covered cards, from the page
 * scroll, while the stack is on screen. Narrow or short screens get an ordinary list, and
 * reduced motion keeps the pinning without the scaling or blur.
 */
export function ScrollStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(root.children).filter((c): c is HTMLElement => c instanceof HTMLElement);
    const mq = matchMedia(STACK_MQ);
    let frame = 0;
    let visible = false;

    const update = () => {
      frame = 0;
      if (!mq.matches) {
        cards.forEach((c) => {
          c.style.scale = "";
          c.style.filter = "";
        });
        return;
      }
      const rects = cards.map((c) => c.getBoundingClientRect());
      const gap = parseFloat(getComputedStyle(root).rowGap) || 0;
      // arrived[j]: how far card j has slid over card j - 1 (0 = a full card away, 1 = pinned on it)
      const arrived = rects.map((r, j) => {
        if (j === 0) return 0;
        const prev = rects[j - 1];
        const travel = prev.height + gap - STEP;
        return Math.min(1, Math.max(0, (prev.height + gap - (r.top - prev.top)) / travel));
      });
      cards.forEach((card, i) => {
        let covered = 0;
        for (let j = i + 1; j < cards.length; j++) covered += arrived[j];
        const scale = Math.max(BASE_SCALE, 1 - covered * ITEM_SCALE);
        card.style.scale = covered > 0.001 ? scale.toFixed(4) : "";
        card.style.filter = covered > 0.001 ? `blur(${Math.min(MAX_BLUR, covered * BLUR).toFixed(2)}px)` : "";
      });
    };
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    io.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    mq.addEventListener("change", schedule);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mq.removeEventListener("change", schedule);
      cards.forEach((c) => {
        c.style.scale = "";
        c.style.filter = "";
      });
    };
  }, []);

  return (
    <div ref={ref} className="ss">
      {children}
    </div>
  );
}
