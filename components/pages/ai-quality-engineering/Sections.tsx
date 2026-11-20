import type { CSSProperties } from "react";

export function TopSection() {
  return (
    <section className="band ohero" id="top">
      <div className="in">
        {" "}
        <div>
          {" "}
          <div className="crumb"><a href="/">Home</a><span>/</span><span>Solutions</span><span>/</span><b>AI Quality Engineering</b></div>
          {" "}
          <h1>{"Ship better software, faster, with "}<span className="grad">AI-powered QA.</span></h1>
          {" "}
          <p className="lede">
            We use AI to design tests, generate test data, keep automation working when apps change, and find defects earlier, so releases speed up without quality slipping.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Speed up my testing →</a>
            <a className="btn light" href="#how">How we work ↓</a>
          </div>
          {" "}
          <div className="ticks">
            <span><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Self-healing automation</span>
            <span><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Synthetic test data</span>
            <span><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Fits your CI/CD</span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="con" aria-label="Test run · release [4.2] example">
          {" "}
          <div className="con-c"><i /><i /><i /><span>qa.yourcompany.com</span><em>Live</em></div>
          {" "}
          <div className="con-b">
            {" "}
            <div className="con-h"><b>Test run · release [4.2]</b><span className="pill p-ok">Ready to ship</span></div>
            {" "}
            <div className="rows">
              <div className="row ok"><i>✓</i>Tests designed by AI<em>[x] new</em></div>
              <div className="row ok"><i>✓</i>Broken scripts self-healed<em>[x]</em></div>
              <div className="row ok"><i>✓</i>Coverage<em>[x]% ▲</em></div>
              <div className="row ok"><i>✓</i>Critical defects open<em>0</em></div>
            </div>
            {" "}
            <div className="kp">
              <div><span>Test cycle</span><b>▼[x]%</b></div>
              <div><span>Coverage</span><b>▲[x]%</b></div>
              <div><span>Escaped defects</span><b>▼[x]%</b></div>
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

export function BandSection() {
  return (
    <section className="band" style={{ paddingTop: "24px" }}>
      <div className="in">
        {" "}
        <div className="eyebrow">The challenge</div>
        {" "}
        <h2>Why testing slows releases down</h2>
        {" "}
        <div className="pains">
          <div className="pain">
            <span className="x">✕</span>
            <b>Testing is the bottleneck</b>
            <p>Releases wait days for regression testing to finish.</p>
          </div>
          <div className="pain">
            <span className="x">✕</span>
            <b>Flaky, brittle automation</b>
            <p>Scripts break every time the app changes.</p>
          </div>
          <div className="pain"><span className="x">✕</span><b>Gaps in coverage</b><p>Edge cases and integrations go untested.</p></div>
          <div className="pain">
            <span className="x">✕</span>
            <b>Test data is a chore</b>
            <p>Realistic, safe test data takes weeks to prepare.</p>
          </div>
        </div>
        {" "}
      </div>
    </section>
  );
}

export function BandSection2() {
  return (
    <section className="band caps-s">
      <div className="in">
        {" "}
        <div className="eyebrow">What we deliver</div>
        {" "}
        <h2>Quality engineering, accelerated by AI</h2>
        {" "}
        <p className="lede">AI where it saves time, engineers where judgment matters.</p>
        {" "}
        <div className="caps">
          <div className="cap hl">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>AI-assisted test design</b>
            <p>Test cases generated from requirements, user stories and real usage.</p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M3 12h4l3-8 4 16 3-8h4" /></svg></span>
            <b>Self-healing automation</b>
            <p>Scripts that adapt when screens and elements change.</p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></svg></span>
            <b>Synthetic test data</b>
            <p>Realistic data without exposing real customer information.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /></svg>
            </span>
            <b>Visual and API testing</b>
            <p>Catch layout breaks and contract changes early.</p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 14l4-4M4 18a9 9 0 1 1 16 0" /></svg></span>
            <b>Performance and reliability</b>
            <p>Load, stress and resilience testing before release.</p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M4 19h16M6 15l4-4 3 3 5-6" /></svg></span>
            <b>Quality analytics</b>
            <p>Risk-based testing and dashboards that show release readiness.</p>
          </div>
        </div>
        {" "}
      </div>
    </section>
  );
}

export function HowSection() {
  return (
    <section className="band" id="how">
      <div className="in">
        {" "}
        <div className="eyebrow">How we work</div>
        {" "}
        <h2>From a slow test cycle to continuous quality</h2>
        {" "}
        <p className="lede">We start with an assessment of your current testing.</p>
        {" "}
        <div className="steps" style={{ "--n": "5" } as CSSProperties}>
          <div className="stp">
            <span className="n">01</span>
            <b>Assess</b>
            <p>Review your test process, tools and gaps.</p>
            <div className="o"><small>You get</small>QA maturity report</div>
          </div>
          <div className="stp">
            <span className="n">02</span>
            <b>Plan</b>
            <p>Pick where AI saves the most time.</p>
            <div className="o"><small>You get</small>QA roadmap</div>
          </div>
          <div className="stp">
            <span className="n">03</span>
            <b>Automate</b>
            <p>Build and AI-enable your automation.</p>
            <div className="o"><small>You get</small>Working test suite</div>
          </div>
          <div className="stp">
            <span className="n">04</span>
            <b>Integrate</b>
            <p>Wire tests into CI/CD.</p>
            <div className="o"><small>You get</small>Tests on every change</div>
          </div>
          <div className="stp">
            <span className="n">05</span>
            <b>Improve</b>
            <p>Track quality and tune.</p>
            <div className="o"><small>You get</small>Monthly quality report</div>
          </div>
        </div>
        {" "}
      </div>
    </section>
  );
}

export function BandSection3() {
  return (
    <section className="band" style={{ paddingTop: "24px" }}>
      <div className="in">
        {" "}
        <div className="eyebrow">Where it fits</div>
        {" "}
        <h2>Where AI-powered QA helps most</h2>
        {" "}
        <div className="uses">
          <div className="use"><span>Apps</span><b>Web and mobile apps</b><p>Faster regression across browsers and devices.</p></div>
          <div className="use">
            <span>Enterprise</span>
            <b>ERP and CRM releases</b>
            <p>Confidence in every upgrade and configuration change.</p>
          </div>
          <div className="use"><span>Services</span><b>APIs and microservices</b><p>Contract and integration testing at speed.</p></div>
          <div className="use"><span>Regulated</span><b>Compliance-heavy releases</b><p>Evidence of testing, ready for audit.</p></div>
        </div>
        {" "}
        <div className="tools">
          <small>Built on</small>
          <span className="">Playwright</span>
          <span className="">Selenium</span>
          <span className="">Appium</span>
          <span className="">GitHub Copilot</span>
          <span className="">Azure DevOps</span>
          <span className="">Jenkins</span>
          <span className="">k6</span>
        </div>
        {" "}
      </div>
    </section>
  );
}

export function BandSection4() {
  return (
    <section className="band outs-s">
      <div className="in">
        {" "}
        <div className="eyebrow">What success looks like</div>
        {" "}
        <h2>Faster releases, fewer escapes</h2>
        {" "}
        <div className="outs">
          <div className="out"><b>[x]%</b><span>shorter test cycles</span></div>
          <div className="out"><b>[x]%</b><span>more coverage</span></div>
          <div className="out"><b>[x]%</b><span>fewer escaped defects</span></div>
          <div className="out"><b>[x]%</b><span>less script maintenance</span></div>
        </div>
        {" "}
        <p className="outs-n">Placeholder figures. Replace with results from approved client work.</p>
        {" "}
        <div className="quote">
          <p>“[Client quote about releases speeding up without more defects.]”</p>
          <small>[Name, title, company] · use a real, approved quote</small>
        </div>
        {" "}
      </div>
    </section>
  );
}

export function BandSection5() {
  return (
    <section className="band">
      <div className="in">
        {" "}
        <div className="eyebrow">Questions leaders ask</div>
        {" "}
        <h2>Before you talk to us</h2>
        {" "}
        <div className="qs">
          <div style={{ display: "grid", gap: "12px" }}>
            <details className="q" open>
              <summary>How is this different from AI Testing?</summary>
              <p>AI Quality Engineering uses AI to test any software faster. AI Testing tests AI systems themselves.</p>
            </details>
            <details className="q">
              <summary>Will AI replace our testers?</summary>
              <p>No. It removes repetitive work so testers focus on risk, exploration and judgment.</p>
            </details>
          </div>
          <div style={{ display: "grid", gap: "12px" }}>
            <details className="q">
              <summary>Can you work with our current tools?</summary>
              <p>Yes. We enhance your existing frameworks and CI/CD rather than replacing them.</p>
            </details>
            <details className="q">
              <summary>Is synthetic data safe?</summary>
              <p>Yes. It looks realistic but contains no real customer information.</p>
            </details>
          </div>
        </div>
        {" "}
      </div>
    </section>
  );
}

export function BandSection6() {
  return (
    <section className="band" style={{ paddingTop: "8px" }}>
      <div className="in">
        {" "}
        <div className="eyebrow">Related solutions</div>
        {" "}
        <div className="rel">
          <a className="rl" href="/ai-testing-services">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3" /></svg>
            </span>
            <span><b>AI Testing</b><small>Test AI systems before launch</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/ai-cloud-engineering">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z" /></svg>
            </span>
            <span><b>{"AI Cloud & Reliability"}</b><small>Cloud, DevOps and MLOps for AI</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/enterprise-workflow-automation">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 6h5v4H5zM14 14h5v4h-5zM7.5 10v4a2 2 0 0 0 2 2H14" /></svg>
            </span>
            <span><b>Workflow Automation</b><small>Automate work across your systems</small></span>
            <span className="a">→</span>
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
          <h2>Tell us where testing slows you down.</h2>
          {" "}
          <p className="lede">A 45-minute conversation with a specialist. No obligation.</p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Where AI can save the most time
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Quick wins in your current suite
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A rough timeline and cost range
            </li>
          </ul>
          {" "}
        </div>
        {" "}
        <form id="f" noValidate>
          {" "}
          <div className="fl">
            <label htmlFor="idea">What do you test today, and how?</label>
            <textarea id="idea" placeholder="e.g. Two-week manual regression for our web and mobile apps before every release." />
          </div>
          {" "}
          <div className="two">
            <div className="fl"><label htmlFor="nm">Your name</label><input id="nm" placeholder="Full name" /></div>
            <div className="fl"><label htmlFor="em">Work email</label><input id="em" type="email" placeholder="name@company.com" /></div>
          </div>
          {" "}
          <div className="fl"><label htmlFor="co">Company</label><input id="co" placeholder="Company name" /></div>
          {" "}
          <div className="sub">
            <button className="btn" type="submit">Speed up my testing →</button>
            <small>We reply within [one business day].</small>
          </div>
          {" "}
          <div className="done" id="done" hidden>Thanks. A specialist will reply within [one business day] to book your call.</div>
          {" "}
        </form>
        {" "}
      </div>
    </section>
  );
}
