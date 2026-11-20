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
            <b>AI-Ready Data Foundation</b>
          </div>
          {" "}
          <h1>{"How can we make sense of complex, unstructured and "}<span className="grad">growing data?</span></h1>
          {" "}
          <p className="lede">
            Share where your data lives today. In [2] weeks you get a readiness score for your priority AI use case, then the data layers that turn documents, emails and systems into data your AI can trust.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Get my readiness score →</a>
            <a className="btn ghost" href="#talk">Talk to a data architect</a>
          </div>
          {" "}
          <div className="ticks">
            <span>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Readiness score in [2] weeks
            </span>
            <span>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Built on the platform you have
            </span>
            <span>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Never used to train AI models
            </span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="hv" aria-label="AI-ready data layer example">
          {" "}
          <div className="hv-note">
            <span className="hv-k">Your data · Day 1</span>
            <p>“Our data is spread across [14] systems, PDFs and emails. AI can’t use it.”</p>
          </div>
          {" "}
          <svg className="hv-path" viewBox="0 0 200 160" aria-hidden="true">
            <path d="M30 6 C 10 90, 60 130, 168 128" fill="none" stroke="var(--violet)" strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" />
            <path d="M158 118 l12 10 l-12 9" fill="none" stroke="var(--violet)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {" "}
          <div className="hv-app">
            {" "}
            <div className="hv-chrome"><i /><i /><i /><span>data-readiness.app</span><em>Week 2</em></div>
            {" "}
            <div className="hv-body">
              {" "}
              <div className="hv-row"><b>AI-ready data layer</b><span className="hv-ok">✓ Ready</span></div>
              {" "}
              <div className="hv-bars">
                <div>
                  <span>Before</span>
                  <i style={{ width: "30%", background: "var(--ink-3)", opacity: ".35" }} />
                  <b>[x]%</b>
                </div>
                <div>
                  <span>After</span>
                  <i style={{ width: "92%", background: "linear-gradient(90deg,var(--blue),var(--violet))" }} />
                  <b>[y]%</b>
                </div>
              </div>
              {" "}
              <div className="hv-kpis">
                <div><span>Sources</span><b>[x]</b></div>
                <div><span>Docs structured</span><b>[x]k</b></div>
                <div><span>Quality</span><b>[x]%</b></div>
              </div>
              {" "}
              <div className="hv-tested">
                <span className="av" />
                <span className="av" />
                <span className="av" />
                <small>Checked against [x] AI use cases</small>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <span className="hv-chip c1">Never used to train AI models</span>
          {" "}
          <span className="hv-chip c2">Databricks · Snowflake · Fabric</span>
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
        <div className="eyebrow">What happens when you share your data</div>
        {" "}
        <h2>From scattered data to an AI-ready foundation</h2>
        {" "}
        <p className="lede">
          A readiness score in [2] weeks, then data layers that turn raw, unstructured data into structured data your AI can use.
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
            <h2>{"Your data, made AI-ready by a team that has "}<span className="grad-l">done it before</span></h2>
            {" "}
            <p className="lede">
              You show us where the data lives. We map it, clean it, structure it and make it ready for AI, on your platform.
            </p>
          </div>
          {" "}
          <div className="stats">
            <div><b>[x]+</b><span>Data platforms delivered</span></div>
            <div><b>[x]M</b><span>Documents structured</span></div>
            <div><b>[x]%</b><span>Faster to the next AI use case</span></div>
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
                  <svg className="ico" viewBox="0 0 24 24"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15" /></svg>
                </span>
                <div><b>Your priority AI use case</b><small>What the AI should do, in one sentence.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
                  </svg>
                </span>
                <div><b>A data owner</b><small>Someone who knows the systems.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10" /></svg>
                </span>
                <div><b>Access to sample data</b><small>Read-only, in your environment.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>
                </span>
                <div><b>Your current tools</b><small>Databricks, Snowflake, Fabric or what you run.</small></div>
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
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
                  </svg>
                </span>
                <b>A data engineering team</b>
                <p>Architects and engineers who own the work end to end.</p>
              </div>
              <div className="gi">
                <span className="gi-i"><svg className="ico" viewBox="0 0 24 24"><path d="M4 19h16M6 15l4-4 3 3 5-6M14 8h4v4" /></svg></span>
                <b>A readiness score</b>
                <p>Your data scored against six measurable gates.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10" /></svg>
                </span>
                <b>Data layers</b>
                <p>Raw, cleaned and curated layers, built as tested code.</p>
              </div>
              <div className="gi">
                <span className="gi-i"><svg className="ico" viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z" /></svg></span>
                <b>Documents made usable</b>
                <p>PDFs, emails and scans parsed, classified and searchable.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
                </span>
                <b>Security built in</b>
                <p>Access controls and masking. Your data is never used to train AI models.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15" /></svg>
                </span>
                <b>A clear next step</b>
                <p>A phased plan that reuses what you already have.</p>
              </div>
            </div>
            {" "}
            <div className="sw-f">Our team: [3–4] data specialists · fixed scope and price</div>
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
              <h4>[Claims documents made searchable]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>[x]M</b><span>[documents structured]</span></div>
            </div>
          </article>
          <article className="case">
            <div className="cv c2"><span className="ind">Hospitality</span><span className="ph">Sample · replace</span></div>
            <div className="cb">
              <small>[Client name]</small>
              <h4>[One guest data layer]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>[x]×</b><span>[faster reporting]</span></div>
            </div>
          </article>
          <article className="case">
            <div className="cv c3"><span className="ind">Manufacturing</span><span className="ph">Sample · replace</span></div>
            <div className="cb">
              <small>[Client name]</small>
              <h4>[Sensor and ERP data unified]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>[x]%</b><span>[fewer data errors]</span></div>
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
        <div className="eyebrow">From data to results</div>
        {" "}
        <h2>Data work that pays back in AI results</h2>
        {" "}
        <p className="lede">We only fix the data your AI use cases need. Every layer is judged on what it unlocks.</p>
        {" "}
        <div className="eq">
          {" "}
          <div className="eqi">
            <span className="tile t-green"><svg className="ico" viewBox="0 0 24 24"><path d="M4 17l6-6 4 4 6-7M14 8h6v6" /></svg></span>
            <b>Faster AI delivery</b>
            <p>New use cases in weeks, not months</p>
          </div>
          {" "}
          <span className="op">+</span>
          {" "}
          <div className="eqi">
            <span className="tile t-blue">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" /></svg>
            </span>
            <b>Hours saved</b>
            <p>No more manual data hunting and fixing</p>
          </div>
          {" "}
          <span className="op">+</span>
          {" "}
          <div className="eqi">
            <span className="tile t-violet">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <b>Risk reduced</b>
            <p>Fewer errors, leaks and bad decisions</p>
          </div>
          {" "}
          <span className="op">−</span>
          {" "}
          <div className="eqi">
            <span className="tile t-orange"><svg className="ico" viewBox="0 0 24 24"><path d="M4 7h16v12H4zM8 7V5h8v2" /></svg></span>
            <b>Platform and pipeline cost</b>
            <p>Cloud, tools, team</p>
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
                <text x="50" y="30">Assess and build</text>
                <text x="186" y="30">First use case</text>
                <text x="310" y="30">Reuse everywhere</text>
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
              <div><b>Start with one use case</b><p>Move or connect only the data it needs first.</p></div>
            </div>
            <div className="ps">
              <span className="ps-n">02</span>
              <div><b>Prove it with six gates</b><p>Completeness, accuracy, freshness, lineage, access, retrieval.</p></div>
            </div>
            <div className="ps">
              <span className="ps-n">03</span>
              <div><b>Reuse the foundation</b><p>Every next AI use case starts on data that's ready.</p></div>
            </div>
            <div className="ps ps-stop">
              <span className="ps-n">✕</span>
              <div><b>Don't migrate what you don't need</b><p>No three-year migration before AI can start.</p></div>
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
        <h2>A readiness score, and the data layers to fix it</h2>
        {" "}
        <p className="lede">Five outputs from the assessment. Pick one to preview it.</p>
        {" "}
        <div className="kit">
          {" "}
          <div className="klist" id="klist" role="tablist" aria-label="Outputs">
            <button className="ki" role="tab" aria-selected="true" data-k="0">
              <span className="kn">01</span>
              <span><b>Readiness scorecard</b><small>Your data against six gates</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="1">
              <span className="kn">02</span>
              <span><b>Data layer design</b><small>Raw to AI-ready, layer by layer</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="2">
              <span className="kn">03</span>
              <span><b>Unstructured data plan</b><small>Documents and emails, made usable</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="3">
              <span className="kn">04</span>
              <span><b>Sources to connect first</b><small>Ranked by value and effort</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="4">
              <span className="kn">05</span>
              <span><b>Roadmap</b><small>What to build, cost and timeline</small></span>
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
                <div><small>Readiness scorecard</small><b>[Your use case]</b></div>
                <span className="tag sb">Fix 2 gates</span>
              </div>
              <table className="vt">
                <thead><tr><th>Gate</th><th>Target</th><th>Result</th><th /></tr></thead>
                <tbody>
                  <tr><td>Completeness</td><td>≥ [98]%</td><td>[96]%</td><td className="wn">!</td></tr>
                  <tr><td>Accuracy and consistency</td><td>All tests pass</td><td>Pass</td><td className="ok">✓</td></tr>
                  <tr><td>Freshness</td><td>≤ [15] min</td><td>[1] day</td><td className="wn">!</td></tr>
                  <tr><td>Lineage and documentation</td><td>100% traced</td><td>Pass</td><td className="ok">✓</td></tr>
                  <tr><td>Access and privacy</td><td>Masked by role</td><td>Pass</td><td className="ok">✓</td></tr>
                  <tr><td>Retrieval quality</td><td>≥ [90]% top 5</td><td>[92]%</td><td className="ok">✓</td></tr>
                </tbody>
              </table>
              <div className="dfoot">{"Recommendation: "}<b>Fix freshness and completeness, then build</b></div>
            </div>
            <div className="kp doc" data-k="1" hidden>
              <div className="dh">
                <div><small>Data layer design</small><b>From raw to AI-ready</b></div>
                <span className="tag qw">On your platform</span>
              </div>
              <table className="vt">
                <thead><tr><th>Layer</th><th>What happens</th><th>Tools</th></tr></thead>
                <tbody>
                  <tr><td>Raw</td><td>Every source landed as-is, with history</td><td>Fivetran, Kafka</td></tr>
                  <tr><td>Cleaned</td><td>Validated, de-duplicated, consistent IDs</td><td>dbt, Spark</td></tr>
                  <tr><td>Curated</td><td>Business-ready tables and definitions</td><td>Databricks, Snowflake</td></tr>
                  <tr>
                    <td>Unstructured</td>
                    <td>PDFs, emails, scans parsed and embedded</td>
                    <td>Azure AI Document Intelligence</td>
                  </tr>
                  <tr><td>Served</td><td>Search, features and APIs for AI</td><td>Vector search, Unity Catalog</td></tr>
                </tbody>
              </table>
            </div>
            <div className="kp" data-k="2" hidden>
              <div className="kchrome"><i /><i /><i /><span>data.yourcompany.ai</span><em>Live</em></div>
              <div className="app">
                <div className="side">
                  <b>Data hub</b>
                  <span className="on">Sources</span>
                  <span>Documents</span>
                  <span>Quality</span>
                  <span>Access</span>
                </div>
                <div className="main">
                  <div className="bub q">[Claims PDFs · [x] documents]</div>
                  <div className="bub a">
                    [Parsed, classified and linked to policy records. Sensitive fields masked.]
                    <div className="srcs"><span>SharePoint</span><span>Email</span></div>
                  </div>
                  <div className="kpis3">
                    <div><span>Docs</span><b>[x]k</b></div>
                    <div><span>Fields extracted</span><b>[x]</b></div>
                    <div><span>Accuracy</span><b>[x]%</b></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="kp doc" data-k="3" hidden>
              <div className="dh">
                <div><small>Sources to connect first</small><b>Value vs effort</b></div>
                <span className="tag ee">[x] sources scored</span>
              </div>
              {" "}
              <svg viewBox="0 0 440 210" className="om" aria-hidden="true">
                {" "}
                <rect x="30" y="0" width="200" height="100" rx="8" fill="var(--green-soft)" />
                <rect x="236" y="0" width="200" height="100" rx="8" fill="var(--violet-soft)" />
                {" "}
                <rect x="30" y="106" width="200" height="100" rx="8" fill="var(--blue-soft)" />
                <rect x="236" y="106" width="200" height="100" rx="8" fill="var(--grey-soft)" />
                {" "}
                <g fontFamily="var(--mono)" fontSize="10" fontWeight="700">
                  <text x="40" y="18" fill="var(--green)">QUICK WINS</text>
                  <text x="426" y="18" textAnchor="end" fill="var(--violet)">BIG BETS</text>
                  <text x="40" y="198" fill="var(--blue)">EASY EXTRAS</text>
                  <text x="426" y="198" textAnchor="end" fill="var(--ink-3)">LATER</text>
                </g>
                {" "}
                <circle cx="110" cy="52" r="16" fill="var(--blue)" />
                <text x="110" y="56" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">ERP</text>
                {" "}
                <circle cx="170" cy="40" r="8" fill="var(--green)" />
                <circle cx="196" cy="74" r="8" fill="var(--green)" />
                <circle cx="300" cy="44" r="8" fill="var(--violet)" />
                <circle cx="380" cy="64" r="8" fill="var(--violet)" />
                <circle cx="90" cy="150" r="8" fill="var(--blue)" opacity=".6" />
                <circle cx="350" cy="160" r="8" fill="var(--ink-3)" />
                {" "}
                <text x="14" y="104" fontSize="10" fill="var(--ink-3)" transform="rotate(-90 14 104)" textAnchor="middle">Value</text>
                {" "}
              </svg>
            </div>
            <div className="kp doc" data-k="4" hidden>
              <div className="dh">
                <div><small>Roadmap</small><b>Next [6] months</b></div>
                <span className="tag qw">Team · budget · milestones</span>
              </div>
              <div className="gantt">
                <div className="gh"><span /><span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span></div>
                <div className="gr">
                  <span>Connect priority sources</span>
                  <div><i style={{ left: "0%", width: "30%", background: "var(--blue)" }} /></div>
                </div>
                <div className="gr">
                  <span>Build data layers</span>
                  <div><i style={{ left: "15%", width: "35%", background: "var(--violet)" }} /></div>
                </div>
                <div className="gr">
                  <span>Process documents</span>
                  <div><i style={{ left: "30%", width: "35%", background: "var(--green)" }} /></div>
                </div>
                <div className="gr">
                  <span>Quality and access controls</span>
                  <div><i style={{ left: "20%", width: "60%", background: "var(--orange)" }} /></div>
                </div>
                <div className="gr">
                  <span>Next AI use case</span>
                  <div><i style={{ left: "60%", width: "40%", background: "var(--ink-3)" }} /></div>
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
            <span className="on">Architect</span>
            <i>→</i>
            <span className="on">Build</span>
            <i>→</i>
            <span>Deploy</span>
            <i>→</i>
            <span>Govern</span>
            <i>→</i>
            <span>Scale</span>
          </div>
          {" "}
          <p className="life-note">
            This engagement covers Architect and Build for your data. The same team can take your AI use case all the way to Scale.
          </p>
          {" "}
          <div className="quote">
            <p>“[Client quote about finally having data the AI could trust.]”</p>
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
              <b>AI and data together</b>
              <p>The team that builds your data platform also builds the AI on top.</p>
            </div>
          </div>
          <div className="pt">
            <span className="tile t-violet"><svg className="ico" viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z" /></svg></span>
            <div><b>Built for unstructured data</b><p>Documents, emails and scans are core skills, not add-ons.</p></div>
          </div>
          <div className="pt">
            <span className="tile t-green">
              <svg className="ico" viewBox="0 0 24 24"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15" /></svg>
            </span>
            <div><b>Use-case led</b><p>Value from the first use case in weeks, not a big-bang migration.</p></div>
          </div>
          <div className="pt">
            <span className="tile t-orange">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <div>
              <b>Your data stays yours</b>
              <p>Access controls in every pipeline. Never used to train public or third-party AI models.</p>
            </div>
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
              <summary>Do we have to move all our data to the cloud first?</summary>
              <p>No. We connect or move only what your first AI use case needs, and keep existing reports running.</p>
            </details>
            <details>
              <summary>Which platforms do you work with?</summary>
              <p>
                Databricks, Snowflake, Microsoft Fabric, Azure, AWS and Google Cloud. We build on what you already run.
              </p>
            </details>
            <details>
              <summary>Can you handle PDFs, emails and scanned documents?</summary>
              <p>
                Yes. We parse, classify and extract them into structured data, then test search quality on real questions.
              </p>
            </details>
          </div>
          {" "}
          <div style={{ display: "grid", gap: "12px" }}>
            <details>
              <summary>Is our data used to train AI models?</summary>
              <p>
                Never. Your data stays in your environment, under your access rules, and is not shared with any AI model provider.
              </p>
            </details>
            <details>
              <summary>How long does it take?</summary>
              <p>
                A readiness score takes [2] weeks. The data layers for a first use case usually follow in weeks 3 to 10, about [8] weeks.
              </p>
            </details>
            <details>
              <summary>What happens after the readiness check?</summary>
              <p>You keep the scorecard and plan. We can build the layers with you, or hand the plan to your team.</p>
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
          <h2>Show us your data. We'll show you what it takes.</h2>
          {" "}
          <p className="lede">A 45-minute conversation with a data architect. No obligation and no sales pitch.</p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A first view of how AI-ready your data is
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              The biggest gaps for your use case
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A proposed scope for the readiness check
            </li>
          </ul>
          {" "}
        </div>
        {" "}
        <form id="f" noValidate>
          {" "}
          <div className="fl">
            <label htmlFor="idea">Where does your data live today?</label>
            <textarea id="idea" placeholder="e.g. Claims data in our core system, plus thousands of PDFs and emails in SharePoint." />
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
            <button className="btn" type="submit">Get my readiness score →</button>
            <small>We reply within [one business day].</small>
          </div>
          {" "}
          <div className="done" id="done" hidden>Thanks. A data architect will reply within [one business day].</div>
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
