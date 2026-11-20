export function TopSection() {
  return (
    <section className="hero band" id="top">
      <div className="in">
        {" "}
        <div>
          {" "}
          <div className="crumb"><a href="/#pick">Start with the challenge</a>{" "}<span>/</span>{" "}<b>Enterprise AI Strategy</b></div>
          {" "}
          <h1>{"We know AI can help. But where should "}<span className="grad">we start?</span></h1>
          {" "}
          <p className="lede">
            Share an idea, a challenge or just a goal. In 4 weeks we turn it into a working proof of concept, tested with your users, and a business case your leadership can fund.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Share your idea →</a>
            <a className="btn ghost" href="#talk">Talk to an expert</a>
          </div>
          {" "}
          <div className="ticks">
            <span><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>No-obligation first call</span>
            <span>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Business case for every idea
            </span>
            <span><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Fixed scope and price</span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="hv" aria-label="Your idea becomes a validated proof of concept">
          {" "}
          <div className="hv-note">
            <span className="hv-k">Your idea · Day 1</span>
            <p>“Our team spends hours on repetitive work. Could AI help?”</p>
          </div>
          {" "}
          <svg className="hv-path" viewBox="0 0 200 160" aria-hidden="true">
            <path d="M30 6 C 10 90, 60 130, 168 128" fill="none" stroke="var(--violet)" strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" />
            <path d="M158 118 l12 10 l-12 9" fill="none" stroke="var(--violet)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {" "}
          <div className="hv-app">
            {" "}
            <div className="hv-chrome"><i /><i /><i /><span>your-poc.app</span><em>Week 4</em></div>
            {" "}
            <div className="hv-body">
              {" "}
              <div className="hv-row"><b>Working PoC</b><span className="hv-ok">✓ Validated</span></div>
              {" "}
              <div className="hv-bars">
                {" "}
                <div>
                  <span>Before</span>
                  <i style={{ width: "92%", background: "var(--ink-3)", opacity: ".35" }} />
                  <b>[x] hrs</b>
                </div>
                {" "}
                <div>
                  <span>With AI</span>
                  <i style={{ width: "34%", background: "linear-gradient(90deg,var(--blue),var(--violet))" }} />
                  <b>[y] hrs</b>
                </div>
                {" "}
              </div>
              {" "}
              <div className="hv-kpis">
                <div><span>Time saved</span><b>[x]%</b></div>
                <div><span>Accuracy</span><b>[x]%</b></div>
                <div><span>Payback</span><b>[x] mo</b></div>
              </div>
              {" "}
              <div className="hv-tested">
                <span className="av" />
                <span className="av" />
                <span className="av" />
                <small>Tested by [x] of your people</small>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <span className="hv-chip c1">Weekly demos</span>
          {" "}
          <span className="hv-chip c2">Business case ready</span>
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
        <div className="eyebrow">What happens when you share your idea</div>
        {" "}
        <h2>From idea to a working PoC in 4 weeks</h2>
        {" "}
        <p className="lede">
          Not a slide deck. A working application your team can try, tested against the result that matters to you.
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
            <h2>{"Your idea, built by a team that has "}<span className="grad-l">done it before</span></h2>
            {" "}
            <p className="lede">You bring the idea. We bring the team, build it with you, and prove whether it’s worth doing.</p>
          </div>
          {" "}
          <div className="stats">
            {" "}
            <div><b>[x]+</b><span>AI solutions delivered</span></div>
            {" "}
            <div><b>[x]</b><span>Industries served</span></div>
            {" "}
            <div><b>[x]%</b><span>PoCs taken to production</span></div>
            {" "}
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
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" />
                  </svg>
                </span>
                <div><b>Your idea or problem</b><small>A sentence is enough to start.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-1a8 8 0 0 1 16 0v1" /></svg>
                </span>
                <div><b>One person who owns it</b><small>Someone who cares about the result.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
                  </svg>
                </span>
                <div><b>A few hours from your team</b><small>The people who do the work today.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i"><svg className="ico" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM14 3v5h5" /></svg></span>
                <div><b>Examples of the work</b><small>Sample files, records or documents.</small></div>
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
                <b>A dedicated team</b>
                <p>A strategist, designers and engineers who run the whole project for you.</p>
              </div>
              <div className="gi">
                <span className="gi-i"><svg className="ico" viewBox="0 0 24 24"><path d="M4 5h16v12H4zM8 21h8M12 17v4" /></svg></span>
                <b>Something you can use</b>
                <p>A working version of your idea that your people can try. Not a slide deck.</p>
              </div>
              <div className="gi">
                <span className="gi-i"><svg className="ico" viewBox="0 0 24 24"><path d="M3 12h4l3-8 4 16 3-8h4" /></svg></span>
                <b>Progress every week</b>
                <p>A short demo each week, so you always see where it is. No surprises.</p>
              </div>
              <div className="gi">
                <span className="gi-i"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg></span>
                <b>Proof that it works</b>
                <p>Tested by your own people and measured against the goal you set.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" /></svg>
                </span>
                <b>The numbers</b>
                <p>What it will cost, what it will save or earn, and how soon it pays back.</p>
              </div>
              <div className="gi">
                <span className="gi-i"><svg className="ico" viewBox="0 0 24 24"><path d="M4 19h16M6 15l4-4 3 3 5-6M14 8h4v4" /></svg></span>
                <b>A clear next step</b>
                <p>A plan to roll it out, or an honest recommendation to stop.</p>
              </div>
            </div>
            {" "}
            <div className="sw-f">Our team: [4–5] specialists for 4 weeks · fixed scope and price</div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className="work-h"><h3>Work we've delivered</h3><a href="#top">See all success stories →</a></div>
        {" "}
        <div className="cases">
          {" "}
          <article className="case">
            <div className="cv c1"><span className="ind">Insurance</span><span className="ph">Sample · replace</span></div>
            <div className="cb">
              <small>[Client name]</small>
              <h4>[Project title, e.g. claims document assistant]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>[x]%</b><span>[Headline result, e.g. faster review]</span></div>
            </div>
          </article>
          {" "}
          <article className="case">
            <div className="cv c2"><span className="ind">Hospitality</span><span className="ph">Sample · replace</span></div>
            <div className="cb">
              <small>[Client name]</small>
              <h4>[Project title]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>[x]×</b><span>[Headline result]</span></div>
            </div>
          </article>
          {" "}
          <article className="case">
            <div className="cv c3"><span className="ind">Manufacturing</span><span className="ph">Sample · replace</span></div>
            <div className="cb">
              <small>[Client name]</small>
              <h4>[Project title]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>$[x]</b><span>[Headline result]</span></div>
            </div>
          </article>
          {" "}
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
        <div className="eyebrow">From idea to profit</div>
        {" "}
        <h2>We only recommend ideas that pay back</h2>
        {" "}
        <p className="lede">Each use case is judged on one equation. If the numbers don't add up, we tell you not to build it.</p>
        {" "}
        <div className="eq">
          {" "}
          <div className="eqi">
            <span className="tile t-green"><svg className="ico" viewBox="0 0 24 24"><path d="M4 17l6-6 4 4 6-7M14 8h6v6" /></svg></span>
            <b>Revenue gained</b>
            <p>New sales, better conversion, higher retention</p>
          </div>
          {" "}
          <span className="op">+</span>
          {" "}
          <div className="eqi">
            <span className="tile t-blue">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" /></svg>
            </span>
            <b>Cost saved</b>
            <p>Hours returned, errors avoided, work automated</p>
          </div>
          {" "}
          <span className="op">+</span>
          {" "}
          <div className="eqi">
            <span className="tile t-violet">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <b>Risk reduced</b>
            <p>Fewer losses, penalties and failures</p>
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
          <div className="eqi net"><b>Net profit</b><p>with payback in [x] months</p></div>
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
                <text x="50" y="30">Build and pilot</text>
                <text x="186" y="30">Prove value</text>
                <text x="310" y="30">Scale</text>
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
            {" "}
            <div className="ps">
              <span className="ps-n">01</span>
              <div><b>Start small, prove fast</b><p>A focused pilot in 4 weeks keeps early spend low.</p></div>
            </div>
            {" "}
            <div className="ps">
              <span className="ps-n">02</span>
              <div>
                <b>Measure against one KPI</b>
                <p>The metric agreed in the business case decides whether to scale.</p>
              </div>
            </div>
            {" "}
            <div className="ps">
              <span className="ps-n">03</span>
              <div>
                <b>Scale what works</b>
                <p>Value compounds when the platform and team are reused for the next idea.</p>
              </div>
            </div>
            {" "}
            <div className="ps ps-stop">
              <span className="ps-n">✕</span>
              <div>
                <b>Stop what doesn't</b>
                <p>Ideas that won't pay back are cut on paper, before you spend on them.</p>
              </div>
            </div>
            {" "}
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
        <h2>A working PoC, and the evidence to fund it</h2>
        {" "}
        <p className="lede">Five outputs, handed over at the end of week 4. Pick one to preview it.</p>
        {" "}
        <div className="kit">
          {" "}
          <div className="klist" id="klist" role="tablist" aria-label="Outputs">
            {" "}
            <button className="ki" role="tab" aria-selected="true" data-k="0">
              <span className="kn">01</span>
              <span><b>Working PoC application</b><small>Your idea, running on your sample data</small></span>
            </button>
            {" "}
            <button className="ki" role="tab" aria-selected="false" data-k="1">
              <span className="kn">02</span>
              <span><b>Validation report</b><small>Results against the success metric</small></span>
            </button>
            {" "}
            <button className="ki" role="tab" aria-selected="false" data-k="2">
              <span className="kn">03</span>
              <span><b>Business case</b><small>Value, cost and payback</small></span>
            </button>
            {" "}
            <button className="ki" role="tab" aria-selected="false" data-k="3">
              <span className="kn">04</span>
              <span><b>Opportunity map</b><small>Your next ideas, ranked</small></span>
            </button>
            {" "}
            <button className="ki" role="tab" aria-selected="false" data-k="4">
              <span className="kn">05</span>
              <span><b>Roadmap to production</b><small>Team, budget and milestones</small></span>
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
            {" "}
            <div className="kp" data-k="0">
              {" "}
              <div className="kchrome"><i /><i /><i /><span>poc.yourcompany.ai</span><em>Live demo</em></div>
              {" "}
              <div className="app">
                {" "}
                <div className="side">
                  <b>Your PoC</b>
                  <span className="on">Assistant</span>
                  <span>History</span>
                  <span>Results</span>
                  <span>Settings</span>
                </div>
                {" "}
                <div className="main">
                  {" "}
                  <div className="bub q">[A real question from your team]</div>
                  {" "}
                  <div className="bub a">
                    [The PoC's answer, using your data]
                    <div className="srcs"><span>Source 1</span><span>Source 2</span></div>
                  </div>
                  {" "}
                  <div className="kpis3">
                    <div><span>Tested by</span><b>[x] users</b></div>
                    <div><span>Tasks run</span><b>[x]</b></div>
                    <div><span>Time saved</span><b>[x]%</b></div>
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="kp doc" data-k="1" hidden>
              {" "}
              <div className="dh">
                <div><small>Validation report</small><b>[Your idea] PoC</b></div>
                <span className="tag qw">Passed</span>
              </div>
              {" "}
              <table className="vt">
                <thead><tr><th>Measure</th><th>Target</th><th>Result</th><th /></tr></thead>
                <tbody>
                  <tr><td>Accuracy on real cases</td><td>≥ [90]%</td><td>[x]%</td><td className="ok">✓</td></tr>
                  <tr><td>Time per task</td><td>−[50]%</td><td>−[x]%</td><td className="ok">✓</td></tr>
                  <tr><td>User satisfaction</td><td>≥ [4]/5</td><td>[x]/5</td><td className="ok">✓</td></tr>
                  <tr><td>Cost per run</td><td>≤ $[x]</td><td>$[x]</td><td className="ok">✓</td></tr>
                  <tr><td>Security review</td><td>No critical issues</td><td>[0]</td><td className="ok">✓</td></tr>
                </tbody>
              </table>
              {" "}
              <div className="dfoot">{"Recommendation: "}<b>Proceed to production</b></div>
              {" "}
            </div>
            {" "}
            <div className="kp doc" data-k="2" hidden>
              {" "}
              <div className="dh">
                <div><small>Business case</small><b>[Your idea]</b></div>
                <span className="tag sb">3-year view</span>
              </div>
              {" "}
              <div className="bc">
                {" "}
                <div className="bcr"><span>Value per year</span><i style={{ width: "88%", background: "var(--green)" }} /><b>$[x]</b></div>
                {" "}
                <div className="bcr"><span>Build cost</span><i style={{ width: "34%", background: "var(--orange)" }} /><b>$[x]</b></div>
                {" "}
                <div className="bcr">
                  <span>Run cost per year</span>
                  <i style={{ width: "16%", background: "var(--orange)" }} />
                  <b>$[x]</b>
                </div>
                {" "}
              </div>
              {" "}
              <div className="bcg">
                <div><span>Payback</span><b>[x] months</b></div>
                <div><span>3-year return</span><b>[x]×</b></div>
                <div><span>Confidence</span><b>High</b></div>
              </div>
              {" "}
            </div>
            {" "}
            <div className="kp doc" data-k="3" hidden>
              {" "}
              <div className="dh">
                <div><small>Opportunity map</small><b>Your next ideas</b></div>
                <span className="tag ee">[x] ideas scored</span>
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
                  <text x="426" y="18" textAnchor="end" fill="var(--violet)">STRATEGIC BETS</text>
                  <text x="40" y="198" fill="var(--blue)">EASY EXTRAS</text>
                  <text x="426" y="198" textAnchor="end" fill="var(--ink-3)">NOT NOW</text>
                </g>
                {" "}
                <circle cx="110" cy="52" r="14" fill="var(--blue)" />
                <text x="110" y="56" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">YOU</text>
                {" "}
                <circle cx="170" cy="40" r="8" fill="var(--green)" />
                <circle cx="196" cy="74" r="8" fill="var(--green)" />
                <circle cx="300" cy="44" r="8" fill="var(--violet)" />
                <circle cx="380" cy="64" r="8" fill="var(--violet)" />
                <circle cx="90" cy="150" r="8" fill="var(--blue)" opacity=".6" />
                <circle cx="350" cy="160" r="8" fill="var(--ink-3)" />
                {" "}
                <text x="14" y="104" fontSize="10" fill="var(--ink-3)" transform="rotate(-90 14 104)" textAnchor="middle">Impact</text>
                {" "}
              </svg>
              {" "}
            </div>
            {" "}
            <div className="kp doc" data-k="4" hidden>
              {" "}
              <div className="dh">
                <div><small>Roadmap to production</small><b>Next 12 months</b></div>
                <span className="tag qw">Team · budget · milestones</span>
              </div>
              {" "}
              <div className="gantt">
                {" "}
                <div className="gh"><span /><span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span></div>
                {" "}
                <div className="gr">
                  <span>Harden and integrate</span>
                  <div><i style={{ left: "0", width: "30%", background: "var(--blue)" }} /></div>
                </div>
                {" "}
                <div className="gr">
                  <span>Security and governance</span>
                  <div><i style={{ left: "10%", width: "30%", background: "var(--violet)" }} /></div>
                </div>
                {" "}
                <div className="gr">
                  <span>Roll out to users</span>
                  <div><i style={{ left: "30%", width: "30%", background: "var(--green)" }} /></div>
                </div>
                {" "}
                <div className="gr">
                  <span>Measure and tune</span>
                  <div><i style={{ left: "45%", width: "55%", background: "var(--orange)" }} /></div>
                </div>
                {" "}
                <div className="gr">
                  <span>Next idea from the map</span>
                  <div><i style={{ left: "60%", width: "40%", background: "var(--ink-3)" }} /></div>
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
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
            <span className="on">Discover</span>
            <i>→</i>
            <span className="on">Strategize</span>
            <i>→</i>
            <span>Architect</span>
            <i>→</i>
            <span>Build</span>
            <i>→</i>
            <span>Deploy</span>
            <i>→</i>
            <span>Govern</span>
            <i>→</i>
            <span>Scale</span>
          </div>
          {" "}
          <p className="life-note">This engagement covers Discover and Strategize. The same team can carry it through to Scale.</p>
          {" "}
          <div className="quote">
            <p>“[Client quote about leaving the assessment with a clear, funded first step.]”</p>
            <small>[Name, title, company] · use a real, approved quote</small>
          </div>
          {" "}
        </div>
        {" "}
        <div className="pts">
          {" "}
          <div className="pt">
            <span className="tile t-blue">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" /></svg>
            </span>
            <div>
              <b>Business case first</b>
              <p>Every use case comes with value, cost and payback, so leadership can fund it with confidence.</p>
            </div>
          </div>
          {" "}
          <div className="pt">
            <span className="tile t-violet">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z" /></svg>
            </span>
            <div>
              <b>Fit to your stack</b>
              <p>We choose tools and models to suit your data, systems and risk appetite.</p>
            </div>
          </div>
          {" "}
          <div className="pt">
            <span className="tile t-green">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 19c2-6 6-11 14-14-1 7-5 12-11 14zM5 19l4-4" /></svg>
            </span>
            <div>
              <b>Strategy that ships</b>
              <p>Your first quick win can go straight into a PoC-to-Production Sprint with the team that planned it.</p>
            </div>
          </div>
          {" "}
          <div className="pt">
            <span className="tile t-orange">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <div>
              <b>Governed from day one</b>
              <p>Risk, compliance and data checks are part of the ranking, not an afterthought.</p>
            </div>
          </div>
          {" "}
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
        <div className="eyebrow">Before you share your idea</div>
        {" "}
        <h2>What leaders usually ask us first</h2>
        {" "}
        <div className="qs">
          {" "}
          <div style={{ display: "grid", gap: "12px" }}>
            {" "}
            <details open>
              <summary>What kind of ideas can I share?</summary>
              <p>
                Anything. A process that eats time, a customer pain point, a competitor's move, or simply "we should be using AI". A rough idea is enough.
              </p>
            </details>
            {" "}
            <details>
              <summary>Do I need a fully defined requirement?</summary>
              <p>
                No. Most teams arrive with a goal, not a spec. Shaping the idea into a use case is part of the work.
              </p>
            </details>
            {" "}
            <details>
              <summary>Will you look at ideas or pilots we already have?</summary>
              <p>Yes. We score them alongside new ideas, so you can see what to keep, fix or stop.</p>
            </details>
            {" "}
          </div>
          {" "}
          <div style={{ display: "grid", gap: "12px" }}>
            {" "}
            <details>
              <summary>What do you need from our side?</summary>
              <p>
                A sponsor, [2–3] hours from each team involved, and access to sample data or system documentation. We can work under your NDA.
              </p>
            </details>
            {" "}
            <details>
              <summary>How long does it take?</summary>
              <p>
                The first call is 45 minutes. A validated PoC usually takes 4 weeks, depending on data access and the systems involved.
              </p>
            </details>
            {" "}
            <details>
              <summary>What happens after the PoC?</summary>
              <p>
                You own everything. If the PoC passes, we can take it to production with you through our AI-to-Production service, or hand it to your team or another partner.
              </p>
            </details>
            {" "}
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
          {" "}
          <a className="ocard" href="/ai-pilot-to-production">
            <b>Our AI pilots aren’t reaching production.</b>
            <span>AI PoC-to-Production</span>
            <span className="arr t-green">→</span>
          </a>
          {" "}
          <a className="ocard" href="/ai-ready-data">
            <b>How can we make sense of complex, unstructured and growing data?</b>
            <span>AI-Ready Data Foundation</span>
            <span className="arr t-violet">→</span>
          </a>
          {" "}
          <a className="ocard" href="/ai-security-compliance">
            <b>How do we make AI secure, compliant and controllable?</b>
            <span>{"AI Security & Governance"}</span>
            <span className="arr t-blue">→</span>
          </a>
          {" "}
          <a className="ocard" href="/ai-value">
            <b>Our AI costs are growing, but the value isn’t clear.</b>
            <span>AI Value Optimization</span>
            <span className="arr t-orange">→</span>
          </a>
          {" "}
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
          <h2>Share your idea. We'll show you where to start.</h2>
          {" "}
          <p className="lede">A 45-minute conversation with an AI strategist. No obligation and no sales pitch.</p>
          {" "}
          <ul>
            {" "}
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A first view of where AI fits your goal
            </li>
            {" "}
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Two or three likely quick wins
            </li>
            {" "}
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A proposed scope if an assessment makes sense
            </li>
            {" "}
          </ul>
          {" "}
        </div>
        {" "}
        <form id="f" noValidate>
          {" "}
          <div className="fl">
            <label htmlFor="idea">Your idea or challenge</label>
            <textarea id="idea" placeholder="e.g. Our finance team spends days each month matching invoices to purchase orders." />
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
            <button className="btn" type="submit">Share my idea →</button>
            <small>We reply within [one business day].</small>
          </div>
          {" "}
          <div className="done" id="done" hidden>Thanks. A strategist will reply within [one business day] to book your call.</div>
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
