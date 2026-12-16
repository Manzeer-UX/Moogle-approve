"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** The CSS makes the cards sticky only here (app/home.css `.ss-card`): wide and tall enough for a whole card. */
const STACK_MQ = "(min-width: 901px) and (min-height: 700px)";
/** ScrollStack's defaults: a covered card is 5% smaller per card on top of it, never below 80%. */
const ITEM_SCALE = 0.05;
const BASE_SCALE = 0.8;
/** A covered card's blur, in px, as the next card finishes sliding over it (it has faded out by then). */
const MAX_BLUR = 10;
/** Room around a covered card's cut-off for its blur to spread into, in px. */
const SPILL = 40;

/**
 * ScrollStack, after React Bits (reactbits.dev, `@react-bits/ScrollStack-TS-CSS`): the cards pin at
 * one height as the page scrolls, and each new card slides up over the last, which shrinks, blurs
 * and fades away beneath it, so only the card on top is seen. A covered card is also cut off at the
 * top edge of the card coming over it, so a taller card never shows below a shorter one or through
 * the gap between two cards. The pinning is plain CSS (`position: sticky`); this script only shapes
 * the covered cards, from the page scroll, while the stack is on screen. Narrow or short screens get
 * an ordinary list. With reduced motion covered cards still fade and are cut off, without shrinking
 * or blurring. A covered card that holds keyboard focus comes back to the front (app/home.css).
 */
export function ScrollStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(root.children).filter((c): c is HTMLElement => c instanceof HTMLElement);
    const mq = matchMedia(STACK_MQ);
    let frame = 0;
    let visible = false;

    const reset = (card: HTMLElement) => {
      card.style.scale = "";
      card.style.filter = "";
      card.style.opacity = "";
      card.style.clipPath = "";
      card.style.pointerEvents = "";
    };

    const update = () => {
      frame = 0;
      if (!mq.matches) {
        cards.forEach(reset);
        return;
      }
      const gap = parseFloat(getComputedStyle(root).rowGap) || 0;
      const heights = cards.map((c) => c.offsetHeight);
      const pins = cards.map((c) => parseFloat(getComputedStyle(c).top) || 0);
      // Where each card is by the scroll alone: in the flow below the one before it, or pinned.
      // (At the end of the stack the cards are pushed up together; that must not uncover them.)
      let flow = root.getBoundingClientRect().top;
      const tops = heights.map((h, j) => {
        const top = Math.max(pins[j], flow);
        flow += h + gap;
        return top;
      });
      // arrived[j]: how far card j has slid over card j - 1 (0 = just below it, 1 = pinned on it)
      const arrived = tops.map((top, j) => {
        if (j === 0) return 0;
        const span = heights[j - 1] + gap;
        const travel = span - (pins[j] - pins[j - 1]);
        return Math.min(1, Math.max(0, (span - (top - tops[j - 1])) / travel));
      });
      const rects = cards.map((c) => c.getBoundingClientRect());
      cards.forEach((card, i) => {
        let covered = 0;
        for (let j = i + 1; j < cards.length; j++) covered += arrived[j];
        if (covered <= 0.001) {
          reset(card);
          return;
        }
        // eased in: the card stays sharp while the next one starts coming over it, then fades
        // faster, and is gone (and fully blurred) once the next card is pinned on it
        const gone = Math.min(1, covered) ** 2;
        const scale = still ? 1 : Math.max(BASE_SCALE, 1 - covered * ITEM_SCALE);
        // Cut the card off where the next card's top edge crosses it (in its own, unscaled pixels;
        // it scales from its top edge).
        const below = heights[i] - (rects[i + 1].top - rects[i].top) / scale;
        const cut = Math.min(heights[i], Math.max(0, below));
        card.style.scale = still ? "" : scale.toFixed(4);
        card.style.filter = still || gone >= 1 ? "" : `blur(${(gone * MAX_BLUR).toFixed(2)}px)`;
        card.style.opacity = (1 - gone).toFixed(3);
        card.style.clipPath = `inset(-${SPILL}px -${SPILL}px ${cut.toFixed(1)}px -${SPILL}px)`;
        // a card that has faded out completely cannot be pointed at either
        card.style.pointerEvents = gone >= 1 ? "none" : "";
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
      cards.forEach(reset);
    };
  }, []);

  return (
    <div ref={ref} className="ss">
      {children}
    </div>
  );
}
