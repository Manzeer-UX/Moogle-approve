"use client";

import { useState, type CSSProperties } from "react";
import { useArmedReveal } from "@/components/ui/useArmedReveal";
import { DEVFORGE_INNER, DEVFORGE_OUTER } from "@/lib/content";
import { EXTERNAL, newTab } from "@/lib/routes";

const products = [...DEVFORGE_INNER, ...DEVFORGE_OUTER];

const tracks = [
  { name: "inner", products: DEVFORGE_INNER, startAngle: 0, revealDelay: 260 },
  { name: "outer", products: DEVFORGE_OUTER, startAngle: 22.5, revealDelay: 480 },
];

export function DevForgeProducts() {
  const [ref, phase] = useArmedReveal<HTMLDivElement>();
  const [paused, setPaused] = useState(false);

  return (
    <div ref={ref} className={phase === "play" ? "df-products on" : "df-products"} data-paused={paused}>
      <div className="orbit" role="group" aria-label="DevForge.ai products">
        <a className="hub" href={EXTERNAL.devforge} {...newTab}>
          <b>DevForge.ai</b>
          <small>{products.length} AI products</small>
        </a>
        {tracks.map((track) => (
          <div key={track.name} className={`orbit-track ${track.name}`}>
            <span className="ring" aria-hidden="true" />
            {track.products.map((product, index) => (
              <a
                key={product.path}
                className="orb-t"
                href={`${EXTERNAL.devforge}/${product.path}`}
                style={{
                  "--product-angle": `${track.startAngle + (index * 360) / track.products.length}deg`,
                  "--product-delay": `${track.revealDelay + index * 65}ms`,
                } as CSSProperties}
                {...newTab}
              >
                {product.name}
              </a>
            ))}
          </div>
        ))}
      </div>
      <button type="button" className="orbit-control" onClick={() => setPaused(!paused)}>
        {paused ? "Resume orbit motion" : "Pause orbit motion"}
      </button>
      <div className="orb-chips">
        {products.map((product, index) => (
          <a
            key={product.path}
            href={`${EXTERNAL.devforge}/${product.path}`}
            style={{ "--product-delay": `${index * 50}ms` } as CSSProperties}
            {...newTab}
          >
            {product.name}
          </a>
        ))}
      </div>
    </div>
  );
}
