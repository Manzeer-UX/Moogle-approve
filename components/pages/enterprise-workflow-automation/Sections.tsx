import type { CSSProperties } from "react";

export function TopSection() {
  return (
    <section className="band ohero" id="top">
      <div className="in">
        {" "}
        <div>
          {" "}
          <div className="crumb"><a href="/">Home</a><span>/</span><span>Solutions</span><span>/</span><b>Workflow Automation</b></div>
          {" "}
          <div className="eyebrow" style={{ marginTop: "22px" }}>WORKFLOW AUTOMATION</div>
          {" "}
          <h1 style={{ marginTop: "12px" }}>
            {"Enterprise Workflow Automation That Runs Whole Processes, "}
            <span className="grad">Not Just Tasks</span>
          </h1>
          {" "}
          <p className="lede">
            We automate workflows end to end across your systems, combining integration, document AI, business rules, RPA and AI agents, so work flows from intake to outcome and your people handle only the exceptions that need them.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Book an Automation Discovery Sprint →</a>
            <a className="btn light" href="#s5">See how it works ↓</a>
          </div>
          {" "}
          <p className="micro">We map one process and show you what can be automated, how, and what it's worth.</p>
          {" "}
          <div className="trust">
            <span><span className="ph">[number]</span>{" processes automated"}</span>
            <span><span className="ph">[UiPath / Power Automate / ServiceNow]</span></span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="con" aria-label="Workflow · order to invoice example">
          {" "}
          <div className="con-c"><i /><i /><i /><span>flows.yourcompany.com</span><em>Live</em></div>
          {" "}
          <div className="con-b">
            <div className="con-h"><b>Workflow · order to invoice</b><span className="pill p-ok">Running</span></div>
            {" "}
            <div className="rows">
              <div className="row ok"><i>✓</i>Order received by email<em>auto</em></div>
              <div className="row ok"><i>✓</i>Checked and enriched by AI<em>1.1s</em></div>
              <div className="row ok"><i>✓</i>ERP and CRM updated<em>2 systems</em></div>
              <div className="row wn"><i>!</i>Price mismatch sent to [team]<em>exception</em></div>
            </div>
            <div className="kp">
              <div><span>Automated end to end</span><b>[x]%</b></div>
              <div><span>Cycle time</span><b>▼[x]%</b></div>
              <div><span>Hours saved</span><b>[x]/wk</b></div>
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
        <div className="prose">
          <div>
            <div className="eyebrow">The hidden cost of manual work</div>
            <h2>Manual Work Is Slowing Your Business Down</h2>
          </div>
          <div>
            <p className="lede">
              Every day, skilled people copy data from emails into systems, chase missing documents, check the same rules by hand and pass work between teams by spreadsheet. Each handoff adds delay and risk of error. Customers wait, backlogs grow and costs rise with every extra case.
            </p>
            <p className="lede">
              Earlier automation often made it only part of the way. Scripts and bots handle one task but break when a screen changes, and they can't read a messy document or make a judgment call, so people still sit in the middle.
            </p>
            <p className="keyl" style={{ marginTop: "22px" }}>The goal isn't more bots. It's processes that run themselves, with people in control.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S3Section() {
  return (
    <section className="band soft" id="s3">
      <div className="in">
        <div className="eyebrow">What is enterprise workflow automation?</div>
        <h2>What Is Enterprise Workflow Automation?</h2>
        <div className="tbl-w">
          <table className="tbl">
            <thead><tr><th>Step type</th><th>Best tool</th><th>Example</th></tr></thead>
            <tbody>
              <tr>
                <th scope="row">Moving data between systems</th>
                <td>API integration and workflow orchestration</td>
                <td>Create a customer in ERP when a deal closes in CRM</td>
              </tr>
              <tr>
                <th scope="row">Reading documents and emails</th>
                <td>Intelligent document processing (IDP)</td>
                <td>Extract fields from invoices, claims and contracts</td>
              </tr>
              <tr>
                <th scope="row">Clear, stable rules</th>
                <td>Business rules engines</td>
                <td>Approve expenses under a set limit automatically</td>
              </tr>
              <tr>
                <th scope="row">Old systems with no API</th>
                <td>RPA</td>
                <td>Enter data into a legacy mainframe screen</td>
              </tr>
              <tr>
                <th scope="row">Predictions and scoring</th>
                <td>Machine learning models</td>
                <td>Flag likely fraud or late payment</td>
              </tr>
              <tr>
                <th scope="row">Judgment across many steps</th>
                <td>AI agents</td>
                <td>Investigate a mismatch and resolve or escalate it</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="close">Most real processes need four or five of these working together. That's what we design.</p>
      </div>
    </section>
  );
}

export function S4Section() {
  return (
    <section className="band " id="s4">
      <div className="in">
        <div className="eyebrow">Workflow automation services</div>
        <h2>Our Workflow Automation Services</h2>
        <div className="caps" style={{ "--cols": "4" } as CSSProperties}>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" /></svg>
            </span>
            <b>Process discovery and automation roadmap</b>
            <p>
              We map how work really flows, using interviews and process-mining data, then rank automation opportunities by value and effort.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5" /></svg>
            </span>
            <b>Workflow orchestration and integration</b>
            <p>
              Event-driven workflows and APIs that connect ERP, CRM, HR, finance and service platforms so work moves without re-keying.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" /></svg></span>
            <b>Intelligent document processing (IDP)</b>
            <p>
              OCR plus AI to read, classify and extract data from invoices, claims, forms, contracts and emails, with confidence scores and human review for low-confidence cases.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 6h5v4H5zM14 14h5v4h-5zM7.5 10v4a2 2 0 0 0 2 2H14" /></svg>
            </span>
            <b>Decision automation</b>
            <p>
              Business rules and ML models for routing, approvals, risk scoring and fraud checks, applied consistently and logged.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <b>RPA and RPA modernization</b>
            <p>
              Bots for legacy systems with no API, plus fixing or replacing brittle existing bots with API-based automation and AI.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" /></svg></span>
            <b>AI agents for exceptions</b>
            <p>Agents that investigate and resolve the cases rules can't handle, within set permissions.</p>
            <a className="go" href="/agentic-ai">Agentic Operations →</a>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z" /></svg></span>
            <b>Conversational workflows</b>
            <p>
              Chat and voice assistants that let employees and customers start and track workflows in plain language.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg></span>
            <b>Low-code workflow apps</b>
            <p>
              Approval apps, forms and case-management screens built quickly on your low-code platform, with proper engineering and governance behind them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S5Section() {
  return (
    <section className="band soft" id="s5">
      <div className="in">
        <div className="eyebrow">How we automate a workflow end to end</div>
        <h2>How an Automated Workflow Runs, End to End</h2>
        <p className="lede">Take an everyday example: supplier invoices arriving by email.</p>
        <div className="fl6s" style={{ "--c": "6" } as CSSProperties}>
          <div className="fl6">
            <span>01</span>
            <b>Capture</b>
            <p>The invoice arrives by email, portal or EDI and is picked up automatically.</p>
          </div>
          <div className="fl6">
            <span>02</span>
            <b>Understand</b>
            <p>Document AI reads it and extracts supplier, amounts, PO number and line items.</p>
          </div>
          <div className="fl6">
            <span>03</span>
            <b>Decide</b>
            <p>Rules and models match it to the PO and receipt and check for duplicates and fraud signals.</p>
          </div>
          <div className="fl6">
            <span>04</span>
            <b>Act</b>
            <p>
              Matched invoices are posted to the ERP and scheduled for payment, through APIs or RPA where no API exists.
            </p>
          </div>
          <div className="fl6 ex">
            <span>05</span>
            <b>Handle exceptions</b>
            <p>
              Mismatches go to an AI agent that investigates and resolves what it can; the rest go to the right person with all context attached.
            </p>
          </div>
          <div className="fl6">
            <span>06</span>
            <b>Measure</b>
            <p>Every case is logged, so cycle time, touchless rate and exceptions are visible on a live dashboard.</p>
          </div>
        </div>
        <div className="fl6l">
          <span className="a">Straight-through path</span>
          <span className="b">Exception path: AI agent first, then a person</span>
        </div>
      </div>
    </section>
  );
}

export function S6Section() {
  return (
    <section className="band " id="s6">
      <div className="in">
        <div className="eyebrow">Use cases by function</div>
        <h2>Workflows We Automate</h2>
        <div className="ucs">
          <div className="uc">
            <b>Finance: procure-to-pay and order-to-cash</b>
            <p>Invoice capture and matching, payment runs, collections and reconciliation.</p>
            <div className="mv"><small>Moves</small>touchless invoice rate, days sales outstanding.</div>
          </div>
          <div className="uc">
            <b>Insurance and healthcare: claims and prior authorization</b>
            <p>Intake, document extraction, eligibility checks, routing and decision support.</p>
            <div className="mv"><small>Moves</small>claims cycle time, cost per claim.</div>
          </div>
          <div className="uc">
            <b>Banking and fintech: onboarding and KYC</b>
            <p>Document collection and verification, screening, account setup and follow-ups.</p>
            <div className="mv"><small>Moves</small>time to onboard, drop-off.</div>
          </div>
          <div className="uc">
            <b>HR: hire-to-retire</b>
            <p>Offers, onboarding, access provisioning, changes and exits across HR and IT systems.</p>
            <div className="mv"><small>Moves</small>time to productivity, manual tickets.</div>
          </div>
          <div className="uc">
            <b>Customer service: case and request handling</b>
            <p>Email and chat triage, account updates, refunds and status updates.</p>
            <div className="mv"><small>Moves</small>first-contact resolution, backlog.</div>
          </div>
          <div className="uc">
            <b>Supply chain: orders and exceptions</b>
            <p>Order entry, shipment tracking, delay alerts and re-planning.</p>
            <div className="mv"><small>Moves</small>on-time delivery, manual touches per order.</div>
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
        <div className="eyebrow">Choosing what to automate</div>
        <h2>Automate What Matters Most First</h2>
        <p className="lede">
          Not every process should be automated, and not every step the same way. We score each candidate before building anything.
        </p>
        <div className="caps" style={{ "--cols": "5" } as CSSProperties}>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>Volume and time spent</b>
            <p>How many cases, how many hours.</p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" /></svg></span>
            <b>Variability</b>
            <p>How many exceptions, how many document formats.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5" /></svg>
            </span>
            <b>Systems involved</b>
            <p>APIs available or legacy screens.</p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg></span>
            <b>Risk and compliance</b>
            <p>What needs human approval or an audit trail.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6" /></svg>
            </span>
            <b>Business value</b>
            <p>Cost, speed, error reduction and customer impact.</p>
          </div>
        </div>
        <p className="close">
          The result is a ranked roadmap: quick wins first, then the processes that transform how the business runs.
        </p>
      </div>
    </section>
  );
}

export function S8Section() {
  return (
    <section className="band " id="s8">
      <div className="in">
        <div className="prose">
          <div>
            <div className="eyebrow">Governance and automation CoE</div>
            <h2>Automation That Stays Under Control</h2>
          </div>
          <div>
            <p className="lede">
              Every automation we build has an owner, documented logic, version control, monitoring and an audit trail. For organizations scaling automation, we help set up an automation Center of Excellence: standards, reusable components, a pipeline of opportunities and a way to measure value across the portfolio.
            </p>
            <a className="go" href="/ai-security-governance">{"AI Security & Governance →"}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S9Section() {
  return (
    <section className="band offer-s" id="s9">
      <div className="in">
        <div className="offer">
          <div className="of-l">
            <div className="eyebrow">Where to start</div>
            <h2>Start With an Automation Discovery Sprint</h2>
            <p className="lede">
              {"In "}
              <span className="ph">[3–4]</span>
              {" weeks, we map one priority process, design the automation, and prove it on a slice of real work."}
            </p>
            {" "}
            <a className="btn" href="#talk">Book an Automation Discovery Sprint →</a>
          </div>
          {" "}
          <div className="of-r">
            <div className="ofk">What you get</div>
            <ul className="ofl">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Process map.</b>
                  {" How the work really flows today, with time, volumes, handoffs and exceptions."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Automation design.</b>
                  {" Which tool fits each step (integration, IDP, rules, RPA, agents) and why."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Business case.</b>
                  {" Expected touchless rate, cycle-time reduction and cost savings, with a baseline."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Working pilot.</b>{" One part of the workflow automated on real cases."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Roadmap.</b>{" The next processes to automate, ranked by value and effort."}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowSection() {
  return (
    <section className="band " id="how">
      <div className="in">
        <div className="eyebrow">Delivery process</div>
        <h2>Our Approach to Enterprise Workflow Automation</h2>
        <div className="tline">
          <div className="tl">
            <div className="tl-n"><span>01</span></div>
            <div className="tl-b"><b>Collaborative discovery</b><p>Map current workflows with the people who run them.</p></div>
            <div className="tl-d"><small>You get</small>Current-state process map</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>02</span></div>
            <div className="tl-b"><b>Opportunity identification</b><p>Score steps for automation and set measurable KPIs.</p></div>
            <div className="tl-d"><small>You get</small>Ranked opportunity list and baseline</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>03</span></div>
            <div className="tl-b">
              <b>Technology selection</b>
              <p>Choose the best-fit tools for each step within your existing platforms.</p>
            </div>
            <div className="tl-d"><small>You get</small>Solution design</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>04</span></div>
            <div className="tl-b"><b>Design and prototyping</b><p>Build quickly, often on low-code or your workflow platform.</p></div>
            <div className="tl-d"><small>You get</small>Working prototype</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>05</span></div>
            <div className="tl-b"><b>Pilot and user feedback</b><p>Run on real cases with the team, measure and refine.</p></div>
            <div className="tl-d"><small>You get</small>Pilot results against KPIs</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>06</span></div>
            <div className="tl-b"><b>Full-scale rollout</b><p>Deploy across teams and locations with training and support.</p></div>
            <div className="tl-d"><small>You get</small>Live automation and runbooks</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>07</span></div>
            <div className="tl-b">
              <b>Continuous optimization</b>
              <p>Monitor touchless rate, exceptions and cycle time; improve and extend.</p>
            </div>
            <div className="tl-d"><small>You get</small>Monthly automation performance report</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S11Section() {
  return (
    <section className="band soft" id="s11">
      <div className="in">
        <div className="eyebrow">Technology stack</div>
        <h2>Automation Platforms and Tools We Work With</h2>
        <div className="tgs">
          <div className="tg">
            <b>Workflow and BPM</b>
            <div className="chips">
              <span className="">ServiceNow</span>
              <span className="">Pega</span>
              <span className="">Camunda</span>
              <span className="">Appian</span>
              <span className="">Temporal</span>
            </div>
          </div>
          <div className="tg">
            <b>Low-code</b>
            <div className="chips">
              <span className="">Microsoft Power Platform</span>
              <span className="">OutSystems</span>
              <span className="">Mendix</span>
            </div>
          </div>
          <div className="tg">
            <b>RPA</b>
            <div className="chips">
              <span className="">UiPath</span>
              <span className="">Automation Anywhere</span>
              <span className="">Power Automate Desktop</span>
            </div>
          </div>
          <div className="tg">
            <b>Integration</b>
            <div className="chips">
              <span className="">MuleSoft</span>
              <span className="">Boomi</span>
              <span className="">Azure Logic Apps</span>
              <span className="">n8n</span>
              <span className="">REST and event APIs</span>
            </div>
          </div>
          <div className="tg">
            <b>Document AI</b>
            <div className="chips">
              <span className="">Azure AI Document Intelligence</span>
              <span className="">AWS Textract</span>
              <span className="">Google Document AI</span>
              <span className="">ABBYY</span>
            </div>
          </div>
          <div className="tg">
            <b>Process mining</b>
            <div className="chips">
              <span className="">Celonis</span>
              <span className="">UiPath Process Mining</span>
              <span className="">Power Automate Process Mining</span>
            </div>
          </div>
          <div className="tg">
            <b>AI and agents</b>
            <div className="chips">
              <span className="">LLMs via Azure OpenAI</span>
              <span className="">AWS Bedrock</span>
              <span className="">Google Vertex AI</span>
              <span className="">LangGraph</span>
              <span className="">MCP</span>
            </div>
          </div>
        </div>
        <p className="fnote">Shown as examples. We build on the platforms you already use.</p>
      </div>
    </section>
  );
}

export function S12Section() {
  return (
    <section className="band dark" id="s12">
      <div className="in">
        <div className="eyebrow">Why MoogleLabs</div>
        <h2>Why MoogleLabs for Workflow Automation</h2>
        <div className="why">
          <div className="wy">
            <span>01</span>
            <div>
              <b>Process first, tool second</b>
              <p>
                We design around your process and pick the right automation for each step, with no attachment to one vendor.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>02</span>
            <div><b>End to end, across systems</b><p>We automate from intake to outcome, not isolated tasks.</p></div>
          </div>
          <div className="wy">
            <span>03</span>
            <div>
              <b>AI where it adds value</b>
              <p>
                Document AI, decision models and agents take on the messy, judgment-heavy steps that broke earlier automation.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>04</span>
            <div>
              <b>Built to last</b>
              <p>API-first design and proper engineering, so automations don't break with every screen change.</p>
            </div>
          </div>
          <div className="wy">
            <span>05</span>
            <div><b>Measured and governed</b><p>Every automation has an owner, KPIs and an audit trail.</p></div>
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
        <h2>Processes, before and after</h2>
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
            <b>Automation Discovery Sprint</b>
            <p>Proving value on one process</p>
          </div>
          <div className="en">
            <span className="en-h">Milestone-based</span>
            <b>Process automation delivery</b>
            <p>Automating a prioritized process end to end</p>
          </div>
          <div className="en">
            <span className="en-h">Roadmap-based, quarterly planning</span>
            <b>Automation program and CoE</b>
            <p>Scaling automation across the business</p>
          </div>
          <div className="en">
            <span className="en-h">Monthly service with SLAs</span>
            <b>Managed automation</b>
            <p>Running, monitoring and improving automations</p>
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
        <h2>Enterprise Workflow Automation: what buyers ask us</h2>
        <div className="qs">
          <div className="qcol">
            <details className="q" open>
              <summary>What is enterprise workflow automation?</summary>
              <p>
                Enterprise workflow automation uses software to run business processes from start to finish across systems and teams: capturing inputs, applying rules and decisions, updating systems and routing exceptions to people. Modern approaches combine integration, document AI, rules, RPA and AI agents, each used where it fits best.
              </p>
            </details>
            <details className="q">
              <summary>What is the difference between RPA and AI agents?</summary>
              <p>
                RPA follows fixed, step-by-step scripts and works best for stable, rule-based tasks, often on legacy screens. AI agents can read unstructured information, reason about exceptions and choose their next step. Most processes benefit from both: RPA or APIs for the predictable steps, agents for the judgment calls.
              </p>
            </details>
            <details className="q">
              <summary>What is hyperautomation?</summary>
              <p>
                Hyperautomation is the coordinated use of several automation technologies (workflow orchestration, integration, RPA, document AI, machine learning and AI agents) to automate as much of a business process as is sensible, with governance and measurement across all of them.
              </p>
            </details>
            <details className="q">
              <summary>Which processes are best to automate first?</summary>
              <p>
                High-volume, repetitive processes with clear outcomes and measurable cost or delay, such as invoice processing, onboarding or service requests. We score candidates on volume, variability, systems, risk and value, and usually start with one that pays back quickly and builds reusable components.
              </p>
            </details>
            <details className="q">
              <summary>Will automation work with our existing systems?</summary>
              <p>
                Yes. We connect through APIs and integration platforms where available, use RPA for legacy systems without APIs, and build on the workflow, RPA or low-code platforms you already own where they fit.
              </p>
            </details>
          </div>
          <div className="qcol">
            <details className="q">
              <summary>Our RPA bots keep breaking. Can you help?</summary>
              <p>
                Yes. We assess existing bots, fix the most valuable ones, and replace fragile screen-based steps with API integrations, document AI or agents where that's more robust, reducing maintenance and raising the share of cases handled end to end.
              </p>
            </details>
            <details className="q">
              <summary>How do you calculate automation ROI?</summary>
              <p>
                We measure the baseline (volume, handling time, error and rework rates, cycle time) before building, then track the same metrics after go-live, along with run costs. ROI combines hours released, faster cycle times, fewer errors and better customer outcomes.
              </p>
            </details>
            <details className="q">
              <summary>How long does it take to automate a process?</summary>
              <p>
                {"The Automation Discovery Sprint takes "}
                <span className="ph">[3–4]</span>
                {" weeks, including a working pilot. A full end-to-end process typically goes live in "}
                <span className="ph">[8–16]</span>
                {" weeks depending on systems and exceptions. Later processes are faster because integrations and components are reused."}
              </p>
            </details>
            <details className="q">
              <summary>How do you keep automated processes secure and compliant?</summary>
              <p>
                Automations run with least-privilege service accounts, store credentials securely, log every action and keep humans in the loop for approvals that need them. Governance gives each automation an owner, documentation and an audit trail.
              </p>
            </details>
            <details className="q">
              <summary>What support do you provide after go-live?</summary>
              <p>
                We monitor automations, handle failures and changes in connected systems, report on touchless rate, exceptions and cycle time, and keep improving and extending the workflows, under an agreed managed service.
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
          <a className="rl" href="/agentic-ai">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <span><b>Agentic Operations</b><small>AI agents that run real workflows</small></span>
            <span className="a">→</span>
          </a>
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
          <h2>Automate the Whole Workflow, Not Just the Tasks</h2>
          <p className="lede">
            Tell us which process takes the most manual effort. We'll map it, show you what can be automated and what it's worth, and prove it on real cases.
          </p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              What can be automated, and how
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              What it's worth, against a baseline
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A working pilot on real cases
            </li>
          </ul>
        </div>
        {" "}
        <form id="f" noValidate>
          {" "}
          <div className="fl">
            <label htmlFor="idea">Tell Us About Your Process</label>
            <textarea id="idea" placeholder="e.g. Purchase approvals go back and forth by email and take a week." />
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
            <button className="btn" type="submit">Book an Automation Discovery Sprint →</button>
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
