import { Fragment, type CSSProperties } from "react";

export interface BlurPart {
  text: string;
  className?: string;
}

/**
 * BlurText, ported from React Bits (reactbits.dev, `@react-bits/BlurText-TS-CSS`) without its
 * motion library: each word comes into focus as it rises, one after another. Rendered on the
 * server; CSS runs the animation (`.bt-w` in app/home.css). Inside a RevealSection it plays when
 * the section scrolls into view; in the hero it plays on load. The words stay plain text, so the
 * heading reads normally without CSS or JavaScript, and nothing moves when motion is reduced.
 */
export function BlurText({ text, parts }: { text?: string; parts?: BlurPart[] }) {
  let index = 0;
  const words = (parts ?? [{ text: text ?? "" }]).flatMap((part) =>
    part.text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, className: part.className, i: index++ })),
  );

  return (
    <span className="bt">
      {words.map(({ word, className, i }) => (
        <Fragment key={i}>
          <span className={className ? `bt-w ${className}` : "bt-w"} style={{ "--i": i } as CSSProperties}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
