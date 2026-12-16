import { Fragment, type CSSProperties } from "react";
import { BlurText } from "@/components/ui/BlurText";
import { Icon } from "@/components/ui/Icon";
import { RevealSection } from "@/components/ui/RevealSection";
import { INDUSTRIES } from "@/lib/content";
import { ScrollVelocity } from "./ScrollVelocity";

/** Industries We Serve: the sectors as two ScrollVelocity rows (the list itself is read to assistive technology). */
export function Industries() {
  const half = Math.ceil(INDUSTRIES.length / 2);
  const row = (list: typeof INDUSTRIES) =>
    list.map((ind) => (
      <Fragment key={ind.name}>
        <span className="sv-word">{ind.name}</span>
        <span className="sv-sep">
          <Icon name={ind.icon} />
        </span>
      </Fragment>
    ));

  return (
    <RevealSection className="band ind" id="industries" threshold={0.15}>
      <div className="in">
        <div className="sec-head">
          <h2>
            <BlurText text="Industries We Serve" />
          </h2>
          <p className="lede" data-rv style={{ "--i": 1 } as CSSProperties}>
            Intelligence built around how your sector actually operates.
          </p>
        </div>
        <ul className="visually-hidden">
          {INDUSTRIES.map((ind) => (
            <li key={ind.name}>{ind.name}</li>
          ))}
        </ul>
      </div>
      <div data-rv style={{ "--i": 2 } as CSSProperties}>
        <ScrollVelocity rows={[row(INDUSTRIES.slice(0, half)), row(INDUSTRIES.slice(half))]} />
      </div>
    </RevealSection>
  );
}
