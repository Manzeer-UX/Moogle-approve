"use client";

import { Fragment, useRef, type CSSProperties, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

export interface FlowingItem {
  href: string;
  text: string;
  /** What the band repeats while the row is pointed at or focused (the destination's name). */
  marquee: string;
  icon: ReactNode;
}

const REPEAT = 6;

/**
 * FlowingMenu, after React Bits (reactbits.dev, `@react-bits/FlowingMenu-TS-CSS`; its Hugeicons
 * are swapped for react-icons): each entry is a raised card (side by side in the wide hero,
 * stacked below it). Pointing at a card lifts it and slides a band in from the edge the pointer
 * came through, with the destination's name flowing across it; leaving slides it out through the
 * nearest edge. Keyboard focus does the same. The list item stays put and takes the pointer while
 * the card inside it lifts, so the card never moves out from under the pointer. The entries are
 * plain links, so touch, keyboard and screen readers work without the effect. With reduced motion
 * the band appears in place and its text stands still (app/home.css).
 */
export function FlowingMenu({ items, labelledBy }: { items: FlowingItem[]; labelledBy?: string }) {
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  const edge = (row: HTMLElement, y: number) => {
    const r = row.getBoundingClientRect();
    return y - r.top < r.bottom - y ? "top" : "bottom";
  };
  const open = (row: HTMLLIElement | null, from: "top" | "bottom") => {
    if (!row) return;
    row.dataset.from = from;
    // Place the band on its entry edge first, then let it slide in on the next frame.
    row.dataset.state = "enter";
    requestAnimationFrame(() => {
      if (row.dataset.state === "enter") row.dataset.state = "open";
    });
  };
  const close = (row: HTMLLIElement | null, to: "top" | "bottom") => {
    if (!row) return;
    row.dataset.from = to;
    row.dataset.state = "closed";
  };

  return (
    <ul className="fm" aria-labelledby={labelledBy}>
      {items.map((item, i) => (
        <li
          key={item.href}
          ref={(el) => {
            rows.current[i] = el;
          }}
          className="fm-item"
          data-state="closed"
          data-from="bottom"
          onPointerEnter={(e: PointerEvent<HTMLLIElement>) => {
            if (e.pointerType !== "touch") open(e.currentTarget, edge(e.currentTarget, e.clientY));
          }}
          onPointerLeave={(e: PointerEvent<HTMLLIElement>) => close(e.currentTarget, edge(e.currentTarget, e.clientY))}
          onFocus={(e: FocusEvent<HTMLLIElement>) => {
            if (e.target.matches(":focus-visible")) open(e.currentTarget, "bottom");
          }}
          onBlur={(e: FocusEvent<HTMLLIElement>) => close(e.currentTarget, "bottom")}
          data-rv
          style={{ "--i": i + 2 } as CSSProperties}
        >
          <div className="fm-card">
            <a className="fm-link" href={item.href}>
              <span className="fm-n" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="fm-i" aria-hidden="true">
                {item.icon}
              </span>
              <span className="fm-t">{item.text}</span>
              <span className="fm-a" aria-hidden="true">
                <Icon name="arrowRight" />
              </span>
            </a>
            <div className="fm-band" aria-hidden="true">
              <div className="fm-track">
                {Array.from({ length: REPEAT * 2 }, (_, k) => (
                  <Fragment key={k}>
                    <span className="fm-m">{item.marquee}</span>
                    <span className="fm-sep">{item.icon}</span>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
