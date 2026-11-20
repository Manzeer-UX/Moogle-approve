"use client";

import { useState } from "react";
import { STAGES } from "./content";

export default function Lifecycle() {
  const [cur, setCur] = useState(0);
  const s = STAGES.list[cur];

  return (
    <>
      <div className="lc-track" role="tablist" aria-label="Delivery stages" id="lct">
        {STAGES.list.map((st, i) => (
          <button
            key={st.n}
            type="button"
            className="st"
            role="tab"
            aria-selected={i === cur}
            onClick={() => setCur(i)}
          >
            <span className="st-d">{st.n}</span>
            <b>{st.name}</b>
            <small className="st-t">{st.time}</small>
          </button>
        ))}
      </div>
      <div className="lc-panel lc-panel4" aria-live="polite">
        <div className="lc-c lc-wide">
          <div className="lc-head">
            <h4>Focus</h4>
            <span className="lc-time">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v4l3 2" /></svg>
              {s.time}
            </span>
          </div>
          <p>{s.focus}</p>
          <h4 className="lc-sub">Engineering execution</h4>
          <p className="lc-exec">{s.exec}</p>
        </div>
        <div className="lc-c">
          <h4>Enterprise outcome</h4>
          <p>{s.outcome}</p>
        </div>
        <div className="lc-c">
          <h4>Solves</h4>
          <div className="lc-links">
            {s.solves.map((l) => (
              <a key={l.label} href={l.href}>{l.label} →</a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
