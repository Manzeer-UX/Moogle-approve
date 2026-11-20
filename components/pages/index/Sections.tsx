import type { CSSProperties } from "react";
import Lifecycle from "./Lifecycle";
import {
  ICONS, type IconName, HERO, TRUST, SERVICES, INDUSTRIES, CASES, PLATFORM, TECH, STAGES, WHY, TESTIMONIALS, FINAL_CTA, FAQ,
} from "./content";

function Icon({ name, className = "ico" }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

const MARKS: Record<string, string> = {
  circle: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
  square: "M4 4h16v16H4z",
  drop: "M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z",
  tri: "M12 3l9 17H3z",
  leaf: "M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l7-7",
  ring: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  hex: "M12 2l9 5v10l-9 5-9-5V7z",
};

function Logo({ name, mark, hidden }: { name: string; mark: string; hidden?: boolean }) {
  return (
    <span className="lg" aria-hidden={hidden || undefined}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={MARKS[mark]} /></svg>
      {name}
    </span>
  );
}

const initials = (n: string) => n.split(" ").map((p) => p[0]).join("").slice(0, 2);

/* 1. Banner + trust bar */
export function TopSection() {
  return (
    <section className="hero band" id="top">
      <canvas id="h-3d" aria-hidden="true" />
      <div className="in">
        <div className="h-grid">
          <div>
            <span className="h-eb"><i />{HERO.eyebrow}</span>
            <h1 aria-label={HERO.title.join(" ")}>
              {HERO.title.map((w, i) => (
                <span key={i}>
                  <span className="w">
                    <i className={i >= HERO.gradFrom ? "grad" : undefined} style={{ animationDelay: `${(0.12 + i * 0.055).toFixed(3)}s` }}>{w}</i>
                  </span>
                  {i < HERO.title.length - 1 ? " " : null}
                </span>
              ))}
            </h1>
            <p className="lede">{HERO.lede}</p>
            <div className="ctas">
              <a className="btn" href={HERO.primary.href}>{HERO.primary.label} →</a>
              <a className="btn light" href={HERO.secondary.href}>{HERO.secondary.label}</a>
            </div>
          </div>
          <div className="picker" id="pick" aria-label="Choose your challenge">
            <div className="pk-h"><b>{HERO.pickerTitle}</b><span className="pk-live"><i />{HERO.pickerHint}</span></div>
            {HERO.challenges.map((c) => (
              <a className="pk" href={c.href} key={c.href}>
                <span className={`pk-i ${c.tone}`}><Icon name={c.icon} /></span>
                <span><b>{c.q}</b><small>{c.tag}</small></span>
                <span className="pk-a">→</span>
              </a>
            ))}
          </div>
        </div>
        <div className="h-strip">
          <span>{TRUST.label}</span>
          <div className="names">
            <div className="marq">
              {TRUST.logos.map((l) => <Logo key={l.name} {...l} />)}
              {TRUST.logos.map((l) => <Logo key={l.name + "-dup"} {...l} hidden />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 2. Capabilities & Solutions */
export function SolutionsSection() {
  return (
    <section className="band" id="solutions">
      <div className="in">
        <div className="so-head">
          <div>
            <div className="eyebrow">{SERVICES.eyebrow}</div>
            <h2>{SERVICES.title} <span className="grad">{SERVICES.titleGrad}</span></h2>
          </div>
          <p>{SERVICES.intro}</p>
        </div>
        <div className="so-grid so-q4">
          {SERVICES.categories.map((cat) => (
            <div className="so-col" key={cat.n}>
              <h3><span className="so-n">{cat.n}</span>{cat.name}</h3>
              <p className="so-d">{cat.desc}</p>
              {cat.items.map((it) => (
                <a className="so-it" href={it.href} key={it.href}>
                  <span className="si"><svg viewBox="0 0 24 24"><path d={ICONS[it.icon]} /></svg></span>
                  <span><b>{it.name}</b><small>{it.desc}</small></span>
                  <span className="ar">→</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3. Industries */
export function IndustriesSection() {
  return (
    <section className="band life" id="industries">
      <div className="in">
        <div className="eyebrow">{INDUSTRIES.eyebrow}</div>
        <h2>{INDUSTRIES.title} <span className="grad">{INDUSTRIES.titleGrad}</span></h2>
        <div className="ind-grid">
          {INDUSTRIES.list.map((ind) => (
            <div className="ind-c" key={ind.name}>
              <div className="ind-h">
                <span className={`t ${ind.tone}`}><Icon name={ind.icon} /></span>
                <b>{ind.name}</b>
              </div>
              <ul>
                {ind.uses.map((u) => <li key={u}>{u}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 4. Case studies */
export function WorkSection() {
  return (
    <section className="band work" id="work">
      <div className="in">
        <div className="eyebrow">{CASES.eyebrow}</div>
        <h2>{CASES.title} <span className="grad">{CASES.titleGrad}</span></h2>
        <div className="cases">
          {CASES.list.map((c) => (
            <article className="case" key={c.title}>
              <div className={`cv ${c.tone}`}><span className="ind">{c.industry}</span><span className="phl">Sample</span></div>
              <div className="cb">
                <small>{c.client}</small>
                <h4>{c.title}</h4>
                <p>{c.body}</p>
                <div className="cs-tags">{c.stack.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="res"><b>{c.metric}</b><span>{c.result}</span></div>
              </div>
            </article>
          ))}
        </div>
        <div className="trust">
          <small>Sample case studies shown with synthetic data. Replace with approved client stories.</small>
        </div>
      </div>
    </section>
  );
}

/* 5. Enterprise stack & tooling */
export function PlatformsSection() {
  return (
    <section className="band" id="platforms">
      <div className="in">
        <div className="eyebrow">{PLATFORM.eyebrow}</div>
        <h2>{PLATFORM.title}</h2>
        <p className="lede">{PLATFORM.lede}</p>
        <div className="stack">
          {PLATFORM.stack.map((s, i) => (
            <span key={s} style={{ display: "contents" }}>
              {i > 0 ? <i>+</i> : null}
              <span>{s}</span>
            </span>
          ))}
        </div>
        <div className="ptop">
          <div className="pl hl">
            <span className="own">Our platform</span>
            <b>PRISM AI</b>
            <p>Our AI observability and governance platform. See and control every AI system in one place.</p>
            <div className="chips">
              <span>Tracing</span>
              <span>Evaluations</span>
              <span>Prompt management</span>
              <span>Cost tracking</span>
              <span>Audit trail</span>
            </div>
            <div className="ptr">
              <div className="ptr-h"><span>Trace · customer assistant</span><em>● Passed</em></div>
              <div className="ptr-r"><span>Input guardrail</span><i style={{ "--l": "0%", "--w": "5%" } as CSSProperties} /><b>12 ms</b></div>
              <div className="ptr-r">
                <span>Retrieve 3 sources</span>
                <i style={{ "--l": "5%", "--w": "15%" } as CSSProperties} />
                <b>140 ms</b>
              </div>
              <div className="ptr-r"><span>Model call</span><i style={{ "--l": "20%", "--w": "64%" } as CSSProperties} /><b>820 ms</b></div>
              <div className="ptr-r">
                <span>Output check · PII</span>
                <i style={{ "--l": "84%", "--w": "6%" } as CSSProperties} />
                <b>9 ms</b>
              </div>
              <div className="ptr-k">
                <div><small>Groundedness</small><b>0.94</b></div>
                <div><small>Policy</small><b>Pass</b></div>
                <div><small>Cost</small><b>$0.004</b></div>
              </div>
            </div>
            <a href="/ai-security">See PRISM AI in action →</a>
          </div>
          <div className="dfh">
            <div className="dfh-t">
              <div><span className="own">Our product suite</span><b>DevForge.ai</b></div>
              <a className="dfl" href="https://devforge.ai" target="_blank" rel="noopener">devforge.ai ↗</a>
            </div>
            <p>Purpose-built AI products we designed and run in production, reused in client work.</p>
            <div className="orbit" aria-label="DevForge.ai products">
              <span className="ring r1" />
              <span className="ring r2" />
              <a className="hub" href="https://devforge.ai" target="_blank" rel="noopener"><b>DevForge.ai</b><small>14 AI products</small></a>
              <a className="orb-t in" href="https://devforge.ai/autonomoai" target="_blank" rel="noopener" style={{ left: "50.0%", top: "25.0%" }}>Autonomo AI</a>
              <a className="orb-t in" href="https://devforge.ai/agent-pipeline" target="_blank" rel="noopener" style={{ left: "73.4%", top: "37.5%" }}>Agent-Pipeline</a>
              <a className="orb-t in" href="https://devforge.ai/pulse-ai" target="_blank" rel="noopener" style={{ left: "73.4%", top: "62.5%" }}>Pulse-Ai</a>
              <a className="orb-t in" href="https://devforge.ai/demo-agent" target="_blank" rel="noopener" style={{ left: "50.0%", top: "75.0%" }}>STAGE</a>
              <a className="orb-t in" href="https://devforge.ai/rex" target="_blank" rel="noopener" style={{ left: "26.6%", top: "62.5%" }}>REX</a>
              <a className="orb-t in" href="https://devforge.ai/vira" target="_blank" rel="noopener" style={{ left: "26.6%", top: "37.5%" }}>VIRA</a>
              <a className="orb-t out" href="https://devforge.ai/ian" target="_blank" rel="noopener" style={{ left: "66.8%", top: "10.3%" }}>IAN</a>
              <a className="orb-t out" href="https://devforge.ai/think-docs" target="_blank" rel="noopener" style={{ left: "90.7%", top: "33.5%" }}>ThinkDocs</a>
              <a className="orb-t out" href="https://devforge.ai/alluvium" target="_blank" rel="noopener" style={{ left: "90.7%", top: "66.5%" }}>Alluvium</a>
              <a className="orb-t out" href="https://devforge.ai/presales" target="_blank" rel="noopener" style={{ left: "66.8%", top: "89.7%" }}>Presales</a>
              <a className="orb-t out" href="https://devforge.ai/prop-iq" target="_blank" rel="noopener" style={{ left: "33.2%", top: "89.7%" }}>PropIQ</a>
              <a className="orb-t out" href="https://devforge.ai/review-attendant" target="_blank" rel="noopener" style={{ left: "9.3%", top: "66.5%" }}>Review Attendant</a>
              <a className="orb-t out" href="https://devforge.ai/attendai" target="_blank" rel="noopener" style={{ left: "9.3%", top: "33.5%" }}>AttendAI</a>
              <a className="orb-t out" href="https://devforge.ai/elvis" target="_blank" rel="noopener" style={{ left: "33.2%", top: "10.3%" }}>ELVIS</a>
            </div>
            <div className="orb-chips">
              <a href="https://devforge.ai/autonomoai" target="_blank" rel="noopener">Autonomo AI</a>
              <a href="https://devforge.ai/agent-pipeline" target="_blank" rel="noopener">Agent-Pipeline</a>
              <a href="https://devforge.ai/pulse-ai" target="_blank" rel="noopener">Pulse-Ai</a>
              <a href="https://devforge.ai/demo-agent" target="_blank" rel="noopener">STAGE</a>
              <a href="https://devforge.ai/rex" target="_blank" rel="noopener">REX</a>
              <a href="https://devforge.ai/vira" target="_blank" rel="noopener">VIRA</a>
              <a href="https://devforge.ai/ian" target="_blank" rel="noopener">IAN</a>
              <a href="https://devforge.ai/think-docs" target="_blank" rel="noopener">ThinkDocs</a>
              <a href="https://devforge.ai/alluvium" target="_blank" rel="noopener">Alluvium</a>
              <a href="https://devforge.ai/presales" target="_blank" rel="noopener">Presales</a>
              <a href="https://devforge.ai/prop-iq" target="_blank" rel="noopener">PropIQ</a>
              <a href="https://devforge.ai/review-attendant" target="_blank" rel="noopener">Review Attendant</a>
              <a href="https://devforge.ai/attendai" target="_blank" rel="noopener">AttendAI</a>
              <a href="https://devforge.ai/elvis" target="_blank" rel="noopener">ELVIS</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 6. Tech stack */
export function TechSection() {
  return (
    <section className="band" id="tech">
      <div className="in">
        <div className="so-head">
          <div>
            <div className="eyebrow">{TECH.eyebrow}</div>
            <h2>{TECH.title} <span className="grad">{TECH.titleGrad}</span></h2>
          </div>
          <p>{TECH.intro}</p>
        </div>
        <div className="tech-grid">
          {TECH.groups.map((g) => (
            <div className="tech-c" key={g.name}>
              <h3>{g.name}</h3>
              <div className="tech-l">
                {g.tools.map((t) => (
                  <span className="tool" key={t}>
                    <i className={g.tone}>{initials(t.replace(/[^A-Za-z ]/g, "")).toUpperCase()}</i>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7. Delivery stages */
export function LifecycleSection() {
  return (
    <section className="band life" id="lifecycle">
      <div className="in">
        <div className="eyebrow">{STAGES.eyebrow}</div>
        <h2>{STAGES.title}</h2>
        <p className="lede">{STAGES.lede}</p>
        <Lifecycle />
        <div className="islc">
          <span className="tag" />
          <span><b>Governed end to end.</b> {STAGES.footnote}</span>
        </div>
      </div>
    </section>
  );
}

/* 8. Why MoogleLabs */
export function WhySection() {
  return (
    <section className="band" id="why">
      <div className="in">
        <div className="eyebrow">{WHY.eyebrow}</div>
        <h2>{WHY.title} <span className="grad">{WHY.titleGrad}</span></h2>
        <p className="lede">{WHY.lede}</p>
        <div className="why-grid">
          {WHY.list.map((w) => (
            <div className={w.dark ? "wy dark" : "wy"} key={w.title}>
              <span className={`t ${w.tone}`}><Icon name={w.icon} /></span>
              <b>{w.title}</b>
              <p>{w.body}</p>
              <div className="d"><small>Differentiator</small>{w.diff}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 9. Testimonials */
export function TestimonialsSection() {
  return (
    <section className="band life" id="testimonials">
      <div className="in">
        <div className="eyebrow">{TESTIMONIALS.eyebrow}</div>
        <h2>{TESTIMONIALS.title} <span className="grad">{TESTIMONIALS.titleGrad}</span></h2>
        <div className="tm-grid">
          {TESTIMONIALS.list.map((t, i) => (
            <figure className={i === 0 ? "tm dark" : "tm"} key={t.name}>
              <span className="tm-q" aria-hidden="true">“</span>
              <blockquote>{t.quote}</blockquote>
              <div className="tm-r">{t.result}</div>
              <figcaption>
                <span className="tm-av" style={{ "--h": `${20 + i * 110}` } as CSSProperties}>{initials(t.name)}</span>
                <span><b>{t.name}</b><small>{t.role}, {t.org}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="tm-note">Sample testimonials with synthetic names. Replace with real, approved client quotes.</p>
      </div>
    </section>
  );
}

/* 10. Final CTA */
export function TalkSection() {
  return (
    <section className="band" id="talk">
      <div className="in cta">
        <div>
          <div className="eyebrow">{FINAL_CTA.eyebrow}</div>
          <h2>{FINAL_CTA.title}</h2>
          <p className="lede">{FINAL_CTA.sub}</p>
          <ul className="cta-pts">
            <li>30-minute technical session</li>
            <li>Senior engineering leads, not sales</li>
            <li>A practical path toward production</li>
          </ul>
        </div>
        <form id="f" noValidate>
          <div className="fl">
            <label htmlFor="ch">Where is your AI roadmap encountering friction?</label>
            <select id="ch">
              <option>Not sure yet</option>
              {HERO.challenges.map((c) => <option key={c.href}>{c.q}</option>)}
            </select>
          </div>
          <div className="fl">
            <label htmlFor="idea">What&apos;s happening today?</label>
            <textarea id="idea" placeholder="A few lines about your goal, your pilot, your data or your AI costs." />
          </div>
          <div className="two">
            <div className="fl"><label htmlFor="nm">Your name</label><input id="nm" placeholder="Full name" /></div>
            <div className="fl"><label htmlFor="em">Work email</label><input id="em" type="email" placeholder="name@company.com" /></div>
          </div>
          <div className="sub">
            <button className="btn" type="submit">{FINAL_CTA.button} →</button>
            <small>{FINAL_CTA.micro}</small>
          </div>
          <div className="done" id="done" hidden>Thanks. A senior engineering lead will reply within one business day to book your discovery call.</div>
        </form>
      </div>
    </section>
  );
}

/* 11. FAQ */
export function FaqSection() {
  return (
    <section className="band life" id="faq">
      <div className="in faq">
        <div className="faq-h">
          <div className="eyebrow">{FAQ.eyebrow}</div>
          <h2>{FAQ.title} <span className="grad">{FAQ.titleGrad}</span></h2>
          <p className="lede">{FAQ.intro}</p>
          <a className="btn" href="#talk">{FINAL_CTA.button} →</a>
        </div>
        <div className="faq-l">
          {FAQ.list.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><span className="faq-n">{String(i + 1).padStart(2, "0")}</span>{f.q}<span className="faq-x" aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
