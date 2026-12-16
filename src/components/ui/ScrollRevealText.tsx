import { Fragment, type CSSProperties } from "react";

/**
 * ScrollReveal, ported from React Bits (reactbits.dev, `@react-bits/ScrollReveal-TS-CSS`) without
 * GSAP: the words of a statement go from faint to solid, one after another, as it scrolls up the
 * screen. A CSS scroll-driven animation ties each word to the statement's own view timeline
 * (`.sr` in app/home.css), so no script runs. Browsers without scroll-driven animations, and
 * visitors who prefer reduced motion, see the finished text.
 */
export function ScrollRevealText({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <span className="sr" style={{ "--n": words.length } as CSSProperties}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="sr-w" style={{ "--i": i } as CSSProperties}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
