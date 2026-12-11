"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide scroll reveal, as on the original page: blocks that start below the fold fade
 * and rise into place (60 ms stagger between siblings). Blocks already on screen, the hero,
 * and sections with their own choreography are left alone, so nothing is hidden by default.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  /*
   * A link to a section of another page (the menu's /ai-security-governance#prism, or any shared
   * /page#section address) used to land in the wrong place: sections below the first screen are
   * rendered when they come near (content-visibility), so they change height while the browser
   * is still gliding to the target. After load, jump to the target again until it stops moving.
   * Stops as soon as the visitor scrolls, taps or types. With reduced motion the browser's own
   * jump is already exact, and this only confirms it.
   */
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    let stopped = false;
    let timer = 0;
    let tries = 0;
    let steady = 0;
    let last = NaN;
    const stop = () => {
      stopped = true;
      clearTimeout(timer);
    };
    const inputs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    inputs.forEach((name) => addEventListener(name, stop, { once: true, passive: true }));
    const align = () => {
      if (stopped || tries++ > 30) return;
      target.scrollIntoView({ block: "start", behavior: "instant" });
      const top = Math.round(target.getBoundingClientRect().top);
      steady = top === last ? steady + 1 : 0;
      last = top;
      if (steady < 3) timer = window.setTimeout(align, 120);
    };
    timer = window.setTimeout(align, 60);
    return () => {
      stop();
      inputs.forEach((name) => removeEventListener(name, stop));
    };
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const fold = window.innerHeight * 0.92;
    // Measure each section once: a section that starts below the fold reveals all its blocks
    // without measuring them, so sections skipped by `content-visibility: auto` stay unrendered.
    const sectionTop = new Map<Element, number>();
    const below = (el: HTMLElement) => {
      const section = el.closest("section");
      if (section && !sectionTop.has(section)) sectionTop.set(section, section.getBoundingClientRect().top);
      const top = section ? sectionTop.get(section)! : 0;
      if (top > fold) return true;
      return el.getBoundingClientRect().top > fold && el.offsetHeight < 1400;
    };
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("main section .in > *, main section .in > div > *"),
    ).filter(
      (el) =>
        !el.closest(".hero, .sx-hero, .omx-g, .lc") &&
        !el.parentElement?.closest(".capx, .ind-band") && // these animate their own children
        below(el),
    );

    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("sx-in");
          io.unobserve(el);
          // once revealed, hand the element back to its own styles and transitions
          const delay = parseFloat(el.style.transitionDelay) || 0;
          timers.push(
            window.setTimeout(() => {
              el.classList.remove("sx-rv", "sx-in");
              el.style.transitionDelay = "";
            }, 760 + delay),
          );
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of els) {
      const index = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
      el.style.transitionDelay = `${Math.min(index, 5) * 60}ms`;
      el.classList.add("sx-rv");
      io.observe(el);
    }

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [pathname]);

  return null;
}
