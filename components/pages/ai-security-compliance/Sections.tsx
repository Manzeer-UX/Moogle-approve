export function TopSection() {
  return (
    <section className="hero band" id="top">
      <div className="in">
        {" "}
        <div>
          {" "}
          <div className="crumb">
            <a href="/#pick">Start with the challenge</a>
            {" "}
            <span>/</span>
            {" "}
            <b>{"AI Security & Governance"}</b>
          </div>
          {" "}
          <h1>{"How do we make AI secure, compliant and "}<span className="grad">controllable?</span></h1>
          {" "}
          <p className="lede">
            Share where AI is used in your business. In [3–4] weeks we find every AI system, classify its risk, and put controls and audit-ready evidence in place, monitored with PRISM AI.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Get my AI risk assessment →</a>
            <a className="btn ghost" href="#talk">Talk to a governance expert</a>
          </div>
          {" "}
          <div className="ticks">
            <span><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Confidential review</span>
            <span>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Mapped to EU AI Act and ISO/IEC 42001
            </span>
            <span><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Monitored with PRISM AI</span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="hv" aria-label="AI risk register example">
          {" "}
          <div className="hv-note">
            <span className="hv-k">Your question · Day 1</span>
            <p>“Which AI tools are our people using, and with what data?”</p>
          </div>
          {" "}
          <svg className="hv-path" viewBox="0 0 200 160" aria-hidden="true">
            <path d="M30 6 C 10 90, 60 130, 168 128" fill="none" stroke="var(--violet)" strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" />
            <path d="M158 118 l12 10 l-12 9" fill="none" stroke="var(--violet)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {" "}
          <div className="hv-app">
            {" "}
            <div className="hv-chrome"><i /><i /><i /><span>prism.ai</span><em>Week 4</em></div>
            {" "}
            <div className="hv-body">
              {" "}
              <div className="hv-row"><b>AI risk register</b><span className="hv-ok">✓ Audit-ready</span></div>
              {" "}
              <div className="hv-bars">
                <div>
                  <span>Before</span>
                  <i style={{ width: "90%", background: "var(--ink-3)", opacity: ".35" }} />
                  <b>High</b>
                </div>
                <div>
                  <span>After</span>
                  <i style={{ width: "26%", background: "linear-gradient(90deg,var(--blue),var(--violet))" }} />
                  <b>Low</b>
                </div>
              </div>
              {" "}
              <div className="hv-kpis">
                <div><span>Systems found</span><b>[x]</b></div>
                <div><span>Controls live</span><b>[x]</b></div>
                <div><span>Evidence</span><b>[x]%</b></div>
              </div>
              {" "}
              <div className="hv-tested">
                <span className="av" />
                <span className="av" />
                <span className="av" />
                <small>Every request traced in PRISM AI</small>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <span className="hv-chip c1">PRISM AI observability</span>
          {" "}
          <span className="hv-chip c2">EU AI Act mapped</span>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}

export function BandSection() {
  return (
    <section className="band" style={{ paddingTop: "24px" }}>
      <div className="in">
        {" "}
        <div className="eyebrow">What happens in the assessment</div>
        {" "}
        <h2>From unknown AI risk to controls you can prove</h2>
        {" "}
        <p className="lede">Every AI system found, every risk classified, and the evidence regulators and auditors ask for.</p>
        {" "}
        <div className="road-wrap">
          {" "}
          <svg className="road" viewBox="0 0 1240 120" preserveAspectRatio="none" aria-hidden="true">
            {" "}
            <defs>
              <linearGradient id="rg" x1="0" x2="1">
                <stop offset="0" stopColor="#e8613c" />
                <stop offset=".6" stopColor="#f2a93b" />
                <stop offset="1" stopColor="#2e7d5b" />
              </linearGradient>
            </defs>
            {" "}
            <path className="rd" d="M20 70 C 140 10, 220 10, 372 60 S 620 110, 744 60 S 980 10, 1116 60 C 1160 76, 1200 76, 1224 70" />
            {" "}
            <path className="rl" d="M20 70 C 140 10, 220 10, 372 60 S 620 110, 744 60 S 980 10, 1116 60 C 1160 76, 1200 76, 1224 70" />
            {" "}
          </svg>
          {" "}
          <div className="stops" id="stops" />
          {" "}
        </div>
        {" "}
        <p className="stt-note">{"Tools in "}<b>orange</b>{" are our own, from PRISM AI and the DevForge.ai suite."}</p>
        {" "}
      </div>
    </section>
  );
}

export function WorkSection() {
  return (
    <section className="band show" id="work">
      <div className="in">
        {" "}
        <div className="show-head">
          {" "}
          <div>
            <div className="eyebrow">What working with us looks like</div>
            {" "}
            <h2>{"Your AI, made safe by a team that has "}<span className="grad-l">done it before</span></h2>
            {" "}
            <p className="lede">You tell us where AI is used. We find the risks, build the controls and keep the evidence ready.</p>
          </div>
          {" "}
          <div className="stats">
            <div><b>[x]+</b><span>AI systems governed</span></div>
            <div><b>[x]</b><span>Frameworks mapped</span></div>
            <div><b>[x]%</b><span>Faster approvals for new AI</span></div>
          </div>
          {" "}
        </div>
        {" "}
        <div className="swap">
          {" "}
          <div className="bring">
            {" "}
            <div className="sw-h"><span className="sw-tag">You bring</span></div>
            {" "}
            <div className="bl">
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>
                </span>
                <div><b>Where AI is used today</b><small>Tools, pilots and live systems.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
                  </svg>
                </span>
                <div><b>A risk or compliance owner</b><small>Someone who answers to the auditors.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
                </span>
                <div><b>Your existing policies</b><small>Security, data and AI policies, if any.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10" /></svg>
                </span>
                <div><b>Read access to key systems</b><small>Logs, identity, data flows.</small></div>
              </div>
            </div>
            {" "}
            <div className="sw-f">Your time: about [2] hours a week</div>
            {" "}
          </div>
          {" "}
          <div className="bridge" aria-hidden="true"><span>→</span></div>
          {" "}
          <div className="give">
            {" "}
            <div className="sw-h">
              <span className="sw-tag on">We deliver</span>
              <span className="sw-note">Everything in between is on us</span>
            </div>
            {" "}
            <div className="gl">
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>
                </span>
                <b>A complete AI inventory</b>
                <p>Every system and tool, including shadow AI.</p>
              </div>
              <div className="gi">
                <span className="gi-i"><svg className="ico" viewBox="0 0 24 24"><path d="M4 19h16M6 15l4-4 3 3 5-6M14 8h4v4" /></svg></span>
                <b>A risk register</b>
                <p>Each system classified by risk and regulation.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
                </span>
                <b>Controls that work</b>
                <p>Guardrails, access controls and data leak prevention.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
                  </svg>
                </span>
                <b>PRISM AI monitoring</b>
                <p>Every prompt, answer and action traced and scored.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10" /></svg>
                </span>
                <b>Audit-ready evidence</b>
                <p>Mapped to EU AI Act, ISO/IEC 42001, NIST AI RMF.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15" /></svg>
                </span>
                <b>A clear roadmap</b>
                <p>Quick wins, 90-day plan and the path to certification.</p>
              </div>
            </div>
            {" "}
            <div className="sw-f">Our team: [3–4] specialists for [3–4] weeks · fixed scope and price</div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className="work-h">
          <h3>Work we've delivered</h3>
          <a href="https://www.mooglelabs.com/case-studies" target="_blank" rel="noopener">See all success stories →</a>
        </div>
        {" "}
        <div className="cases">
          <article className="case">
            <div className="cv c1"><span className="ind">Insurance</span><span className="ph">Sample · replace</span></div>
            <div className="cb">
              <small>[Client name]</small>
              <h4>[AI governance for claims AI]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>[x]</b><span>[AI systems governed]</span></div>
            </div>
          </article>
          <article className="case">
            <div className="cv c2"><span className="ind">Healthcare</span><span className="ph">Sample · replace</span></div>
            <div className="cb">
              <small>[Client name]</small>
              <h4>[Patient data protected in AI]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>0</b><span>[critical findings at audit]</span></div>
            </div>
          </article>
          <article className="case">
            <div className="cv c3"><span className="ind">Fintech</span><span className="ph">Sample · replace</span></div>
            <div className="cb">
              <small>[Client name]</small>
              <h4>[EU AI Act readiness]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>[x]%</b><span>[faster AI approvals]</span></div>
            </div>
          </article>
        </div>
        {" "}
        <div className="trust">
          {" "}
          <span className="tl">Trusted by teams at</span>
          {" "}
          <div className="names">
            <span>MetLife</span>
            <span>IHG</span>
            <span>Schreiber</span>
            <span>Boldt</span>
            <span>Greensight</span>
            <span>CoOptimal</span>
            <span>Pratham International</span>
            <span>Ceretech</span>
            <span>Colossal</span>
            <span>Faith</span>
            <span>Tweet/Garot</span>
          </div>
          {" "}
          <span className="tn">Replace names with logos once each client approves.</span>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}

export function BandSection2() {
  return (
    <section className="band">
      <div className="in">
        {" "}
        <div className="eyebrow">From risk to value</div>
        {" "}
        <h2>Governance that speeds AI up, not down</h2>
        {" "}
        <p className="lede">A clear approval path means teams know what's needed from the start, and compliant AI ships faster.</p>
        {" "}
        <div className="eq">
          {" "}
          <div className="eqi">
            <span className="tile t-green"><svg className="ico" viewBox="0 0 24 24"><path d="M4 17l6-6 4 4 6-7M14 8h6v6" /></svg></span>
            <b>Faster approvals</b>
            <p>New AI use cases cleared sooner</p>
          </div>
          {" "}
          <span className="op">+</span>
          {" "}
          <div className="eqi">
            <span className="tile t-blue">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" /></svg>
            </span>
            <b>Breaches avoided</b>
            <p>Data leaks and misuse stopped early</p>
          </div>
          {" "}
          <span className="op">+</span>
          {" "}
          <div className="eqi">
            <span className="tile t-violet">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <b>Fines avoided</b>
            <p>Evidence ready for regulators</p>
          </div>
          {" "}
          <span className="op">−</span>
          {" "}
          <div className="eqi">
            <span className="tile t-orange"><svg className="ico" viewBox="0 0 24 24"><path d="M4 7h16v12H4zM8 7V5h8v2" /></svg></span>
            <b>Controls and monitoring cost</b>
            <p>Tools, team, reviews</p>
          </div>
          {" "}
          <span className="op">=</span>
          {" "}
          <div className="eqi net"><b>Net value</b><p>lower risk at a known cost</p></div>
          {" "}
        </div>
        {" "}
        <div className="pay">
          {" "}
          <div className="pay-chart">
            {" "}
            <div className="pc-hd"><b>Payback curve</b><span>Cumulative net value · illustrative</span></div>
            {" "}
            <svg viewBox="0 0 640 280" role="img" aria-label="Cumulative net value dips during build and pilot, crosses break-even, then grows at scale">
              {" "}
              <defs>
                {" "}
                <linearGradient id="gUp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--green)" stopOpacity=".3" />
                  <stop offset="1" stopColor="var(--green)" stopOpacity="0" />
                </linearGradient>
                {" "}
                <linearGradient id="gDn" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--orange)" stopOpacity="0" />
                  <stop offset="1" stopColor="var(--orange)" stopOpacity=".35" />
                </linearGradient>
                {" "}
                <clipPath id="above"><rect x="0" y="0" width="640" height="180" /></clipPath>
                <clipPath id="below"><rect x="0" y="180" width="640" height="100" /></clipPath>
                {" "}
              </defs>
              {" "}
              <rect x="40" y="10" width="136" height="232" fill="var(--orange-soft)" opacity=".55" />
              {" "}
              <rect x="176" y="10" width="124" height="232" fill="var(--blue-soft)" opacity=".55" />
              {" "}
              <rect x="300" y="10" width="320" height="232" fill="var(--green-soft)" opacity=".55" />
              {" "}
              <g className="pcl">
                <text x="50" y="30">Assess</text>
                <text x="186" y="30">Control</text>
                <text x="310" y="30">Approve faster</text>
              </g>
              {" "}
              <line x1="40" y1="180" x2="620" y2="180" stroke="var(--ink-3)" strokeDasharray="4 5" />
              {" "}
              <text className="pax" x="34" y="184" textAnchor="end">0</text>
              {" "}
              <path d="M40 180 C 90 205, 130 236, 176 236 C 220 236, 240 205, 262 180 C 330 110, 470 60, 620 40 L 620 180 L 40 180 Z" fill="url(#gUp)" clipPath="url(#above)" />
              {" "}
              <path d="M40 180 C 90 205, 130 236, 176 236 C 220 236, 240 205, 262 180 L 40 180 Z" fill="url(#gDn)" clipPath="url(#below)" />
              {" "}
              <path d="M40 180 C 90 205, 130 236, 176 236 C 220 236, 240 205, 262 180 C 330 110, 470 60, 620 40" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
              {" "}
              <g className="pin">
                <rect x="184" y="128" width="156" height="30" rx="8" fill="var(--ink)" />
                <text x="262" y="148" textAnchor="middle" fill="var(--bg)">Break-even · [x] mo</text>
              </g>
              {" "}
              <circle cx="262" cy="180" r="7" fill="var(--card)" stroke="var(--green)" strokeWidth="3" />
              {" "}
              <circle cx="620" cy="40" r="6" fill="var(--green)" />
              {" "}
              <g className="pax">
                <text x="40" y="262">Month 0</text>
                <text x="262" y="262" textAnchor="middle">Month [x]</text>
                <text x="620" y="262" textAnchor="end">Month 24</text>
              </g>
              {" "}
            </svg>
            {" "}
          </div>
          {" "}
          <div className="pay-side">
            <div className="ps">
              <span className="ps-n">01</span>
              <div><b>Find every AI system</b><p>You can't govern what you can't see.</p></div>
            </div>
            <div className="ps">
              <span className="ps-n">02</span>
              <div><b>Classify by risk</b><p>Effort goes where the risk is highest.</p></div>
            </div>
            <div className="ps">
              <span className="ps-n">03</span>
              <div><b>Build controls in</b><p>Guardrails and monitoring in the platform, not on paper.</p></div>
            </div>
            <div className="ps ps-stop">
              <span className="ps-n">✕</span>
              <div><b>Retire risky tools</b><p>Shadow AI is replaced with approved, governed options.</p></div>
            </div>
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}

export function KitSection() {
  return (
    <section className="band" id="kit" style={{ paddingTop: "24px" }}>
      <div className="in">
        {" "}
        <div className="eyebrow">What you walk away with</div>
        {" "}
        <h2>Every AI system found, controlled and proven</h2>
        {" "}
        <p className="lede">Five outputs at the end of the assessment. Pick one to preview it.</p>
        {" "}
        <div className="kit">
          {" "}
          <div className="klist" id="klist" role="tablist" aria-label="Outputs">
            <button className="ki" role="tab" aria-selected="true" data-k="0">
              <span className="kn">01</span>
              <span><b>AI inventory</b><small>Every system and tool in use</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="1">
              <span className="kn">02</span>
              <span><b>Risk register</b><small>Classified, including the EU AI Act</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="2">
              <span className="kn">03</span>
              <span><b>PRISM AI monitoring</b><small>Every request traced and scored</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="3">
              <span className="kn">04</span>
              <span><b>Controls coverage</b><small>Where you're protected today</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="4"><span className="kn">05</span><span><b>Roadmap</b><small>Quick wins to certification</small></span></button>
            {" "}
            <div className="keep">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Every output is yours to keep, whether or not you build with us.
            </div>
            {" "}
          </div>
          {" "}
          <div className="kview" aria-live="polite">
            <div className="kp doc" data-k="0">
              <div className="dh">
                <div><small>AI inventory</small><b>[Your company]</b></div>
                <span className="tag sb">[x] systems found</span>
              </div>
              <table className="vt">
                <thead><tr><th>System</th><th>Data used</th><th>Owner</th><th /></tr></thead>
                <tbody>
                  <tr><td>Customer assistant</td><td>Policy documents</td><td>Service</td><td className="ok">✓</td></tr>
                  <tr><td>Internal copilot</td><td>Email, files</td><td>IT</td><td className="ok">✓</td></tr>
                  <tr><td>Claims triage agent</td><td>Claims, payments</td><td>Operations</td><td className="wn">!</td></tr>
                  <tr><td>Public chat tools</td><td>Unknown</td><td>None</td><td className="bd">✕</td></tr>
                  <tr><td>Pricing model</td><td>Customer data</td><td>Finance</td><td className="wn">!</td></tr>
                </tbody>
              </table>
              <div className="dfoot">{"Shadow AI found: "}<b>[3] tools with no owner</b></div>
            </div>
            <div className="kp doc" data-k="1" hidden>
              <div className="dh">
                <div><small>Risk register</small><b>By EU AI Act category</b></div>
                <span className="tag ee">Not legal advice</span>
              </div>
              <table className="vt">
                <thead><tr><th>System</th><th>Risk level</th><th>Next step</th></tr></thead>
                <tbody>
                  <tr><td>Claims triage agent</td><td>High risk</td><td>Human approval, documentation</td></tr>
                  <tr><td>Pricing model</td><td>High risk</td><td>Fairness testing, monitoring</td></tr>
                  <tr><td>Customer assistant</td><td>Limited risk</td><td>Transparency notice</td></tr>
                  <tr><td>Internal copilot</td><td>Minimal risk</td><td>Access controls</td></tr>
                </tbody>
              </table>
            </div>
            <div className="kp" data-k="2" hidden>
              <div className="kchrome"><i /><i /><i /><span>prism.ai</span><em>Live</em></div>
              <div className="app">
                <div className="side">
                  <b>PRISM AI</b>
                  <span className="on">Traces</span>
                  <span>Evaluations</span>
                  <span>Guardrails</span>
                  <span>Audit log</span>
                </div>
                <div className="main">
                  <div className="bub q">[“Can I change the delivery address on my order?”]</div>
                  <div className="bub a">
                    [Answer grounded in 3 sources. Personal data masked. Policy check passed.]
                    <div className="srcs"><span>Groundedness [0.94]</span><span>Policy ✓</span></div>
                  </div>
                  <div className="kpis3">
                    <div><span>Requests traced</span><b>[x]k</b></div>
                    <div><span>Blocked</span><b>[x]</b></div>
                    <div><span>Cost</span><b>$[x]</b></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="kp doc" data-k="3" hidden>
              <div className="dh">
                <div><small>Controls coverage</small><b>Today vs target</b></div>
                <span className="tag sb">Across [x] systems</span>
              </div>
              <div className="bc">
                <div className="bcr"><span>Guardrails</span><i style={{ width: "72%", background: "var(--green)" }} /><b>[72]%</b></div>
                <div className="bcr"><span>Access control</span><i style={{ width: "58%", background: "var(--blue)" }} /><b>[58]%</b></div>
                <div className="bcr">
                  <span>Monitoring with PRISM AI</span>
                  <i style={{ width: "40%", background: "var(--violet)" }} />
                  <b>[40]%</b>
                </div>
                <div className="bcr"><span>Documentation</span><i style={{ width: "34%", background: "var(--orange)" }} /><b>[34]%</b></div>
              </div>
              <div className="bcg">
                <div><span>Critical gaps</span><b>[x]</b></div>
                <div><span>Quick wins</span><b>[x]</b></div>
                <div><span>Target</span><b>100%</b></div>
              </div>
            </div>
            <div className="kp doc" data-k="4" hidden>
              <div className="dh">
                <div><small>Roadmap</small><b>Next 12 months</b></div>
                <span className="tag qw">Quick wins · 90 days · certification</span>
              </div>
              <div className="gantt">
                <div className="gh"><span /><span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span></div>
                <div className="gr">
                  <span>Quick wins</span>
                  <div><i style={{ left: "0%", width: "15%", background: "var(--green)" }} /></div>
                </div>
                <div className="gr">
                  <span>Guardrails and access</span>
                  <div><i style={{ left: "10%", width: "30%", background: "var(--violet)" }} /></div>
                </div>
                <div className="gr">
                  <span>Monitoring with PRISM AI</span>
                  <div><i style={{ left: "20%", width: "40%", background: "var(--blue)" }} /></div>
                </div>
                <div className="gr">
                  <span>Evidence packs</span>
                  <div><i style={{ left: "35%", width: "35%", background: "var(--orange)" }} /></div>
                </div>
                <div className="gr">
                  <span>ISO/IEC 42001 readiness</span>
                  <div><i style={{ left: "55%", width: "45%", background: "var(--ink-3)" }} /></div>
                </div>
              </div>
            </div>
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}

export function BandSection3() {
  return (
    <section className="band" style={{ paddingTop: "24px" }}>
      <div className="in why">
        {" "}
        <div>
          {" "}
          <div className="eyebrow">Why MoogleLabs</div>
          {" "}
          <h2>{"Don't start with AI. Start with the "}<span className="grad">challenge.</span></h2>
          {" "}
          <p className="lede">Others build solutions. We build the capability to scale them.</p>
          {" "}
          <div className="life" aria-label="MoogleLabs Enterprise Lifecycle">
            <span>Discover</span>
            <i>→</i>
            <span>Strategize</span>
            <i>→</i>
            <span>Architect</span>
            <i>→</i>
            <span>Build</span>
            <i>→</i>
            <span>Deploy</span>
            <i>→</i>
            <span className="on">Govern</span>
            <i>→</i>
            <span>Scale</span>
          </div>
          {" "}
          <p className="life-note">
            This engagement covers Govern. runs the same controls through every stage, from Discover to Scale, so new AI starts governed.
          </p>
          {" "}
          <div className="quote">
            <p>“[Client quote about passing an audit or getting AI approved faster.]”</p>
            <small>[Name, title, company] · use a real, approved quote</small>
          </div>
          {" "}
        </div>
        {" "}
        <div className="pts">
          <div className="pt">
            <span className="tile t-blue">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <div>
              <b>Governance built in, not bolted on</b>
              <p>Controls are designed into the architecture from day one.</p>
            </div>
          </div>
          <div className="pt">
            <span className="tile t-violet">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
              </svg>
            </span>
            <div>
              <b>PRISM AI, our own platform</b>
              <p>Every prompt, answer and agent action traced, scored and logged.</p>
            </div>
          </div>
          <div className="pt">
            <span className="tile t-green">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
              </svg>
            </span>
            <div>
              <b>Engineers, not only advisers</b>
              <p>We implement guardrails, access and monitoring, not just policy documents.</p>
            </div>
          </div>
          <div className="pt">
            <span className="tile t-orange">
              <svg className="ico" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>
            </span>
            <div><b>Evidence on demand</b><p>Audit-ready evidence mapped to the frameworks you answer to.</p></div>
          </div>
        </div>
        {" "}
      </div>
    </section>
  );
}

export function BandSection4() {
  return (
    <section className="band" style={{ paddingTop: "24px" }}>
      <div className="in">
        {" "}
        <div className="eyebrow">Before you talk to us</div>
        {" "}
        <h2>What leaders usually ask us first</h2>
        {" "}
        <div className="qs">
          {" "}
          <div style={{ display: "grid", gap: "12px" }}>
            <details open>
              <summary>Does the EU AI Act apply to us?</summary>
              <p>
                It can apply outside the EU if your AI is used in the EU market. Our assessment maps each system. This is general information, not legal advice.
              </p>
            </details>
            <details>
              <summary>How do you find shadow AI?</summary>
              <p>We review network, identity and expense data, and survey teams, then offer approved alternatives.</p>
            </details>
            <details>
              <summary>What is PRISM AI?</summary>
              <p>
                Our observability and evaluation platform. It traces every request, scores quality and safety, and keeps the audit trail.
              </p>
            </details>
          </div>
          {" "}
          <div style={{ display: "grid", gap: "12px" }}>
            <details>
              <summary>Will governance slow our AI projects down?</summary>
              <p>Done well, it speeds them up: teams know the approval path from the start.</p>
            </details>
            <details>
              <summary>How do you protect against prompt injection?</summary>
              <p>
                Layered defences: input filtering, least-privilege tools, output checks, human approval for high-risk steps and red-team testing.
              </p>
            </details>
            <details>
              <summary>What evidence do you provide?</summary>
              <p>
                Inventory, risk assessment, lineage, documentation, test results, approvals and monitoring records, mapped to your frameworks.
              </p>
            </details>
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}

export function BandSection5() {
  return (
    <section className="band" style={{ paddingTop: "24px" }}>
      <div className="in">
        {" "}
        <div className="eyebrow">Other challenges we solve</div>
        {" "}
        <div className="oc">
          <a className="ocard" href="/where-to-start">
            <b>We know AI can help, but where should we start?</b>
            <span>Enterprise AI Strategy</span>
            <span className="arr t-blue">→</span>
          </a>
          <a className="ocard" href="/ai-pilot-to-production">
            <b>Our AI pilots aren’t reaching production.</b>
            <span>AI PoC-to-Production</span>
            <span className="arr t-green">→</span>
          </a>
          <a className="ocard" href="/ai-ready-data">
            <b>How can we make sense of complex, unstructured and growing data?</b>
            <span>AI-Ready Data Foundation</span>
            <span className="arr t-violet">→</span>
          </a>
          <a className="ocard" href="/ai-value">
            <b>Our AI costs are growing, but the value isn’t clear.</b>
            <span>AI Value Optimization</span>
            <span className="arr t-orange">→</span>
          </a>
        </div>
        {" "}
      </div>
    </section>
  );
}

export function TalkSection() {
  return (
    <section className="band" id="talk" style={{ paddingTop: "8px" }}>
      <div className="in cta">
        {" "}
        <div>
          {" "}
          <div className="eyebrow">Let's talk</div>
          {" "}
          <h2>Tell us where AI is used. We'll show you the risks.</h2>
          {" "}
          <p className="lede">A confidential 45-minute conversation with an AI governance expert. No obligation.</p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A first view of your AI risk position
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Which regulations likely apply
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A proposed scope for the assessment
            </li>
          </ul>
          {" "}
        </div>
        {" "}
        <form id="f" noValidate>
          {" "}
          <div className="fl">
            <label htmlFor="idea">Where is AI used in your business today?</label>
            <textarea id="idea" placeholder="e.g. Two customer assistants, an internal copilot and several teams using public AI tools." />
          </div>
          {" "}
          <div className="two">
            {" "}
            <div className="fl">
              <label htmlFor="goal">What matters most</label>
              <select id="goal">
                <option>Grow revenue</option>
                <option>Cut costs</option>
                <option>Move faster</option>
                <option>Serve customers better</option>
                <option>Reduce risk</option>
                <option>Not sure yet</option>
              </select>
            </div>
            {" "}
            <div className="fl"><label htmlFor="co">Company</label><input id="co" placeholder="Company name" /></div>
            {" "}
          </div>
          {" "}
          <div className="two">
            {" "}
            <div className="fl"><label htmlFor="nm">Your name</label><input id="nm" placeholder="Full name" /></div>
            {" "}
            <div className="fl"><label htmlFor="em">Work email</label><input id="em" type="email" placeholder="name@company.com" /></div>
            {" "}
          </div>
          {" "}
          <div className="sub">
            <button className="btn" type="submit">Get my AI risk assessment →</button>
            <small>We reply within [one business day].</small>
          </div>
          {" "}
          <div className="done" id="done" hidden>Thanks. A governance expert will reply within [one business day].</div>
          {" "}
        </form>
        {" "}
      </div>
    </section>
  );
}

export function DivSection() {
  return (
    <div style={{ height: "72px" }} />
  );
}
