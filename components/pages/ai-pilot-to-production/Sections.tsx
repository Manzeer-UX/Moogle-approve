export function TopSection() {
  return (
    <section className="hero band" id="top">
      <div className="in">
        {" "}
        <div>
          {" "}
          <div className="crumb"><a href="/#pick">Start with the challenge</a>{" "}<span>/</span>{" "}<b>AI PoC-to-Production</b></div>
          {" "}
          <h1>{"Our AI pilots aren’t "}<span className="grad">reaching production.</span></h1>
          {" "}
          <p className="lede">
            Share your pilot. We review it first, then share a detailed, evaluated plan for taking it live: integrations, guardrails, testing, monitoring and cost control.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Get my pilot reviewed →</a>
            <a className="btn ghost" href="#talk">Talk to an AI architect</a>
          </div>
          {" "}
          <div className="ticks">
            <span><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Review first, plan shared</span>
            <span>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              We keep what already works
            </span>
            <span><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Fixed scope and price</span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="hv" aria-label="Production readiness example">
          {" "}
          <div className="hv-note">
            <span className="hv-k">Your pilot · Day 1</span>
            <p>“The demo impressed everyone. Then nothing happened.”</p>
          </div>
          {" "}
          <svg className="hv-path" viewBox="0 0 200 160" aria-hidden="true">
            <path d="M30 6 C 10 90, 60 130, 168 128" fill="none" stroke="var(--violet)" strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" />
            <path d="M158 118 l12 10 l-12 9" fill="none" stroke="var(--violet)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {" "}
          <div className="hv-app">
            {" "}
            <div className="hv-chrome"><i /><i /><i /><span>production-review.app</span><em>Plan</em></div>
            {" "}
            <div className="hv-body">
              {" "}
              <div className="hv-row"><b>Production readiness</b><span className="hv-ok">✓ Plan shared</span></div>
              {" "}
              <div className="hv-bars">
                <div>
                  <span>Before</span>
                  <i style={{ width: "38%", background: "var(--ink-3)", opacity: ".35" }} />
                  <b>[x]%</b>
                </div>
                <div>
                  <span>After</span>
                  <i style={{ width: "94%", background: "linear-gradient(90deg,var(--blue),var(--violet))" }} />
                  <b>[y]%</b>
                </div>
              </div>
              {" "}
              <div className="hv-kpis">
                <div><span>Gaps found</span><b>[x]</b></div>
                <div><span>Gates</span><b>[x]/6</b></div>
                <div><span>Go-live</span><b>Planned</b></div>
              </div>
              {" "}
              <div className="hv-tested">
                <span className="av" />
                <span className="av" />
                <span className="av" />
                <small>Reviewed by [x] senior engineers</small>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <span className="hv-chip c1">Review first, then plan</span>
          {" "}
          <span className="hv-chip c2">Release gates</span>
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
        <div className="eyebrow">What happens when you share your pilot</div>
        {" "}
        <h2>From stuck pilot to live in production</h2>
        {" "}
        <p className="lede">
          A typical path from stuck pilot to live. We confirm the exact dates in the plan we share after the review.
        </p>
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
            <h2>{"Your pilot, taken live by a team that has "}<span className="grad-l">done it before</span></h2>
            {" "}
            <p className="lede">You bring the pilot. We find what's missing, engineer it, and take it live with you.</p>
          </div>
          {" "}
          <div className="stats">
            <div><b>[x]+</b><span>AI systems taken to production</span></div>
            <div><b>[x]</b><span>Industries served</span></div>
            <div><b>[x]%</b><span>Releases passing gates first time</span></div>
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
                  <svg className="ico" viewBox="0 0 24 24"><path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10" /></svg>
                </span>
                <div><b>Your pilot or PoC</b><small>Code, prompts and a demo is enough.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
                  </svg>
                </span>
                <div><b>One person who owns it</b><small>Someone accountable for the result.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
                </span>
                <div><b>Your security and IT contacts</b><small>So sign-off happens early, not at the end.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10" /></svg>
                </span>
                <div><b>Access to test systems</b><small>Read access to start.</small></div>
              </div>
            </div>
            {" "}
            <div className="sw-f">Your time: about [2–3] hours a week</div>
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
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
                  </svg>
                </span>
                <b>One accountable team</b>
                <p>AI architects, engineers, QA and DevOps in one squad.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>
                </span>
                <b>An honest review</b>
                <p>What works, what's missing and what to rebuild.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15" /></svg>
                </span>
                <b>A detailed plan</b>
                <p>Architecture, gates, team, timeline and cost, evaluated with you.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10" /></svg>
                </span>
                <b>Production engineering</b>
                <p>Integrations, guardrails, CI/CD and monitoring.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
                </span>
                <b>Release gates</b>
                <p>Quality, safety, performance and cost proven before go-live.</p>
              </div>
              <div className="gi">
                <span className="gi-i"><svg className="ico" viewBox="0 0 24 24"><path d="M4 19h16M6 15l4-4 3 3 5-6M14 8h4v4" /></svg></span>
                <b>Live and supported</b>
                <p>Runbooks, on-call and monthly reporting.</p>
              </div>
            </div>
            {" "}
            <div className="sw-f">Our team: [4–6] specialists · fixed scope per phase</div>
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
              <h4>[Claims assistant taken live]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>[x] sites</b><span>[rolled out in production]</span></div>
            </div>
          </article>
          <article className="case">
            <div className="cv c2"><span className="ind">Hospitality</span><span className="ph">Sample · replace</span></div>
            <div className="cb">
              <small>[Client name]</small>
              <h4>[Guest assistant hardened]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>[x]%</b><span>[accuracy in production]</span></div>
            </div>
          </article>
          <article className="case">
            <div className="cv c3"><span className="ind">Manufacturing</span><span className="ph">Sample · replace</span></div>
            <div className="cb">
              <small>[Client name]</small>
              <h4>[Inspection model deployed]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>$[x]</b><span>[run cost per month]</span></div>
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
        <div className="eyebrow">From pilot to profit</div>
        {" "}
        <h2>A pilot only pays back once it's live</h2>
        {" "}
        <p className="lede">Every month in pilot is cost with no return. We plan for value in production from the first review.</p>
        {" "}
        <div className="eq">
          {" "}
          <div className="eqi">
            <span className="tile t-green"><svg className="ico" viewBox="0 0 24 24"><path d="M4 17l6-6 4 4 6-7M14 8h6v6" /></svg></span>
            <b>Value in production</b>
            <p>Real users, real results, every day</p>
          </div>
          {" "}
          <span className="op">+</span>
          {" "}
          <div className="eqi">
            <span className="tile t-blue">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" /></svg>
            </span>
            <b>Cost saved</b>
            <p>Hours returned, work automated</p>
          </div>
          {" "}
          <span className="op">+</span>
          {" "}
          <div className="eqi">
            <span className="tile t-violet">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <b>Risk reduced</b>
            <p>Guardrails, testing and audit trails</p>
          </div>
          {" "}
          <span className="op">−</span>
          {" "}
          <div className="eqi">
            <span className="tile t-orange"><svg className="ico" viewBox="0 0 24 24"><path d="M4 7h16v12H4zM8 7V5h8v2" /></svg></span>
            <b>Build and run cost</b>
            <p>Team, cloud, models, support</p>
          </div>
          {" "}
          <span className="op">=</span>
          {" "}
          <div className="eqi net"><b>Net value</b><p>with payback in [x] months</p></div>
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
                <text x="50" y="30">Review and plan</text>
                <text x="186" y="30">Engineer and launch</text>
                <text x="310" y="30">Run and scale</text>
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
              <div><b>Review before you build</b><p>We keep what works and rebuild only what doesn't.</p></div>
            </div>
            <div className="ps">
              <span className="ps-n">02</span>
              <div><b>Gate every release</b><p>Measurable thresholds for quality, safety, performance and cost.</p></div>
            </div>
            <div className="ps">
              <span className="ps-n">03</span>
              <div><b>Reuse the platform</b><p>The next use case goes live faster on the same foundation.</p></div>
            </div>
            <div className="ps ps-stop">
              <span className="ps-n">✕</span>
              <div><b>Stop what won't pass</b><p>If it can't meet the gates, we say so before you spend more.</p></div>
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
        <h2>A pilot reviewed, a plan you can trust, and a live system</h2>
        {" "}
        <p className="lede">Five outputs across the engagement. Pick one to preview it.</p>
        {" "}
        <div className="kit">
          {" "}
          <div className="klist" id="klist" role="tablist" aria-label="Outputs">
            <button className="ki" role="tab" aria-selected="true" data-k="0">
              <span className="kn">01</span>
              <span><b>Readiness scorecard</b><small>Your pilot scored, gaps ranked</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="1">
              <span className="kn">02</span>
              <span><b>Detailed plan</b><small>Architecture, team, timeline, cost</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="2">
              <span className="kn">03</span>
              <span><b>Release gates</b><small>Thresholds every release must pass</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="3">
              <span className="kn">04</span>
              <span><b>Cost model</b><small>Run cost per request and month</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="4">
              <span className="kn">05</span>
              <span><b>Go-live plan</b><small>Shadow mode to full rollout</small></span>
            </button>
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
                <div><small>Production-readiness scorecard</small><b>[Your pilot]</b></div>
                <span className="tag sb">[x] gaps found</span>
              </div>
              <table className="vt">
                <thead><tr><th>Area</th><th>Today</th><th>Needed</th><th /></tr></thead>
                <tbody>
                  <tr>
                    <td>Data</td>
                    <td>Hand-cleaned sample</td>
                    <td>Live, validated pipelines</td>
                    <td className="wn">!</td>
                  </tr>
                  <tr>
                    <td>Integration</td>
                    <td>Standalone demo</td>
                    <td>Secure APIs into core systems</td>
                    <td className="wn">!</td>
                  </tr>
                  <tr><td>Security</td><td>Open API keys</td><td>SSO, roles, PII masking</td><td className="wn">!</td></tr>
                  <tr><td>Accuracy</td><td>Checked by eye</td><td>Golden test set</td><td className="wn">!</td></tr>
                  <tr><td>Monitoring</td><td>None</td><td>Quality, drift and cost alerts</td><td className="wn">!</td></tr>
                </tbody>
              </table>
              <div className="dfoot">{"Recommendation: "}<b>Keep the model, rebuild data and integration</b></div>
            </div>
            <div className="kp doc" data-k="1" hidden>
              <div className="dh">
                <div><small>Detailed plan</small><b>Shared before build starts</b></div>
                <span className="tag qw">You approve it</span>
              </div>
              <table className="vt">
                <thead><tr><th>Layer</th><th>What we add</th></tr></thead>
                <tbody>
                  <tr><td>Experience</td><td>Inside Teams, CRM or your app</td></tr>
                  <tr><td>Integration</td><td>API gateway, SSO, permission-aware access</td></tr>
                  <tr><td>Orchestration</td><td>Workflows, approvals for high-risk steps</td></tr>
                  <tr><td>Model</td><td>Model gateway, fallbacks, caching</td></tr>
                  <tr><td>Data</td><td>Pipelines, retrieval, quality checks</td></tr>
                  <tr><td>Trust and operations</td><td>Guardrails, evaluation, CI/CD, monitoring</td></tr>
                </tbody>
              </table>
            </div>
            <div className="kp doc" data-k="2" hidden>
              <div className="dh">
                <div><small>Release gates</small><b>Every release must pass</b></div>
                <span className="tag qw">6 gates</span>
              </div>
              <table className="vt">
                <thead><tr><th>Gate</th><th>Example threshold</th><th>Result</th><th /></tr></thead>
                <tbody>
                  <tr><td>Quality</td><td>≥ [90]% accuracy</td><td>[93]%</td><td className="ok">✓</td></tr>
                  <tr><td>Safety and security</td><td>0 critical findings</td><td>0</td><td className="ok">✓</td></tr>
                  <tr><td>Performance</td><td>p95 under [2]s</td><td>[1.6]s</td><td className="ok">✓</td></tr>
                  <tr><td>Cost</td><td>≤ $[x] per request</td><td>$[x]</td><td className="ok">✓</td></tr>
                  <tr><td>Operability</td><td>Alerts and runbooks live</td><td>Ready</td><td className="ok">✓</td></tr>
                  <tr><td>Compliance</td><td>Evidence pack complete</td><td>Ready</td><td className="ok">✓</td></tr>
                </tbody>
              </table>
              <div className="dfoot">{"Decision: "}<b>Release approved</b></div>
            </div>
            <div className="kp doc" data-k="3" hidden>
              <div className="dh">
                <div><small>Cost model</small><b>At expected volume</b></div>
                <span className="tag sb">Monthly view</span>
              </div>
              <div className="bc">
                <div className="bcr"><span>Value per month</span><i style={{ width: "88%", background: "var(--green)" }} /><b>$[x]</b></div>
                <div className="bcr">
                  <span>Run cost per month</span>
                  <i style={{ width: "30%", background: "var(--orange)" }} />
                  <b>$[x]</b>
                </div>
                <div className="bcr">
                  <span>Saved by caching and routing</span>
                  <i style={{ width: "18%", background: "var(--blue)" }} />
                  <b>$[x]</b>
                </div>
              </div>
              <div className="bcg">
                <div><span>Cost per request</span><b>$[x]</b></div>
                <div><span>Payback</span><b>[x] months</b></div>
                <div><span>Confidence</span><b>High</b></div>
              </div>
            </div>
            <div className="kp doc" data-k="4" hidden>
              <div className="dh">
                <div><small>Go-live plan</small><b>From review to rollout</b></div>
                <span className="tag qw">Phases · gates · owners</span>
              </div>
              <div className="gantt">
                <div className="gh"><span /><span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span></div>
                <div className="gr">
                  <span>Review and plan</span>
                  <div><i style={{ left: "0%", width: "20%", background: "var(--blue)" }} /></div>
                </div>
                <div className="gr">
                  <span>Harden and integrate</span>
                  <div><i style={{ left: "15%", width: "35%", background: "var(--violet)" }} /></div>
                </div>
                <div className="gr">
                  <span>Guardrails and evaluation</span>
                  <div><i style={{ left: "25%", width: "30%", background: "var(--orange)" }} /></div>
                </div>
                <div className="gr">
                  <span>Shadow mode</span>
                  <div><i style={{ left: "50%", width: "15%", background: "var(--ink-3)" }} /></div>
                </div>
                <div className="gr">
                  <span>Staged rollout</span>
                  <div><i style={{ left: "62%", width: "38%", background: "var(--green)" }} /></div>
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
            <span className="on">Build</span>
            <i>→</i>
            <span className="on">Deploy</span>
            <i>→</i>
            <span>Govern</span>
            <i>→</i>
            <span>Scale</span>
          </div>
          {" "}
          <p className="life-note">
            This engagement covers Build and Deploy. Governance runs through every step, and the same team can run and scale it with you.
          </p>
          {" "}
          <div className="quote">
            <p>“[Client quote about finally getting their pilot live.]”</p>
            <small>[Name, title, company] · use a real, approved quote</small>
          </div>
          {" "}
        </div>
        {" "}
        <div className="pts">
          <div className="pt">
            <span className="tile t-blue">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10" /></svg>
            </span>
            <div>
              <b>Production engineers, not demo builders</b>
              <p>We design for live data, real users and failure from the first sprint.</p>
            </div>
          </div>
          <div className="pt">
            <span className="tile t-violet">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
              </svg>
            </span>
            <div><b>One accountable team</b><p>No hand-offs between vendors when something breaks.</p></div>
          </div>
          <div className="pt">
            <span className="tile t-green">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <div>
              <b>Governed from day one</b>
              <p>Evidence for security and compliance from day one, so sign-off isn't a blocker.</p>
            </div>
          </div>
          <div className="pt">
            <span className="tile t-orange">
              <svg className="ico" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>
            </span>
            <div><b>You own everything</b><p>Code, prompts, test sets and infrastructure are yours.</p></div>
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
              <summary>Can you take over a pilot built by another vendor or our own team?</summary>
              <p>
                Yes. We review the code, data and architecture, keep what is production-ready and rebuild only what isn't.
              </p>
            </details>
            <details>
              <summary>How long does it take?</summary>
              <p>
                A typical path is about [12] weeks: review in weeks 1–2, plan in week 3, engineering and go-live after that. We confirm exact dates in the plan, based on what the review finds.
              </p>
            </details>
            <details>
              <summary>Do you work with our existing cloud and models?</summary>
              <p>Yes. Azure OpenAI, AWS Bedrock, Google Vertex AI, Anthropic, open-source models and on-premise.</p>
            </details>
          </div>
          {" "}
          <div style={{ display: "grid", gap: "12px" }}>
            <details>
              <summary>How do you get security to sign off?</summary>
              <p>
                Access controls, PII masking, red-team tests and an evidence pack are built in, and shared with your security team early.
              </p>
            </details>
            <details>
              <summary>How do you measure success after go-live?</summary>
              <p>Metrics and a baseline are agreed before build, then tracked and reported monthly.</p>
            </details>
            <details>
              <summary>Who owns the code and IP?</summary>
              <p>You do. Source code, prompts, configurations, test sets and documentation.</p>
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
          <a className="ocard" href="/ai-ready-data">
            <b>How can we make sense of complex, unstructured and growing data?</b>
            <span>AI-Ready Data Foundation</span>
            <span className="arr t-violet">→</span>
          </a>
          <a className="ocard" href="/ai-security-compliance">
            <b>How do we make AI secure, compliant and controllable?</b>
            <span>{"AI Security & Governance"}</span>
            <span className="arr t-blue">→</span>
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
          <h2>Share your pilot. We'll show you what stands in the way.</h2>
          {" "}
          <p className="lede">A 45-minute conversation with a senior AI architect. No obligation and no sales pitch.</p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A first view of what's blocking production
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              The likely gaps, ranked by risk
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A proposed scope for the review
            </li>
          </ul>
          {" "}
        </div>
        {" "}
        <form id="f" noValidate>
          {" "}
          <div className="fl">
            <label htmlFor="idea">Tell us about your pilot</label>
            <textarea id="idea" placeholder="e.g. A claims assistant that works on sample data, but has no SSO, monitoring or cost forecast." />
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
            <button className="btn" type="submit">Get my pilot reviewed →</button>
            <small>We reply within [one business day].</small>
          </div>
          {" "}
          <div className="done" id="done" hidden>Thanks. An AI architect will reply within [one business day].</div>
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
