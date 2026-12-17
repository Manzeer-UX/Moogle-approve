"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";

export interface CapIndexItem {
  id: string;
  title: string;
  icon: IconName;
  count: number;
}

/** The reading line, as a share of the screen height: the group whose top has passed it is the one marked. */
const LINE = 0.4;

/**
 * The sticky index beside the capability groups (a scrollspy): it marks the group being read, with
 * one highlight that slides from entry to entry, and its links jump to each group. The group being
 * read is the last one whose top has passed a line 40% down the screen, so exactly one group is
 * marked at every scroll position, including in the gaps between groups. That group is also marked
 * on the page (`data-current`), so the styles can fade the others and the two sides always agree.
 * The state is given as aria-current too. Without JavaScript the first entry is marked, no group is
 * faded, and the links still work.
 */
export function CapIndex({ items, label }: { items: CapIndexItem[]; label: string }) {
  const [at, setAt] = useState(0);

  useEffect(() => {
    const targets = items.map((it) => document.getElementById(it.id)).filter((el): el is HTMLElement => !!el);
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * LINE;
      let current = 0;
      targets.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) current = i;
      });
      setAt(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  // mark the group being read on the page, for the styles
  useEffect(() => {
    items.forEach((it, i) => document.getElementById(it.id)?.toggleAttribute("data-current", i === at));
  }, [items, at]);

  return (
    <nav className="cx-ix" aria-label={label} style={{ "--at": at, "--n": items.length } as CSSProperties}>
      <span className="cx-ix-hl" aria-hidden="true" />
      <ol>
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} aria-current={i === at ? "true" : undefined}>
              <span className="cx-ix-i" aria-hidden="true">
                <Icon name={it.icon} />
              </span>
              <span className="cx-ix-t">{it.title}</span>
              <span className="cx-ix-c">
                {it.count} {it.count === 1 ? "solution" : "solutions"}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
