"use client";

import { useState, type ReactNode, type SyntheticEvent } from "react";

/**
 * The case-study list. On wide screens the image of the row the visitor last pointed at or
 * focused fills the frame beside the list (CSS reads `data-active`); the first case shows by
 * default, also without JavaScript. Narrow screens show every image inline.
 */
export function WorkIndex({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);

  const pick = (event: SyntheticEvent<HTMLDivElement>) => {
    const row = (event.target as Element).closest(".case");
    if (!row || row.parentElement !== event.currentTarget) return;
    const index = Array.prototype.indexOf.call(event.currentTarget.children, row);
    if (index >= 0) setActive(index);
  };

  return (
    <div className="cases" data-active={active} onPointerOver={pick} onFocus={pick}>
      {children}
    </div>
  );
}
