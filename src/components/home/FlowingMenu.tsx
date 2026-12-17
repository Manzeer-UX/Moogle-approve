import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

export interface FlowingItem {
  href: string;
  text: string;
  icon: ReactNode;
}

/**
 * The hero's challenge entry points: each is a raised card (side by side in the wide hero, stacked
 * below it) that lifts when pointed at or focused (app/home.css). It started from React Bits'
 * FlowingMenu (reactbits.dev, `@react-bits/FlowingMenu-TS-CSS`); its sliding hover band was taken
 * out, so the cards are plain links with no client script.
 */
export function FlowingMenu({ items, labelledBy }: { items: FlowingItem[]; labelledBy?: string }) {
  return (
    <ul className="fm" aria-labelledby={labelledBy}>
      {items.map((item, i) => (
        <li key={item.href} className="fm-item" data-rv style={{ "--i": i + 2 } as CSSProperties}>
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
          </div>
        </li>
      ))}
    </ul>
  );
}
