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
            <b>{"AI Security & Governance"}</b>
          </div>
          {" "}
          <div className="eyebrow" style={{ marginTop: "22px" }}>{"AI SECURITY, AI GOVERNANCE & DATA GOVERNANCE"}</div>
          {" "}
          <h1 style={{ marginTop: "12px" }}>
            {"AI Security & Governance Services: "}
            <span className="grad">Secure, Compliant, Controllable AI</span>
          </h1>
          {" "}
          <p className="lede">
            We govern the data that feeds your AI, secure the models and agents that use it, and produce the evidence regulators and auditors ask for, so you can scale AI with confidence instead of caution.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">{"Get an AI Risk & Compliance Assessment →"}</a>
            <a className="btn light" href="#s4">See our three layers of trust ↓</a>
          </div>
          {" "}
          <p className="micro">A confidential review of your AI use, data and controls against the frameworks you answer to.</p>
          {" "}
          <div className="trust">
            <span>Mapped to EU AI Act, ISO/IEC 42001, NIST AI RMF, GDPR</span>
            <span><span className="ph">[Certifications MoogleLabs holds, e.g. ISO 27001]</span></span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="con" aria-label="AI risk register example">
          {" "}
          <div className="con-c"><i /><i /><i /><span>governance.yourcompany.com</span><em>Live</em></div>
          {" "}
          <div className="con-b">
            <div className="con-h">
              <b>AI risk register</b>
              <span className="pill p-wn"><span className="ph">[2]</span>{" need action"}</span>
            </div>
            {" "}
            <div className="rows">
              <div className="row ok"><i>✓</i>Customer assistant · limited risk<em>controls live</em></div>
              <div className="row wn"><i>!</i>Claims triage agent · high risk<em>approval pending</em></div>
              <div className="row bd"><i>✕</i>Shadow AI · [3] tools found<em>review</em></div>
              <div className="row ok"><i>✓</i>Evidence pack · EU AI Act<em>[92]% ready</em></div>
            </div>
            <div className="kp">
              <div><span>AI systems</span><b>[18]</b></div>
              <div><span>Controls live</span><b>[64]</b></div>
              <div><span>Audit-ready</span><b>[92]%</b></div>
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
    <section className="band dark" id="s2">
      <div className="in">
        <div className="eyebrow">Why now</div>
        <h2>AI Is Moving Faster Than Its Controls</h2>
        <div className="sts-g">
          <div>
            <p>
              AI adoption is outpacing security and governance. In IBM's 2025 Cost of a Data Breach report, 13% of organizations reported breaches of AI models or applications, and 97% of those lacked proper AI access controls. One in five reported a breach due to shadow AI, and high levels of shadow AI added an average of $670,000 to breach costs. (IBM, July 2025)
            </p>
            <p>
              Regulation is arriving too. Under the EU AI Act, transparency obligations have applied since 2 August 2026, and after the 2026 Digital Omnibus amendment, obligations for high-risk AI systems apply from 2 December 2027 (2 August 2028 for AI built into regulated products). (DLA Piper; Sidley)
            </p>
          </div>
          <div className="sts">
            <div className="st">
              <b>13%</b>
              <span>of organizations reported breaches of AI models or applications</span>
              <small>IBM, 2025</small>
            </div>
            <div className="st"><b>97%</b><span>of those lacked proper AI access controls</span><small>IBM, 2025</small></div>
            <div className="st"><b>$670K</b><span>added to breach costs by high levels of shadow AI</span><small>IBM, 2025</small></div>
          </div>
        </div>
        <p className="keyl">
          The delay is time to prepare, not a reason to wait. Companies that build governance in now will ship AI faster later.
        </p>
        <p className="fnote">This page summarizes regulations for general information and is not legal advice.</p>
      </div>
    </section>
  );
}

export function S3Section() {
  return (
    <section className="band soft" id="s3">
      <div className="in">
        <div className="eyebrow">Warning signs</div>
        <h2>Can You Answer These Questions About Your AI?</h2>
        <div className="sgs">
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>Which AI tools are our people using, and with what data?</blockquote>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>Could our AI assistant show someone data they're not allowed to see?</blockquote>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>Where did the data that trained or grounds our models come from?</blockquote>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>Have we tested our AI for prompt injection and data leakage?</blockquote>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>Which of our AI systems count as high-risk under the EU AI Act?</blockquote>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>If an auditor asked tomorrow, could we show the evidence?</blockquote>
          </figure>
        </div>
        <div className="inl"><span>{"If any answer is \"not sure\", start with an AI Risk & Compliance Assessment"}</span></div>
      </div>
    </section>
  );
}

export function S4Section() {
  return (
    <section className="band " id="s4">
      <div className="in">
        <div className="eyebrow">Three layers of trust</div>
        <h2>Three Layers of Trust for Enterprise AI</h2>
        <p className="lede">
          Trustworthy AI needs three things to be true at once. The data feeding it is governed. The AI itself is secure. And you can prove both to anyone who asks. We deliver all three as one program, so nothing falls between your data, security and compliance teams.
        </p>
        <div className="trust3">
          <a className="tl3" href="#s5">
            <span>Layer 1</span>
            <b>Data governance</b>
            <p>The data feeding your AI is owned, accurate, traceable and protected.</p>
            <em>→</em>
          </a>
          <a className="tl3" href="#s6">
            <span>Layer 2</span>
            <b>AI security</b>
            <p>Models, agents and data in use are protected from attack and leakage.</p>
            <em>→</em>
          </a>
          <a className="tl3 hl" href="#s7">
            <span>Layer 3</span>
            <b>Governance and proof</b>
            <p>Policy, risk and evidence you can show auditors and regulators.</p>
            <em>→</em>
          </a>
        </div>
      </div>
    </section>
  );
}

export function S5Section() {
  return (
    <section className="band soft" id="s5">
      <div className="in">
        <div className="eyebrow">{"Data governance & intelligence"}</div>
        <h2>Data Governance Services: Trusted Data for Trusted AI</h2>
        <p className="lede">
          AI inherits every flaw in the data behind it. We put the ownership, quality, lineage, privacy and access controls in place so your data is fit for AI, and you can prove it.
        </p>
        <div className="caps" style={{ "--cols": "3" } as CSSProperties}>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></svg></span>
            <b>Data catalog and business glossary</b>
            <p>One searchable inventory of your data, with clear owners and agreed business definitions.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>Data lineage</b>
            <p>
              End-to-end tracing from source system to report, model or AI answer, so you can show where every output came from.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /></svg>
            </span>
            <b>Data quality management</b>
            <p>
              Quality rules, scorecards and owner-led remediation, monitored continuously rather than checked once a year.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" /></svg>
            </span>
            <b>Privacy and sensitive-data discovery</b>
            <p>
              Automatic classification of PII and confidential data, with masking, retention and consent rules applied in the platform.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg></span>
            <b>Access governance</b>
            <p>
              Role- and attribute-based access that follows data into analytics and AI retrieval, so an AI assistant never shows people what they shouldn't see.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 6h5v4H5zM14 14h5v4h-5zM7.5 10v4a2 2 0 0 0 2 2H14" /></svg>
            </span>
            <b>Data governance operating model</b>
            <p>Roles, policies, councils and stewardship workflows that fit how your business actually works.</p>
          </div>
        </div>
        <p className="close">
          Engineering the platform behind this?
          <a className="go" href="/data-engineering-services">AI-Ready Data Foundation →</a>
        </p>
      </div>
    </section>
  );
}

export function S6Section() {
  return (
    <section className="band " id="s6">
      <div className="in">
        <div className="eyebrow">AI security</div>
        <h2>AI Security Services: Protect Models, Agents and Data in Use</h2>
        <p className="lede">
          AI brings new ways in for attackers and new ways for data to leak. We design and build the controls that close them, from the first prompt to the last tool call.
        </p>
        <div className="caps" style={{ "--cols": "3" } as CSSProperties}>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <b>AI threat modeling</b>
            <p>
              We map how each AI system could be attacked or misused (prompt injection, data leakage, model theft, insecure tool use) and design controls against each.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg></span>
            <b>Guardrails for inputs and outputs</b>
            <p>
              Filters for prompt injection, jailbreaks, toxic or off-policy content and sensitive data, applied before anything reaches a user or a system.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <b>Identity and permissions for AI and agents</b>
            <p>
              Least-privilege access for every model, agent and tool, tied to your identity provider, with approval steps for high-risk actions.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></svg></span>
            <b>Data leakage prevention</b>
            <p>
              PII redaction, secrets scanning and controls that stop confidential data flowing into public AI tools.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" /></svg>
            </span>
            <b>Shadow AI discovery and safe alternatives</b>
            <p>
              Find which AI tools are in use across the business, assess the risk and offer approved, governed options.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /></svg>
            </span>
            <b>AI security monitoring</b>
            <p>Logging, anomaly detection and alerts for misuse, plus incident response playbooks written for AI.</p>
          </div>
        </div>
        <p className="close">
          Need hands-on red teaming of your models?
          <a className="go" href="/ai-testing-services">AI Testing →</a>
        </p>
      </div>
    </section>
  );
}

export function S7Section() {
  return (
    <section className="band soft" id="s7">
      <div className="in">
        <div className="eyebrow">{"AI governance & compliance"}</div>
        <h2>AI Governance Services: Policy, Risk and Proof</h2>
        <p className="lede">
          Governance turns good intentions into a repeatable process: what AI you have, what risk it carries, who approved it, and how it is performing.
        </p>
        <div className="caps" style={{ "--cols": "3" } as CSSProperties}>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>AI inventory and risk classification</b>
            <p>
              A live register of every AI system and use case, classified by risk, including against the EU AI Act categories.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg></span>
            <b>AI policy and responsible AI principles</b>
            <p>Practical acceptable-use, development and procurement policies that people can follow.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 6h5v4H5zM14 14h5v4h-5zM7.5 10v4a2 2 0 0 0 2 2H14" /></svg>
            </span>
            <b>Approval workflows</b>
            <p>
              A clear path from idea to production with the right reviews at the right time, so compliant AI ships faster.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" /></svg></span>
            <b>Model documentation</b>
            <p>Model and system cards, data sheets and decision logs kept up to date automatically.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /></svg>
            </span>
            <b>Ongoing monitoring and review</b>
            <p>
              Performance, fairness and drift tracked in production, with scheduled reviews and owners for each system.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <b>Audit-ready evidence packs</b>
            <p>
              Evidence mapped to the frameworks you answer to, ready for auditors, regulators and customer security reviews.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PrismSection() {
  return (
    <section className="band prism-s" id="prism">
      <div className="in">
        <div className="prism">
          <div>
            <div className="eyebrow" style={{ color: "#f6b48f" }}>Built by MoogleLabs</div>
            <h2 style={{ color: "#fff" }}>PRISM AI: see and control every AI system</h2>
            {" "}
            <p className="lede">
              Our observability and evaluation platform traces every prompt, retrieval, model call and tool action, scores quality, flags risky outputs and keeps the evidence your auditors ask for.
            </p>
            {" "}
            <ul className="chk lt">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>Full trace of every request, step by step</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>Quality, safety and cost scored on live traffic</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>Prompt and model versions with audit trail</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>Runs in your own cloud environment</span>
              </li>
            </ul>
          </div>
          {" "}
          <div className="pr-card">
            <div className="pr-h"><span>PRISM AI · trace</span><em>Passed</em></div>
            {" "}
            <div className="pr-r"><span>Input guardrail</span><i style={{ "--w": "8%" } as CSSProperties} /><b>12 ms</b></div>
            <div className="pr-r"><span>Retrieve sources</span><i style={{ "--w": "22%" } as CSSProperties} /><b>140 ms</b></div>
            {" "}
            <div className="pr-r"><span>Model call</span><i style={{ "--w": "70%" } as CSSProperties} /><b>820 ms</b></div>
            <div className="pr-r"><span>Output check · PII</span><i style={{ "--w": "6%" } as CSSProperties} /><b>9 ms</b></div>
            {" "}
            <div className="pr-k">
              <div><small>Groundedness</small><b>[0.94]</b></div>
              <div><small>Policy</small><b>Passed</b></div>
              <div><small>Cost</small><b>$[0.004]</b></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S8Section() {
  return (
    <section className="band " id="s8">
      <div className="in">
        <div className="eyebrow">Frameworks we map to</div>
        <h2>Aligned With the Frameworks You Answer To</h2>
        <div className="tbl-w">
          <table className="tbl">
            <thead><tr><th>Framework</th><th>What it covers</th><th>How we help</th></tr></thead>
            <tbody>
              <tr>
                <th scope="row">EU AI Act</th>
                <td>Risk-based obligations for AI placed on the EU market</td>
                <td>Risk classification, documentation, transparency and oversight controls</td>
              </tr>
              <tr>
                <th scope="row">ISO/IEC 42001</th>
                <td>AI management system standard</td>
                <td>Gap assessment and building the management system toward certification</td>
              </tr>
              <tr>
                <th scope="row">NIST AI RMF</th>
                <td>Govern, map, measure, manage AI risk</td>
                <td>Risk framework design and control mapping</td>
              </tr>
              <tr>
                <th scope="row">OWASP Top 10 for LLM Applications</th>
                <td>Most critical LLM security risks</td>
                <td>Threat modeling and guardrail design against each risk</td>
              </tr>
              <tr>
                <th scope="row">GDPR and data privacy laws</th>
                <td>Lawful, minimal, secure processing of personal data</td>
                <td>Privacy-by-design, DPIAs, data minimization in AI</td>
              </tr>
              <tr>
                <th scope="row">HIPAA</th>
                <td>Protected health information</td>
                <td>PHI controls for AI in healthcare</td>
              </tr>
              <tr>
                <th scope="row">SOC 2</th>
                <td>Security and availability controls</td>
                <td>AI controls mapped into existing SOC 2 programs</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function S9Section() {
  return (
    <section className="band " id="s9">
      <div className="in">
        <div className="split">
          <div>
            <div className="eyebrow">Governance across the lifecycle</div>
            <h2>Governance That Runs Through Every Stage</h2>
            <p className="lede">
              MoogleLabs' continuous governance framework for AI generation, validation and adaptation. Instead of a one-time review at launch, it applies policy, testing and evidence at every stage of the lifecycle.
            </p>
          </div>
          <div>
            <ul className="chk">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Discover and Strategize.</b>
                  {" use cases risk-classified and policies set before anything is built."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Architect and Build.</b>{" security and privacy by design; guardrails and evaluation built in."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Deploy.</b>{" release gates check quality, safety and compliance before go-live."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Govern and Scale.</b>
                  {" continuous monitoring, periodic reviews and evidence collected automatically."}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S10Section() {
  return (
    <section className="band offer-s" id="s10">
      <div className="in">
        <div className="offer">
          <div className="of-l">
            <div className="eyebrow">Where to start</div>
            <h2>{"Start With an AI Risk & Compliance Assessment"}</h2>
            <p className="lede">
              {"In "}
              <span className="ph">[3–4]</span>
              {" weeks, we show you where your AI and data risks are, which regulations apply, and what to fix first."}
            </p>
            {" "}
            <a className="btn" href="#talk">{"Get an AI Risk & Compliance Assessment →"}</a>
          </div>
          {" "}
          <div className="of-r">
            <div className="ofk">What you get</div>
            <ul className="ofl">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>AI inventory.</b>
                  {" Every AI system and tool in use, including shadow AI, with its data and owners."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Risk register.</b>{" Each system classified by risk, including against EU AI Act categories."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Data governance gap review.</b>
                  {" Catalog, lineage, quality, privacy and access controls assessed for AI use."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Security findings.</b>{" Top AI security gaps from threat modeling and control review."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Prioritized roadmap.</b>
                  {" Quick wins, 90-day plan and the path to frameworks such as ISO/IEC 42001."}
                </span>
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
        <h2>How We Build Your AI and Data Governance Program</h2>
        <div className="tline">
          <div className="tl">
            <div className="tl-n"><span>01</span></div>
            <div className="tl-b"><b>Discover</b><p>Inventory AI systems, data flows and existing controls; interview owners.</p></div>
            <div className="tl-d"><small>You get</small>AI inventory and current-state map</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>02</span></div>
            <div className="tl-b"><b>Assess</b><p>Classify risk, map regulatory obligations and test key controls.</p></div>
            <div className="tl-d"><small>You get</small>Risk register and gap analysis</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>03</span></div>
            <div className="tl-b"><b>Design</b><p>Define policies, operating model, control architecture and approval workflow.</p></div>
            <div className="tl-d"><small>You get</small>Governance blueprint</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>04</span></div>
            <div className="tl-b">
              <b>Implement</b>
              <p>
                Build the controls: guardrails, access governance, catalog and lineage, monitoring and documentation.
              </p>
            </div>
            <div className="tl-d"><small>You get</small>Controls live in your platforms</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>05</span></div>
            <div className="tl-b"><b>Operate and evidence</b><p>Monitor, review and keep evidence current; prepare for audits.</p></div>
            <div className="tl-d"><small>You get</small>Quarterly governance report and evidence pack</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S12Section() {
  return (
    <section className="band " id="s12">
      <div className="in">
        <div className="prose">
          <div><div className="eyebrow">Managed AI governance</div><h2>Managed AI Governance</h2></div>
          <div>
            <p className="lede">
              Keep governance running without building a large in-house team. We maintain your AI inventory and risk register, review new AI use cases, monitor controls and model behaviour, update policies as regulations change, and keep audit evidence ready, under an agreed monthly service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S13Section() {
  return (
    <section className="band dark" id="s13">
      <div className="in">
        <div className="eyebrow">Why MoogleLabs</div>
        <h2>{"Why MoogleLabs for AI Security & Governance"}</h2>
        <div className="why">
          <div className="wy">
            <span>01</span>
            <div>
              <b>Governance built in, not bolted on</b>
              <p>Controls are designed into the architecture from day one and enforced</p>
            </div>
          </div>
          <div className="wy">
            <span>02</span>
            <div>
              <b>Data and AI governed together</b>
              <p>One team and one framework for the data, the models and the workflows.</p>
            </div>
          </div>
          <div className="wy">
            <span>03</span>
            <div>
              <b>Engineers, not only advisers</b>
              <p>We implement guardrails, access controls, lineage and monitoring, not just policy documents.</p>
            </div>
          </div>
          <div className="wy">
            <span>04</span>
            <div><b>Evidence on demand</b><p>Audit-ready evidence mapped to the frameworks you answer to.</p></div>
          </div>
          <div className="wy">
            <span>05</span>
            <div><b>Faster, safer AI</b><p>A clear approval path means compliant AI reaches production sooner.</p></div>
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
        <h2>Governed AI, approved for release</h2>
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
            <b>{"AI Risk & Compliance Assessment"}</b>
            <p>Knowing your AI and data risk position</p>
          </div>
          <div className="en">
            <span className="en-h">Milestone-based</span>
            <b>Governance program build</b>
            <p>Putting policies and controls in place</p>
          </div>
          <div className="en">
            <span className="en-h">Phased program</span>
            <b>ISO/IEC 42001 readiness</b>
            <p>Preparing for certification</p>
          </div>
          <div className="en">
            <span className="en-h">Monthly service</span>
            <b>Managed AI governance</b>
            <p>Ongoing oversight and evidence</p>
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
        <h2>{"AI Security & Governance: what buyers ask us"}</h2>
        <div className="qs">
          <div className="qcol">
            <details className="q" open>
              <summary>What is AI governance?</summary>
              <p>
                AI governance is the set of policies, roles, processes and controls that make sure an organization's AI is used safely, legally and as intended. It covers knowing what AI you have, assessing its risk, approving it, monitoring it in production and keeping evidence that it meets internal and regulatory requirements.
              </p>
            </details>
            <details className="q">
              <summary>What is the difference between AI governance and data governance?</summary>
              <p>
                Data governance manages the data itself: ownership, quality, lineage, privacy and access. AI governance manages how AI systems use that data and behave: risk, approvals, transparency, monitoring and accountability. Because AI depends on data, the two work best as one program, which is why we deliver them together.
              </p>
            </details>
            <details className="q">
              <summary>What do AI security services include?</summary>
              <p>
                AI security services protect AI systems and the data they use. They include threat modeling, guardrails against prompt injection and harmful outputs, least-privilege access for models and agents, data leakage prevention, shadow AI discovery, security monitoring and incident response for AI, plus red-team testing.
              </p>
            </details>
            <details className="q">
              <summary>What are data governance services?</summary>
              <p>
                Data governance services set up and run the people, processes and tools that keep enterprise data trustworthy: data catalogs, business glossaries, lineage, quality management, privacy classification and access governance. For AI, they make sure models and assistants only use accurate data that people are allowed to see.
              </p>
            </details>
            <details className="q">
              <summary>Does the EU AI Act apply to our company?</summary>
              <p>
                It can apply to organizations outside the EU if they place AI systems on the EU market or their AI's outputs are used in the EU. Obligations depend on your role (provider or deployer) and each system's risk level. Our assessment maps your AI systems against the Act. This is general information, not legal advice.
              </p>
            </details>
            <details className="q">
              <summary>When do the EU AI Act's high-risk obligations apply?</summary>
              <p>
                After the 2026 Digital Omnibus amendment, obligations for high-risk AI systems listed in Annex III apply from 2 December 2027, and for AI built into regulated products from 2 August 2028. Transparency obligations have applied since 2 August 2026. Check current guidance, as timelines can change.
              </p>
            </details>
          </div>
          <div className="qcol">
            <details className="q">
              <summary>What is ISO/IEC 42001, and do we need it?</summary>
              <p>
                ISO/IEC 42001 is the international standard for an AI management system: the policies, risk processes and controls for developing or using AI responsibly. It is voluntary, but certification is increasingly requested by enterprise customers and helps demonstrate EU AI Act readiness.
              </p>
            </details>
            <details className="q">
              <summary>How do you protect LLM applications from prompt injection?</summary>
              <p>
                We combine several defences: input filtering, separating trusted instructions from untrusted content, least-privilege tool access, output checks before any action, human approval for high-risk steps and red-team testing. No single control is enough, so we layer them and monitor for new attack patterns.
              </p>
            </details>
            <details className="q">
              <summary>How do you find shadow AI in our organization?</summary>
              <p>
                We analyze network, identity and expense data, browser and SaaS usage, and survey teams to find the AI tools in use. Then we assess each tool's data exposure and risk, and offer approved, governed alternatives so people keep the productivity without the risk.
              </p>
            </details>
            <details className="q">
              <summary>Will governance slow down our AI projects?</summary>
              <p>
                Done well, it speeds them up. A clear risk classification and approval path means teams know what is needed from the start, and security and compliance reviews stop being last-minute blockers. Built-in controls also make releases repeatable.
              </p>
            </details>
            <details className="q">
              <summary>What evidence do you provide for auditors and regulators?</summary>
              <p>
                We maintain an evidence pack for each AI system: inventory entry, risk assessment, data lineage, model documentation, test and evaluation results, approvals, monitoring records and incident logs, mapped to the frameworks you answer to, such as the EU AI Act, ISO/IEC 42001 or SOC 2.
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
          <a className="rl" href="/data-engineering-services">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
              </svg>
            </span>
            <span><b>AI-Ready Data Foundation</b><small>Data platforms and pipelines for AI</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/ai-testing-services">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3" /></svg>
            </span>
            <span><b>AI Testing</b><small>Test AI systems before launch</small></span>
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
          <h2>Scale AI with confidence, not caution.</h2>
          <p className="lede">A confidential review of your AI use, data and controls against the frameworks you answer to.</p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Every AI system and tool in use, including shadow AI
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Your top risks and which rules apply
            </li>
            <li><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>A prioritized 90-day plan</li>
          </ul>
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
            <div className="fl"><label htmlFor="nm">Your name</label><input id="nm" placeholder="Full name" /></div>
            <div className="fl"><label htmlFor="em">Work email</label><input id="em" type="email" placeholder="name@company.com" /></div>
          </div>
          {" "}
          <div className="fl"><label htmlFor="co">Company</label><input id="co" placeholder="Company name" /></div>
          {" "}
          <div className="sub">
            <button className="btn" type="submit">{"Get an AI Risk & Compliance Assessment →"}</button>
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
