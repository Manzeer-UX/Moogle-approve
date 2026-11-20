export function TopSection() {
  return (
    <section className="hero band" id="top">
      <div className="in">
        {" "}
        <div>
          {" "}
          <div className="crumb"><a href="/#pick">Start with the challenge</a>{" "}<span>/</span>{" "}<b>AI Value Optimization</b></div>
          {" "}
          <h1>{"Our AI costs are growing, but the value "}<span className="grad">isn’t clear.</span></h1>
          {" "}
          <p className="lede">
            Share what you run today. In [2–3] weeks we show what every AI system costs and what it returns, then cut waste without hurting quality, tracked in PRISM AI.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Get my AI cost review →</a>
            <a className="btn ghost" href="#talk">Talk to an expert</a>
          </div>
          {" "}
          <div className="ticks">
            <span><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Cost per system and team</span>
            <span><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Quality protected</span>
            <span>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Value you can show the CFO
            </span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="hv" aria-label="AI value report example">
          {" "}
          <div className="hv-note">
            <span className="hv-k">Your question · Day 1</span>
            <p>“We spend more on AI every month, but can't show the return.”</p>
          </div>
          {" "}
          <svg className="hv-path" viewBox="0 0 200 160" aria-hidden="true">
            <path d="M30 6 C 10 90, 60 130, 168 128" fill="none" stroke="var(--violet)" strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" />
            <path d="M158 118 l12 10 l-12 9" fill="none" stroke="var(--violet)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {" "}
          <div className="hv-app">
            {" "}
            <div className="hv-chrome"><i /><i /><i /><span>ai-value.app</span><em>Month 3</em></div>
            {" "}
            <div className="hv-body">
              {" "}
              <div className="hv-row"><b>AI value report</b><span className="hv-ok">✓ On target</span></div>
              {" "}
              <div className="hv-bars">
                <div>
                  <span>Before</span>
                  <i style={{ width: "92%", background: "var(--ink-3)", opacity: ".35" }} />
                  <b>$[x]</b>
                </div>
                <div>
                  <span>After</span>
                  <i style={{ width: "56%", background: "linear-gradient(90deg,var(--blue),var(--violet))" }} />
                  <b>$[y]</b>
                </div>
              </div>
              {" "}
              <div className="hv-kpis">
                <div><span>Spend cut</span><b>[x]%</b></div>
                <div><span>Return</span><b>[x]×</b></div>
                <div><span>Quality</span><b>Held</b></div>
              </div>
              {" "}
              <div className="hv-tested">
                <span className="av" />
                <span className="av" />
                <span className="av" />
                <small>Shared with your CFO every month</small>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <span className="hv-chip c1">Cost per request</span>
          {" "}
          <span className="hv-chip c2">Quality protected</span>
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
        <div className="eyebrow">What happens in the value review</div>
        {" "}
        <h2>From growing AI bills to value you can show</h2>
        {" "}
        <p className="lede">We measure first, then optimise. Every saving is tested so answer quality doesn't drop.</p>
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
            <h2>{"Your AI spend, optimised by a team that has "}<span className="grad-l">done it before</span></h2>
            {" "}
            <p className="lede">You show us what you run. We show what it costs, what it returns, and how to get more for less.</p>
          </div>
          {" "}
          <div className="stats">
            <div><b>[x]%</b><span>Average AI spend cut</span></div>
            <div><b>[x]</b><span>AI systems optimised</span></div>
            <div><b>[x]×</b><span>Return per $1 tracked</span></div>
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
                <div><b>What AI you run today</b><small>Assistants, models, agents, tools.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
                  </svg>
                </span>
                <div><b>A finance or AI owner</b><small>Someone who owns the budget.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" /></svg>
                </span>
                <div><b>Your AI and cloud bills</b><small>The last [3] months is enough.</small></div>
              </div>
              <div className="bi">
                <span className="bi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10" /></svg>
                </span>
                <div><b>Read access to usage data</b><small>Logs and billing exports.</small></div>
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
                <span className="gi-i"><svg className="ico" viewBox="0 0 24 24"><path d="M4 19h16M6 15l4-4 3 3 5-6M14 8h4v4" /></svg></span>
                <b>Cost per system</b>
                <p>Spend by system, team and request.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" /></svg>
                </span>
                <b>Value per system</b>
                <p>What each system returns, in business terms.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
                  </svg>
                </span>
                <b>Waste removed</b>
                <p>Model routing, caching and right-sized GPUs.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
                </span>
                <b>Quality protected</b>
                <p>Every saving tested before it ships.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>
                </span>
                <b>A monthly report</b>
                <p>Cost and value your CFO can read.</p>
              </div>
              <div className="gi">
                <span className="gi-i">
                  <svg className="ico" viewBox="0 0 24 24"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15" /></svg>
                </span>
                <b>Keep, fix or retire</b>
                <p>A clear call on every AI system.</p>
              </div>
            </div>
            {" "}
            <div className="sw-f">Our team: [2–3] specialists for [2–3] weeks · fixed scope and price</div>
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
              <h4>[Assistant cost cut]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>[x]%</b><span>[lower monthly AI spend]</span></div>
            </div>
          </article>
          <article className="case">
            <div className="cv c2"><span className="ind">Hospitality</span><span className="ph">Sample · replace</span></div>
            <div className="cb">
              <small>[Client name]</small>
              <h4>[Model routing introduced]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>[x]×</b><span>[return per $1]</span></div>
            </div>
          </article>
          <article className="case">
            <div className="cv c3"><span className="ind">Retail</span><span className="ph">Sample · replace</span></div>
            <div className="cb">
              <small>[Client name]</small>
              <h4>[AI value report for the CFO]</h4>
              <dl>
                <dt>Challenge</dt>
                <dd>[One line on the business problem]</dd>
                <dt>What we built</dt>
                <dd>[Solution and how it fits their systems]</dd>
              </dl>
              <div className="res"><b>$[x]</b><span>[saved per year]</span></div>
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
        <div className="eyebrow">From spend to return</div>
        {" "}
        <h2>Every AI system should earn its keep</h2>
        {" "}
        <p className="lede">We judge each system on one equation. If it doesn't pay back, we fix it or recommend retiring it.</p>
        {" "}
        <div className="eq">
          {" "}
          <div className="eqi">
            <span className="tile t-green"><svg className="ico" viewBox="0 0 24 24"><path d="M4 17l6-6 4 4 6-7M14 8h6v6" /></svg></span>
            <b>Value delivered</b>
            <p>Revenue gained, hours saved</p>
          </div>
          {" "}
          <span className="op">+</span>
          {" "}
          <div className="eqi">
            <span className="tile t-blue">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" /></svg>
            </span>
            <b>Waste removed</b>
            <p>Idle GPUs, oversized models</p>
          </div>
          {" "}
          <span className="op">+</span>
          {" "}
          <div className="eqi">
            <span className="tile t-violet">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <b>Spend avoided</b>
            <p>Caching and smarter routing</p>
          </div>
          {" "}
          <span className="op">−</span>
          {" "}
          <div className="eqi">
            <span className="tile t-orange"><svg className="ico" viewBox="0 0 24 24"><path d="M4 7h16v12H4zM8 7V5h8v2" /></svg></span>
            <b>Run cost</b>
            <p>Models, cloud, support</p>
          </div>
          {" "}
          <span className="op">=</span>
          {" "}
          <div className="eqi net"><b>Net return</b><p>per system, every month</p></div>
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
                <text x="50" y="30">Measure</text>
                <text x="186" y="30">Optimise</text>
                <text x="310" y="30">Report monthly</text>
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
              <div><b>Measure every system</b><p>Cost per request, per team, per use case.</p></div>
            </div>
            <div className="ps">
              <span className="ps-n">02</span>
              <div><b>Route to the right model</b><p>Simple tasks to smaller, cheaper models.</p></div>
            </div>
            <div className="ps">
              <span className="ps-n">03</span>
              <div><b>Report in business terms</b><p>Value your CFO recognises, every month.</p></div>
            </div>
            <div className="ps ps-stop">
              <span className="ps-n">✕</span>
              <div><b>Retire what doesn't pay</b><p>Systems with no return are fixed or switched off.</p></div>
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
        <h2>What every AI system costs, and what it returns</h2>
        {" "}
        <p className="lede">Five outputs at the end of the review. Pick one to preview it.</p>
        {" "}
        <div className="kit">
          {" "}
          <div className="klist" id="klist" role="tablist" aria-label="Outputs">
            <button className="ki" role="tab" aria-selected="true" data-k="0">
              <span className="kn">01</span>
              <span><b>Cost breakdown</b><small>By system, team and request</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="1">
              <span className="kn">02</span>
              <span><b>Value per system</b><small>Cost against return</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="2">
              <span className="kn">03</span>
              <span><b>Savings plan</b><small>Ranked, with quality impact</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="3">
              <span className="kn">04</span>
              <span><b>Keep, fix or retire</b><small>A call on every system</small></span>
            </button>
            <button className="ki" role="tab" aria-selected="false" data-k="4"><span className="kn">05</span><span><b>Monthly value report</b><small>For leadership</small></span></button>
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
                <div><small>Cost breakdown</small><b>Monthly AI spend</b></div>
                <span className="tag sb">By system</span>
              </div>
              <div className="bc">
                <div className="bcr">
                  <span>Customer assistant</span>
                  <i style={{ width: "82%", background: "var(--orange)" }} />
                  <b>$[x]</b>
                </div>
                <div className="bcr"><span>Document AI</span><i style={{ width: "48%", background: "var(--violet)" }} /><b>$[x]</b></div>
                <div className="bcr"><span>Internal copilot</span><i style={{ width: "36%", background: "var(--blue)" }} /><b>$[x]</b></div>
                <div className="bcr">
                  <span>Unused GPU capacity</span>
                  <i style={{ width: "22%", background: "var(--ink-3)" }} />
                  <b>$[x]</b>
                </div>
              </div>
              <div className="bcg">
                <div><span>Total per month</span><b>$[x]</b></div>
                <div><span>Cost per request</span><b>$[x]</b></div>
                <div><span>Trend</span><b>▲ [x]%</b></div>
              </div>
            </div>
            <div className="kp doc" data-k="1" hidden>
              <div className="dh">
                <div><small>Value per system</small><b>Cost against return</b></div>
                <span className="tag qw">Per month</span>
              </div>
              <table className="vt">
                <thead><tr><th>System</th><th>Cost</th><th>Value</th><th>Return</th></tr></thead>
                <tbody>
                  <tr><td>Customer assistant</td><td>$[x]</td><td>$[x]</td><td>[x]×</td></tr>
                  <tr><td>Document AI</td><td>$[x]</td><td>$[x]</td><td>[x]×</td></tr>
                  <tr><td>Internal copilot</td><td>$[x]</td><td>$[x]</td><td>[x]×</td></tr>
                  <tr><td>Pricing model</td><td>$[x]</td><td>$[x]</td><td>[x]×</td></tr>
                </tbody>
              </table>
            </div>
            <div className="kp doc" data-k="2" hidden>
              <div className="dh">
                <div><small>Savings plan</small><b>Ranked by saving</b></div>
                <span className="tag qw">Quality tested</span>
              </div>
              <table className="vt">
                <thead><tr><th>Lever</th><th>Saving</th><th>Quality impact</th><th /></tr></thead>
                <tbody>
                  <tr><td>Route simple requests to smaller models</td><td>[x]%</td><td>None</td><td className="ok">✓</td></tr>
                  <tr><td>Cache repeated answers</td><td>[x]%</td><td>None</td><td className="ok">✓</td></tr>
                  <tr><td>Trim prompts and context</td><td>[x]%</td><td>None</td><td className="ok">✓</td></tr>
                  <tr><td>Right-size and schedule GPUs</td><td>[x]%</td><td>None</td><td className="ok">✓</td></tr>
                </tbody>
              </table>
              <div className="dfoot">{"Total saving: "}<b>[x]% per month, quality held</b></div>
            </div>
            <div className="kp doc" data-k="3" hidden>
              <div className="dh">
                <div><small>Keep, fix or retire</small><b>Value vs cost</b></div>
                <span className="tag ee">[x] systems scored</span>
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
                  <text x="40" y="18" fill="var(--green)">SCALE</text>
                  <text x="426" y="18" textAnchor="end" fill="var(--violet)">OPTIMISE</text>
                  <text x="40" y="198" fill="var(--blue)">KEEP</text>
                  <text x="426" y="198" textAnchor="end" fill="var(--ink-3)">RETIRE</text>
                </g>
                {" "}
                <circle cx="110" cy="52" r="16" fill="var(--blue)" />
                <text x="110" y="56" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">AI</text>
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
            <div className="kp" data-k="4" hidden>
              <div className="kchrome"><i /><i /><i /><span>value.yourcompany.ai</span><em>Monthly</em></div>
              <div className="app">
                <div className="side">
                  <b>Value report</b>
                  <span className="on">Overview</span>
                  <span>Systems</span>
                  <span>Savings</span>
                  <span>Trends</span>
                </div>
                <div className="main">
                  <div className="bub q">[October AI value report]</div>
                  <div className="bub a">
                    [Spend down [x]% on last quarter. Return up to [x]× per $1. Quality scores unchanged.]
                    <div className="srcs"><span>PRISM AI</span><span>Finance</span></div>
                  </div>
                  <div className="kpis3">
                    <div><span>Spend</span><b>$[x]</b></div>
                    <div><span>Value</span><b>$[x]</b></div>
                    <div><span>Return</span><b>[x]×</b></div>
                  </div>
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
            <span className="on">Scale</span>
          </div>
          {" "}
          <p className="life-note">This engagement covers Govern and Scale. Cost and value are tracked in PRISM AI.</p>
          {" "}
          <div className="quote">
            <p>“[Client quote about showing AI value to the board.]”</p>
            <small>[Name, title, company] · use a real, approved quote</small>
          </div>
          {" "}
        </div>
        {" "}
        <div className="pts">
          <div className="pt">
            <span className="tile t-blue">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" /></svg>
            </span>
            <div>
              <b>Cost is a first-class metric</b>
              <p>Tracked next to quality and speed, reported in business terms.</p>
            </div>
          </div>
          <div className="pt">
            <span className="tile t-violet">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
              </svg>
            </span>
            <div><b>Measured in PRISM AI</b><p>Every request traced, so every saving is backed by data.</p></div>
          </div>
          <div className="pt">
            <span className="tile t-green">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <div><b>Quality protected</b><p>Savings are tested before they ship, so answers don't get worse.</p></div>
          </div>
          <div className="pt">
            <span className="tile t-orange">
              <svg className="ico" viewBox="0 0 24 24"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15" /></svg>
            </span>
            <div><b>Clear decisions</b><p>Scale, optimise, keep or retire, for every AI system.</p></div>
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
              <summary>How do you reduce AI costs without hurting quality?</summary>
              <p>
                Every change is tested against your quality scores before it ships. If quality drops, the change doesn't go live.
              </p>
            </details>
            <details>
              <summary>Which costs do you look at?</summary>
              <p>Model and API spend, cloud and GPU, tools, and the team time to run each system.</p>
            </details>
            <details>
              <summary>How do you measure value?</summary>
              <p>
                We link each system to a business metric, such as hours saved, revenue or errors avoided, agreed with you.
              </p>
            </details>
          </div>
          {" "}
          <div style={{ display: "grid", gap: "12px" }}>
            <details>
              <summary>Do we need PRISM AI?</summary>
              <p>It makes tracking easier, but we can start from your billing and usage exports.</p>
            </details>
            <details>
              <summary>How long does it take?</summary>
              <p>The review takes [2–3] weeks. Quick wins often go live in the first month.</p>
            </details>
            <details>
              <summary>What happens after the review?</summary>
              <p>You keep the report and plan. We can apply the savings with you and report value monthly.</p>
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
          <a className="ocard" href="/ai-security-compliance">
            <b>How do we make AI secure, compliant and controllable?</b>
            <span>{"AI Security & Governance"}</span>
            <span className="arr t-blue">→</span>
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
          <h2>Show us your AI spend. We'll show you the value.</h2>
          {" "}
          <p className="lede">A 45-minute conversation with an AI cost specialist. No obligation and no sales pitch.</p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A first view of where your AI spend goes
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Two or three likely savings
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
            <label htmlFor="idea">What AI do you run today?</label>
            <textarea id="idea" placeholder="e.g. A customer assistant on Azure OpenAI and two ML models, costing around $[x] a month." />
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
            <button className="btn" type="submit">Get my AI cost review →</button>
            <small>We reply within [one business day].</small>
          </div>
          {" "}
          <div className="done" id="done" hidden>Thanks. A specialist will reply within [one business day].</div>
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
