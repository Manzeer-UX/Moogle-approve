"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Item } from "@/lib/service-types";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Categories of service cards behind tabs (the "tabs" block): a horizontal tab bar (a scrolling
 * row on narrow screens) above the active category's cards. All panels are rendered, the
 * inactive ones `hidden`, so every service is in the page for search engines.
 * Keyboard: arrow keys move between tabs, Home/End jump to the first/last.
 */
export function TabbedCards({ tabs }: { tabs: { label: string; items: Item[] }[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (i: number) => {
    const next = (i + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => go(active + 1),
      ArrowRight: () => go(active + 1),
      ArrowUp: () => go(active - 1),
      ArrowLeft: () => go(active - 1),
      Home: () => go(0),
      End: () => go(tabs.length - 1),
    };
    const run = keys[e.key];
    if (run) {
      e.preventDefault();
      run();
    }
  };

  return (
    <div className="svc-tc">
      <div className="svc-tc-list" role="tablist" aria-label="Service categories">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKey}
          >
            <span className="svc-tc-n">{num(i)}</span>
            <span className="svc-tc-label">{t.label}</span>
            <span className="svc-tc-count">
              {t.items.length} {t.items.length === 1 ? "service" : "services"}
            </span>
          </button>
        ))}
      </div>

      {tabs.map((t, i) => (
        <div
          key={t.label}
          className="svc-tc-panel"
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-tab-${i}`}
          hidden={i !== active}
        >
          {/* The tab already names the category on screen; the heading stays for structure. */}
          <h3 className="visually-hidden">{t.label}</h3>
          <ul className="svc-tc-cards">
            {t.items.map((it, j) => (
              <li key={`${j}-${it.title}`}>
                <span className="svc-tc-i">{num(j)}</span>
                <h4>{it.title}</h4>
                {it.text && <p>{it.text}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
