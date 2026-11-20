import type { CSSProperties } from "react";

export function TopSection() {
  return (
    <section className="band ohero" id="top">
      <div className="in">
        {" "}
        <div>
          {" "}
          <div className="crumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Solutions</span>
            <span>/</span>
            <b>Enterprise Intelligence</b>
          </div>
          {" "}
          <div className="eyebrow" style={{ marginTop: "22px" }}>ENTERPRISE AI SOLUTIONS</div>
          {" "}
          <h1 style={{ marginTop: "12px" }}>
            {"Enterprise AI Solutions: "}
            <span className="grad">From Enterprise Challenge to Production-Scale Intelligence</span>
          </h1>
          {" "}
          <p className="lede">
            We help enterprises identify high-value opportunities, define the right technology and data strategy, engineer production-grade solutions and operate them at scale, with one partner accountable from Discover to Scale.
          </p>
          {" "}
          <p className="hero-tag">Others build solutions. We build the capability to scale them.</p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Book an AI Opportunity Assessment →</a>
            <a className="btn light" href="#how">Find your starting point ↓</a>
          </div>
          {" "}
          <div className="trust"><span>client logos</span><span><span className="ph">[160+]</span>{" AI solutions delivered"}</span></div>
          {" "}
        </div>
        {" "}
        <div className="con" aria-label="Enterprise AI program example">
          {" "}
          <div className="con-c"><i /><i /><i /><span>program.yourcompany.com</span><em>Live</em></div>
          {" "}
          <div className="con-b">
            <div className="con-h"><b>Enterprise AI program</b><span className="pill p-ok">On track</span></div>
            {" "}
            <div className="rows">
              <div className="row ok"><i>✓</i>Discover · [12] use cases scored<em>done</em></div>
              <div className="row ok"><i>✓</i>Strategize · roadmap approved<em>done</em></div>
              <div className="row ok"><i>✓</i>Build · knowledge assistant live<em>week [6]</em></div>
              <div className="row wn"><i>!</i>Scale · [3] more teams onboarding<em>in progress</em></div>
            </div>
            <div className="kp">
              <div><span>Use cases live</span><b>[x]</b></div>
              <div><span>Sources connected</span><b>[x]</b></div>
              <div><span>Return</span><b>[x]×</b></div>
            </div>
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </section>
  );
}

export function S2Section() {
  return (
    <section className="band " id="s2">
      <div className="in">
        <div className="eyebrow">What are enterprise AI solutions?</div>
        <h2>What Are Enterprise AI Solutions?</h2>
        <p className="def">
          Enterprise AI solutions are AI systems built to run inside a large organization's real operations: connected to its data and core systems, secure, compliant, monitored and able to scale across teams. Unlike consumer AI tools, they are designed around specific business processes, governed by company policy and measured against business outcomes such as cost, revenue, speed and risk.
        </p>
        <div className="cmp-w">
          <div className="cmp" style={{ "--c": "3" } as CSSProperties}>
            <div className="cth" />
            <div className="cth">Consumer AI tools</div>
            <div className="cth hl">Enterprise AI solutions</div>
            <div className="ctd k">Data</div>
            <div className="ctd">Public or pasted-in data</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Your governed data, with access controls
            </div>
            <div className="ctd k">Integration</div>
            <div className="ctd">Standalone apps</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Embedded in ERP, CRM and workflows
            </div>
            <div className="ctd k">Control</div>
            <div className="ctd">Vendor's rules</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Your policies, audit trails and compliance
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S3Section() {
  return (
    <section className="band " id="s3">
      <div className="in">
        <div className="eyebrow">Why enterprise AI stalls</div>
        <h2>Why Most Enterprise AI Programs Stall</h2>
        <p className="lede">Most enterprises don't lack AI ideas. They lack a way to turn them into results.</p>
        <div className="fixes" style={{ "--c": "4" } as CSSProperties}>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>Experiments everywhere, value nowhere</b>
            </div>
            <p className="fx-d">Dozens of pilots across teams, no shared priorities and no measured return.</p>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>No clear roadmap</b>
            </div>
            <p className="fx-d">
              Use cases aren't ranked by value, feasibility or risk, so budget goes to the loudest idea, not the best one.
            </p>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>The foundations aren't ready</b>
            </div>
            <p className="fx-d">Data is siloed, platforms are fragmented, and every new project rebuilds the same plumbing.</p>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>Risk stops everything at the end</b>
            </div>
            <p className="fx-d">Security, legal and compliance see the work only at launch, and send it back.</p>
          </div>
        </div>
        <p className="close">
          Enterprise AI succeeds when strategy, engineering and governance move together. That's what our framework is built to do.
        </p>
      </div>
    </section>
  );
}

export function S4Section() {
  return (
    <section className="band soft" id="s4">
      <div className="in">
        <div className="eyebrow">Start with the challenge</div>
        <h2>Don't Start With AI. Start With the Challenge.</h2>
        <p className="lede">Choose the challenge that sounds most like your business.</p>
        <div className="sels">
          <a className="sel" href="/where-to-start">
            <span className="sq">“We know AI can help, but where should we start?”</span>
            <span className="sd">Enterprise AI Strategy</span>
            <span className="sa">→</span>
          </a>
          <a className="sel" href="/ai-implementation-services">
            <span className="sq">“Our AI pilots aren't reaching production.”</span>
            <span className="sd">AI PoC-to-Production</span>
            <span className="sa">→</span>
          </a>
          <a className="sel" href="/data-engineering-services">
            <span className="sq">“How can we make sense of complex, unstructured and growing data?”</span>
            <span className="sd">AI-Ready Data Foundation</span>
            <span className="sa">→</span>
          </a>
          <a className="sel" href="/agentic-ai">
            <span className="sq">“Too much of our business still runs on manual work.”</span>
            <span className="sd">{"Agentic AI & Automation"}</span>
            <span className="sa">→</span>
          </a>
          <a className="sel" href="/ai-security-governance">
            <span className="sq">“How do we make AI secure, compliant and controllable?”</span>
            <span className="sd">{"AI Security & Governance"}</span>
            <span className="sa">→</span>
          </a>
          <div className="sel">
            <span className="sq">“Our technology can't keep up with our business.”</span>
            <span className="sd">Technology Modernization</span>
            <span className="sa" />
          </div>
          <a className="sel" href="/ai-value">
            <span className="sq">“Our AI costs are growing, but the value isn't clear.”</span>
            <span className="sd">AI Value Optimization</span>
            <span className="sa">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function HowSection() {
  return (
    <section className="band " id="how">
      <div className="in">
        <div className="eyebrow">The framework: Discover → Scale</div>
        <h2>The MoogleLabs Enterprise Lifecycle: Seven Stages From Challenge to Scale</h2>
        <p className="lede">
          Every engagement follows the same seven stages. Each one ends with a clear deliverable and a decision, so you invest step by step, based on evidence, never on hope. Governance runs through all seven.
        </p>
        <div className="lc">
          <div className="lc-tabs" role="tablist">
            <button className="lc-t on" data-i="0" role="tab" aria-selected="true"><span>01</span><b>Discover</b><small>Identify the right problems</small></button>
            <button className="lc-t" data-i="1" role="tab" aria-selected="false"><span>02</span><b>Strategize</b><small>Clear transformation plan</small></button>
            <button className="lc-t" data-i="2" role="tab" aria-selected="false"><span>03</span><b>Architect</b><small>Implementation blueprint</small></button>
            <button className="lc-t" data-i="3" role="tab" aria-selected="false"><span>04</span><b>Build</b><small>Production-grade solution</small></button>
            <button className="lc-t" data-i="4" role="tab" aria-selected="false"><span>05</span><b>Deploy</b><small>Enterprise deployment</small></button>
            <button className="lc-t" data-i="5" role="tab" aria-selected="false"><span>06</span><b>Govern</b><small>Secure and compliant operation</small></button>
            <button className="lc-t" data-i="6" role="tab" aria-selected="false"><span>07</span><b>Scale</b><small>Sustainable enterprise adoption</small></button>
          </div>
          <div className="lc-ps">
            <div className="lc-p on" data-i="0">
              <div className="lc-ph">
                <span className="lc-k">Stage 1 of 7</span>
                <h3>Discover: find where AI creates value</h3>
                <p>Business and technology discovery</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    executive and team interviews, process and data audit, AI maturity assessment, use-case ideation workshops.
                  </p>
                </div>
                <div><small>You get</small><p>a long list of use cases with value, feasibility and risk scores.</p></div>
                <div><small>Decision gate</small><p>agree the shortlist worth a business case.</p></div>
              </div>
            </div>
            <div className="lc-p" data-i="1">
              <div className="lc-ph">
                <span className="lc-k">Stage 2 of 7</span>
                <h3>Strategize: decide what to do first, and why</h3>
                <p>Use-case prioritization and roadmap</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    business cases and ROI models, prioritization, target operating model, build-vs-buy decisions, AI policy draft.
                  </p>
                </div>
                <div><small>You get</small><p>an AI roadmap with a 90-day plan, budget and success metrics.</p></div>
                <div><small>Decision gate</small><p>fund the first wave of use cases.</p></div>
              </div>
            </div>
            <div className="lc-p" data-i="2">
              <div className="lc-ph">
                <span className="lc-k">Stage 3 of 7</span>
                <h3>Architect: design foundations that scale</h3>
                <p>AI, data, cloud and solution architecture</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    reference architecture, data readiness plan, model and cloud strategy, security and integration design.
                  </p>
                </div>
                <div>
                  <small>You get</small>
                  <p>an approved target architecture and data plan, reusable across use cases.</p>
                </div>
                <div>
                  <small>Decision gate</small>
                  <p>architecture and risk sign-off.</p>
                  <a className="go" href="/data-engineering-services">Data Engineering Services →</a>
                  <a className="go" href="/ai-cloud-engineering">AI Cloud Engineering →</a>
                </div>
              </div>
            </div>
            <div className="lc-p" data-i="3">
              <div className="lc-ph">
                <span className="lc-k">Stage 4 of 7</span>
                <h3>Build: engineer production-grade solutions</h3>
                <p>AI, data, software and automation engineering</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    data pipelines, RAG and model development, AI agents, integrations with core systems, guardrails, evaluation harness.
                  </p>
                </div>
                <div><small>You get</small><p>a tested release candidate that meets agreed quality thresholds.</p></div>
                <div>
                  <small>Decision gate</small>
                  <p>readiness-gate review.</p>
                  <a className="go" href="/agentic-ai">Agentic Operations →</a>
                  <a className="go" href="/enterprise-workflow-automation">Workflow Automation →</a>
                  <a className="go" href="/ai-testing-services">AI Testing →</a>
                </div>
              </div>
            </div>
            <div className="lc-p" data-i="4">
              <div className="lc-ph">
                <span className="lc-k">Stage 5 of 7</span>
                <h3>Deploy: go live safely</h3>
                <p>Cloud, DevOps, MLOps, integration</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>shadow mode, staged rollout, MLOps/LLMOps pipelines, user training and change management.</p>
                </div>
                <div><small>You get</small><p>a live system with runbooks, monitoring and trained users.</p></div>
                <div>
                  <small>Decision gate</small>
                  <p>go-live approval against success metrics.</p>
                  <a className="go" href="/ai-implementation-services">AI-to-Production →</a>
                </div>
              </div>
            </div>
            <div className="lc-p" data-i="5">
              <div className="lc-ph">
                <span className="lc-k">Stage 6 of 7</span>
                <h3>Govern: stay secure, compliant and accurate</h3>
                <p>Security, data and AI governance</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    policy enforcement, continuous evaluation, drift and bias monitoring, audit evidence, incident response.
                  </p>
                </div>
                <div><small>You get</small><p>monthly governance and performance report, audit-ready evidence pack.</p></div>
                <div>
                  <small>Decision gate</small>
                  <p>quarterly risk and value review.</p>
                  <a className="go" href="/ai-security-governance">{"AI Security & Governance →"}</a>
                </div>
              </div>
            </div>
            <div className="lc-p" data-i="6">
              <div className="lc-ph">
                <span className="lc-k">Stage 7 of 7</span>
                <h3>Scale: multiply the value</h3>
                <p>Reliability, optimization and managed services</p>
              </div>
              {" "}
              <div className="lc-g">
                <div>
                  <small>Key activities</small>
                  <p>
                    reuse of platforms and components, cost optimization, rollout to new teams and regions, next-wave use cases, AI Center of Excellence setup.
                  </p>
                </div>
                <div><small>You get</small><p>an enterprise AI platform and a growing portfolio with tracked ROI.</p></div>
                <div>
                  <small>Decision gate</small>
                  <p>next-wave funding, based on measured results.</p>
                  <a className="go" href="/ai-cloud-engineering">AI Cloud Engineering →</a>
                </div>
              </div>
            </div>
          </div>
          <div className="lc-gov">
            <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            Governance runs through all seven stages
          </div>
        </div>
        <p className="close">
          You can start at any stage. Most clients begin with Discover and Strategize; others bring us a pilot to take through Build and Deploy.
        </p>
      </div>
    </section>
  );
}

export function S6Section() {
  return (
    <section className="band " id="s6">
      <div className="in">
        <div className="eyebrow">What we build</div>
        <h2>Enterprise AI Solutions We Design, Build and Run</h2>
        <div className="caps" style={{ "--cols": "3" } as CSSProperties}>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z" /></svg></span>
            <b>Generative AI and copilots</b>
            <p>
              Knowledge assistants and copilots that answer from your own documents and systems, with citations and access controls.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <b>AI agents and agentic operations</b>
            <p>Agents that complete multi-step processes across your systems, with approvals and audit trails.</p>
            <a className="go" href="/agentic-ai">Agentic Operations →</a>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 6h5v4H5zM14 14h5v4h-5zM7.5 10v4a2 2 0 0 0 2 2H14" /></svg>
            </span>
            <b>Intelligent workflow automation</b>
            <p>Document AI, decision automation and RPA, orchestrated end to end.</p>
            <a className="go" href="/enterprise-workflow-automation">Enterprise Workflow Automation →</a>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>Predictive and decision intelligence</b>
            <p>Forecasting, risk scoring, fraud and anomaly detection, embedded in daily decisions.</p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" /></svg></span>
            <b>Vision and document AI</b>
            <p>Inspection, extraction and classification from images, video, forms and contracts.</p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></svg></span>
            <b>AI-ready data and platforms</b>
            <p>The data foundations and cloud platforms that every use case reuses.</p>
            <a className="go" href="/data-engineering-services">Data Engineering →</a>
            <a className="go" href="/ai-cloud-engineering">AI Cloud Engineering →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S7Section() {
  return (
    <section className="band soft" id="s7">
      <div className="in">
        <div className="eyebrow">Enterprise Intelligence: the trusted AI knowledge layer</div>
        <h2>Enterprise Intelligence: One Trusted Knowledge Layer for Every AI Use Case</h2>
        <p className="lede">
          Your knowledge is spread across ERP, CRM, SharePoint, email, tickets, contracts and data warehouses. AI can't be trusted if it can't find, understand and respect that knowledge. Enterprise Intelligence turns fragmented data into one governed knowledge layer that every copilot, agent and analytics tool can rely on.
        </p>
        <div className="arch solo">
          <div className="stack">
            <div className="ly">
              <span className="ly-n">01</span>
              <b>Connect</b>
              <p>
                Ingest structured and unstructured sources (databases, documents, email, wikis, tickets) through managed connectors, kept fresh automatically.
              </p>
            </div>
            <div className="ly">
              <span className="ly-n">02</span>
              <b>Understand</b>
              <p>
                Parse, classify and link content; resolve entities like customers, products and contracts across systems into a knowledge graph and semantic layer.
              </p>
            </div>
            <div className="ly hl">
              <span className="ly-n">03</span>
              <b>Govern</b>
              <p>
                Catalogue, lineage, data quality and privacy controls, with source-system permissions carried through, so AI only shows people what they may see.
              </p>
            </div>
            <div className="ly">
              <span className="ly-n">04</span>
              <b>Retrieve</b>
              <p>Hybrid semantic and keyword search with citations, tuned for accuracy on your terminology.</p>
            </div>
            <div className="ly">
              <span className="ly-n">05</span>
              <b>Serve</b>
              <p>
                One knowledge layer exposed to copilots, AI agents (via MCP), analytics and applications, so each new use case starts in weeks, not months.
              </p>
            </div>
          </div>
        </div>
        <p className="close">
          One source of truth your AI can trust, built once and reused across the enterprise.
          <a className="go" href="/data-engineering-services">AI-Ready Data Foundation →</a>
          <a className="go" href="/ai-security-governance">{"Data Governance & Intelligence →"}</a>
        </p>
      </div>
    </section>
  );
}

export function S8Section() {
  return (
    <section className="band " id="s8">
      <div className="in">
        <div className="split">
          <div>
            <div className="eyebrow">Governed</div>
            <h2>Governance Built Into Every Stage</h2>
            <p className="lede">
              Most AI programs add governance at the end. We build it in from Discover. Our continuous governance framework for AI generation, validation and adaptation, applies policy, testing and evidence across the whole lifecycle.
            </p>
          </div>
          <div>
            <ul className="chk">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>In Discover and Strategize.</b>
                  {" risk-scored use cases and an AI policy aligned to your regulators."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>In Architect and Build.</b>
                  {" security and privacy by design, evaluation harnesses and guardrails."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>In Deploy and Govern.</b>
                  {" release gates, continuous monitoring, audit trails and incident response."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>In Scale.</b>
                  {" one governance model reused across every new use case, so scaling doesn't multiply risk."}
                </span>
              </li>
            </ul>
            <div className="badges">
              <small>Framework badges</small>
              <span>EU AI Act</span>
              <span>ISO/IEC 42001</span>
              <span>NIST AI RMF</span>
              <span>GDPR</span>
              <span>HIPAA</span>
              <span>SOC 2</span>
            </div>
            <a className="go" href="/ai-security-governance">{"AI Security & Governance →"}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S9Section() {
  return (
    <section className="band " id="s9">
      <div className="in">
        <div className="eyebrow">Build vs. buy vs. hybrid</div>
        <h2>Build, Buy or Hybrid? We Help You Choose</h2>
        <div className="cmp-w">
          <div className="cmp" style={{ "--c": "4" } as CSSProperties}>
            <div className="cth" />
            <div className="cth">Buy (off-the-shelf AI)</div>
            <div className="cth">Hybrid (platform + custom)</div>
            <div className="cth">Build (custom enterprise AI)</div>
            <div className="ctd k">Best for</div>
            <div className="ctd">Common tasks: meeting notes, writing help</div>
            <div className="ctd">Core processes on a standard platform</div>
            <div className="ctd">Processes that differentiate your business</div>
            <div className="ctd k">Time to value</div>
            <div className="ctd">Days to weeks</div>
            <div className="ctd">Weeks to a few months</div>
            <div className="ctd">A few months</div>
            <div className="ctd k">Fit to your process</div>
            <div className="ctd">Low</div>
            <div className="ctd">Medium to high</div>
            <div className="ctd">Full</div>
            <div className="ctd k">Data control</div>
            <div className="ctd">Vendor-managed</div>
            <div className="ctd">Shared</div>
            <div className="ctd">Fully yours</div>
            <div className="ctd k">Integration depth</div>
            <div className="ctd">Shallow</div>
            <div className="ctd">Moderate</div>
            <div className="ctd">Deep, into core systems</div>
          </div>
        </div>
        <p className="close">
          Most enterprises need all three. Our Strategize stage decides which is right for each use case, with no bias toward building.
        </p>
      </div>
    </section>
  );
}

export function S10Section() {
  return (
    <section className="band soft" id="s10">
      <div className="in">
        <div className="eyebrow">Enterprise AI by industry</div>
        <h2>Enterprise AI Solutions by Industry</h2>
        <div className="inds">
          <div className="ind">
            <b>Healthcare</b>
            <p>
              {"Prior-authorization and clinical-documentation AI that cuts admin time. "}
              <span className="ph">[Outcome]</span>
            </p>
          </div>
          <div className="ind">
            <b>Fintech and banking</b>
            <p>{"Fraud detection, KYC automation and credit-risk models. "}<span className="ph">[Outcome]</span></p>
          </div>
          <div className="ind">
            <b>Insurance</b>
            <p>{"Claims triage agents and underwriting assistants. "}<span className="ph">[Outcome]</span></p>
          </div>
          <div className="ind">
            <b>Logistics and supply chain</b>
            <p>{"Demand forecasting and exception-handling agents. "}<span className="ph">[Outcome]</span></p>
          </div>
          <div className="ind">
            <b>Manufacturing</b>
            <p>
              {"Vision-based quality inspection and predictive maintenance. "}
              <span className="ph">[Outcome]</span>
            </p>
          </div>
          <div className="ind">
            <b>Real estate and construction</b>
            <p>{"Lease and contract extraction, project-risk prediction. "}<span className="ph">[Outcome]</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S11Section() {
  return (
    <section className="band offer-s" id="s11">
      <div className="in">
        <div className="offer">
          <div className="of-l">
            <div className="eyebrow">Where to start</div>
            <h2>Start With an AI Opportunity Assessment</h2>
            <p className="lede">
              {"In "}
              <span className="ph">[3–4]</span>
              {" weeks, we find where AI will create the most value in your business and build the plan to deliver it. You keep the outputs, whether or not you continue with us."}
            </p>
            {" "}
            <a className="btn" href="#talk">Book an AI Opportunity Assessment →</a>
          </div>
          {" "}
          <div className="of-r">
            <div className="ofk">What you get</div>
            <ul className="ofl">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Opportunity map.</b>
                  {" Use cases across your functions, scored for value, feasibility and risk."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Top 3 business cases.</b>
                  {" ROI model, success metrics and baseline for each priority use case."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>AI and data readiness review.</b>
                  {" Where your data, platforms, skills and governance stand today."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Roadmap.</b>{" A 90-day plan and a 12-month view, with budget, team and decision gates."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Architecture direction.</b>
                  {" Build-vs-buy recommendations and the foundations to put in place first."}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S12Section() {
  return (
    <section className="band dark" id="s12">
      <div className="in">
        <div className="eyebrow">Why MoogleLabs</div>
        <h2>Others Build Solutions. We Build the Capability to Scale Them.</h2>
        <p className="lede">
          We're not selling developers, AI models or individual technology services. We sell the ability to turn an enterprise challenge into a working, scalable business capability, and we stay accountable for it from Discover to Scale.
        </p>
        <div className="why">
          <div className="wy">
            <span>01</span>
            <div>
              <b>Business problem first, technology second</b>
              <p>We start from the outcome you need, then choose the technology. Outcome-led, not technology-led.</p>
            </div>
          </div>
          <div className="wy">
            <span>02</span>
            <div>
              <b>PoC-to-production ownership</b>
              <p>
                We own the hardest part of the journey: the gap between a promising experiment and a dependable production system.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>03</span>
            <div>
              <b>One partner across the entire AI stack</b>
              <p>
                AI, data, engineering, cloud, security, governance and automation, delivered as one integrated team instead of fragmented services.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>04</span>
            <div>
              <b>AI and data foundation together</b>
              <p>
                We build the data engineering, knowledge layers, governance and security that AI depends on, not just the AI application on top.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>05</span>
            <div>
              <b>Enterprise-grade by design</b>
              <p>
                Security, scalability, reliability, governance, observability, integration and cost control are designed in from day one.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>06</span>
            <div>
              <b>From one use case to an enterprise AI operating model</b>
              <p>
                Once the first use case proves value, we help you build the architecture, governance, reusable components and engineering practices to scale AI across functions: from AI experiments, to repeatable AI capability, to an AI-enabled enterprise.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ResultsSection() {
  return (
    <section className="band " id="results">
      <div className="in">
        <div className="eyebrow">Client results</div>
        <h2>Enterprise AI in production</h2>
        <div className="rcs">
          <div className="rc">
            <span className="rc-s">Sample · replace</span>
            <span className="rc-i"><span className="ph">[Industry]</span>{" · "}<span className="ph">[use case]</span></span>
            <b><span className="ph">{"[Headline result, e.g. "}<span className="ph">[x]</span>% faster]</span></b>
            <p><span className="ph">[What we built]</span></p>
            <div className="rc-m"><div><b>[x]%</b><small>[metric]</small></div><div><b>[x]</b><small>[metric]</small></div></div>
            <span className="go">Read the case study →</span>
          </div>
          <div className="rc">
            <span className="rc-s">Sample · replace</span>
            <span className="rc-i"><span className="ph">[Industry]</span>{" · "}<span className="ph">[use case]</span></span>
            <b><span className="ph">{"[Headline result, e.g. "}<span className="ph">[x]</span>% faster]</span></b>
            <p><span className="ph">[What we built]</span></p>
            <div className="rc-m"><div><b>[x]%</b><small>[metric]</small></div><div><b>[x]</b><small>[metric]</small></div></div>
            <span className="go">Read the case study →</span>
          </div>
          <div className="rc">
            <span className="rc-s">Sample · replace</span>
            <span className="rc-i"><span className="ph">[Industry]</span>{" · "}<span className="ph">[use case]</span></span>
            <b><span className="ph">{"[Headline result, e.g. "}<span className="ph">[x]</span>% faster]</span></b>
            <p><span className="ph">[What we built]</span></p>
            <div className="rc-m"><div><b>[x]%</b><small>[metric]</small></div><div><b>[x]</b><small>[metric]</small></div></div>
            <span className="go">Read the case study →</span>
          </div>
        </div>
        <p className="fnote">Placeholder cards. Replace with approved client case studies.</p>
      </div>
    </section>
  );
}

export function EngageSection() {
  return (
    <section className="band soft" id="engage">
      <div className="in">
        <div className="eyebrow">Engagement models</div>
        <h2>Ways to work with us</h2>
        <div className="ens" style={{ "--c": "4" } as CSSProperties}>
          <div className="en on">
            <span className="en-h">{"Fixed scope, "}<span className="ph">[3–4]</span>{" weeks"}</span>
            <b>AI Opportunity Assessment</b>
            <p>Deciding where AI fits and what to do first</p>
          </div>
          <div className="en">
            <span className="en-h">Fixed outcome, milestone billing</span>
            <b>Use-case delivery</b>
            <p>Taking a prioritized use case from Architect to Deploy</p>
          </div>
          <div className="en">
            <span className="en-h">Roadmap-based, quarterly planning</span>
            <b>Enterprise AI program</b>
            <p>Several use cases on shared foundations</p>
          </div>
          <div className="en">
            <span className="en-h">Monthly retainer with SLAs</span>
            <b>Managed AI operations</b>
            <p>Running, governing and scaling live AI</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function QuestionsSection() {
  return (
    <section className="band " id="questions">
      <div className="in">
        <div className="eyebrow">Questions buyers ask</div>
        <h2>Enterprise AI Solutions: what buyers ask us</h2>
        <div className="qs">
          <div className="qcol">
            <details className="q" open>
              <summary>What are enterprise AI solutions?</summary>
              <p>
                Enterprise AI solutions are AI systems built to run inside a large organization's operations: connected to its data and core systems, secure, compliant, monitored and scalable across teams. They are designed around specific business processes and measured against business outcomes such as cost, revenue, speed and risk.
              </p>
            </details>
            <details className="q">
              <summary>How do we decide which AI use cases to start with?</summary>
              <p>
                We score each candidate use case on business value, technical feasibility, data readiness and risk, then build business cases for the strongest. The best first use case delivers measurable value quickly and builds foundations, such as data pipelines and governance, that later use cases can reuse.
              </p>
            </details>
            <details className="q">
              <summary>What is the MoogleLabs Enterprise Lifecycle?</summary>
              <p>
                It is our seven-stage method: Discover, Strategize, Architect, Build, Deploy, Govern and Scale. Each stage ends with a deliverable and a decision gate, so investment follows evidence. Governance runs across every stage, and you can start at whichever stage matches your situation.
              </p>
            </details>
            <details className="q">
              <summary>What is an enterprise AI knowledge layer?</summary>
              <p>
                A knowledge layer connects your fragmented data (databases, documents, email, tickets and business applications) into one governed, searchable foundation for AI. It keeps source permissions, tracks lineage and serves accurate, cited information to copilots, agents and analytics, so each new AI use case doesn't rebuild its own data plumbing.
              </p>
            </details>
            <details className="q">
              <summary>Should we build or buy enterprise AI?</summary>
              <p>
                Usually both. Off-the-shelf tools suit common tasks such as meeting notes or writing help. Processes that differentiate your business, or that need deep integration and full data control, are better built or customized. We assess each use case and recommend build, buy or hybrid with no bias toward building.
              </p>
            </details>
          </div>
          <div className="qcol">
            <details className="q">
              <summary>How long does an enterprise AI program take?</summary>
              <p>
                {"An AI Opportunity Assessment takes "}
                <span className="ph">[3–4]</span>
                {" weeks. A first prioritized use case typically reaches production in "}
                <span className="ph">[3–6]</span>
                {" months, depending on data readiness and integrations. Later use cases move faster because they reuse the architecture, data foundation and governance built for the first."}
              </p>
            </details>
            <details className="q">
              <summary>How do you keep enterprise AI secure and compliant?</summary>
              <p>
                Security and compliance are designed in from Discover, not added at launch. We apply access controls, privacy protection, guardrails, evaluation and audit trails at every stage, mapped to the frameworks that apply to you, such as GDPR, HIPAA, SOC 2 or the EU AI Act.
              </p>
            </details>
            <details className="q">
              <summary>Do we need to replace our existing systems or data platforms?</summary>
              <p>
                No. We build on your existing cloud, data platforms and business applications wherever they meet your needs, and integrate AI into the systems your teams already use. Where modernization is needed, we phase it alongside AI delivery rather than as a separate, up-front project.
              </p>
            </details>
            <details className="q">
              <summary>How do you measure the ROI of enterprise AI?</summary>
              <p>
                Every use case gets success metrics and a baseline before build, for example cost per transaction, cycle time, error rate or revenue per customer. We track them after go-live and report them alongside quality, cost and risk, so each new investment is decided on measured results.
              </p>
            </details>
            <details className="q">
              <summary>Can you help us scale beyond the first use case?</summary>
              <p>
                Yes, that is the point of the lifecycle's Scale stage. We help you set up the reusable platform, governance model, engineering practices and, where useful, an AI Center of Excellence, so you move from isolated AI experiments to a repeatable AI capability across the enterprise.
              </p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BandSection() {
  return (
    <section className="band" style={{ paddingTop: "8px", paddingBottom: "40px" }}>
      <div className="in">
        <div className="eyebrow">Related solutions</div>
        <div className="rel">
          <a className="rl" href="/ai-implementation-services">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 19c2-6 6-11 14-14-1 7-5 12-11 14zM5 19l4-4" /></svg>
            </span>
            <span><b>AI-to-Production</b><small>Take AI from pilot to secure production</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/data-engineering-services">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
              </svg>
            </span>
            <span><b>AI-Ready Data Foundation</b><small>Data platforms and pipelines for AI</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/agentic-ai">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <span><b>Agentic Operations</b><small>AI agents that run real workflows</small></span>
            <span className="a">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function TalkSection() {
  return (
    <section className="band" id="talk" style={{ paddingTop: "24px" }}>
      <div className="in cta">
        {" "}
        <div>
          <div className="eyebrow">Let's talk</div>
          <h2>Find where AI will create the most value.</h2>
          <p className="lede">
            {"In "}
            <span className="ph">[3–4]</span>
            {" weeks we map your opportunities, build the top business cases and give you a roadmap you can fund."}
          </p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Your opportunity map and top 3 business cases
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Where your data and platforms stand today
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A 90-day plan and 12-month roadmap
            </li>
          </ul>
        </div>
        {" "}
        <form id="f" noValidate>
          {" "}
          <div className="fl">
            <label htmlFor="idea">What would you like AI to do for your business?</label>
            <textarea id="idea" placeholder="e.g. We want one place where staff can get answers from our policies, contracts and customer records." />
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
            <button className="btn" type="submit">Book an AI Opportunity Assessment →</button>
            <small>{"We reply within "}<span className="ph">[one business day]</span>. NDA available on request.</small>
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
