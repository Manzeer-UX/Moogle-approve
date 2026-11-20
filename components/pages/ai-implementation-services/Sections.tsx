import type { CSSProperties } from "react";

export function TopSection() {
  return (
    <section className="band ohero" id="top">
      <div className="in">
        {" "}
        <div>
          {" "}
          <div className="crumb"><a href="/">Home</a><span>/</span><span>Solutions</span><span>/</span><b>AI-to-Production</b></div>
          {" "}
          <div className="eyebrow" style={{ marginTop: "22px" }}>AI Implementation Services</div>
          {" "}
          <h1 style={{ marginTop: "12px" }}>{"From POC to Production: "}<span className="grad">AI Implementation Services Built for the Real World</span></h1>
          {" "}
          <p className="lede">
            A proof of concept works on sample data in an isolated sandbox. Enterprise production demands live data pipelines, deep ERP/CRM integration, security guardrails, and predictable compute costs. As an end-to-end AI integration company, MoogleLabs engineers the full production stack so your models ship safely, scale reliably, and deliver measurable ROI.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Book a POC-to-Production Assessment →</a>
            <a className="btn light" href="#s5">Explore Our Production Architecture ↓</a>
          </div>
          {" "}
          <p className="micro">
            30 minutes with a senior AI architect. We audit your current prototype and map the exact technical path to deployment.
          </p>
          {" "}
          <div className="trust">
            <span><b>160+</b>{" AI solutions delivered"}</span>
            <span><b>97%</b>{" client retention"}</span>
            <span><b>100%</b>{" code and IP ownership"}</span>
            <span>{"AWS, Azure & Google Cloud certified"}</span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="con" aria-label="Production readiness · Claims assistant example">
          {" "}
          <div className="con-c"><i /><i /><i /><span>release.yourcompany.com</span><em>Live</em></div>
          {" "}
          <div className="con-b">
            <div className="con-h">
              <b>{"Production readiness · Claims assistant"}</b>
              <span className="pill p-wn">4 of 6 gates passed</span>
            </div>
            {" "}
            <div className="rows">
              <div className="row ok"><i>✓</i>Quality · accuracy 93% vs 90% target<em>pass</em></div>
              <div className="row ok"><i>✓</i>Security · red-team tests<em>pass</em></div>
              <div className="row ok"><i>✓</i>Performance · p95 1.6s<em>pass</em></div>
              <div className="row wn"><i>!</i>Cost per request $0.012<em>over budget</em></div>
            </div>
            <div className="kp">
              <div><span>Readiness</span><b>82%</b></div>
              <div><span>Integrations live</span><b>2</b></div>
              <div><span>Go-live</span><b>week 10</b></div>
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
        <div className="eyebrow">POC vs. Enterprise production</div>
        <h2>A POC Proves It Can Work. Production Proves It Works Every Time.</h2>
        <p className="lede">
          A proof of concept answers one question: can AI perform this task? Production answers the harder operational questions: can it run on live enterprise data, pass InfoSec audits, integrate with legacy systems, and sustain unit economics at scale?
        </p>
        <div className="cmp-w">
          <div className="cmp" style={{ "--c": "3" } as CSSProperties}>
            <div className="cth" />
            <div className="cth">AI proof of concept</div>
            <div className="cth hl">Production AI system</div>
            <div className="ctd k">Data</div>
            <div className="ctd">Static sample or CSV export, manually cleaned</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Live, versioned pipelines with quality checks, lineage and access controls
            </div>
            <div className="ctd k">Integration</div>
            <div className="ctd">Standalone notebook or demo UI</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Secure APIs into ERP, CRM, EHR and identity systems; read and write access
            </div>
            <div className="ctd k">Accuracy</div>
            <div className="ctd">Judged by eye on a handful of examples</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Measured against a golden test set with agreed thresholds, re-run on every release
            </div>
            <div className="ctd k">Security</div>
            <div className="ctd">Open API keys, no access rules</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              SSO and role-based access, secrets management, PII masking, prompt-injection defenses
            </div>
            <div className="ctd k">Scale</div>
            <div className="ctd">One user, a few requests</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Concurrent users, autoscaling, latency SLOs (e.g. p95 under 2s)
            </div>
            <div className="ctd k">Cost</div>
            <div className="ctd">Ignored</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Cost per request tracked; caching, model routing and token budgets
            </div>
            <div className="ctd k">Releases</div>
            <div className="ctd">Manual copy-paste</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              CI/CD for code, models and prompts, with versioning and one-click rollback
            </div>
            <div className="ctd k">Monitoring</div>
            <div className="ctd">None</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Dashboards and alerts for quality, drift, hallucination rate, latency and cost
            </div>
            <div className="ctd k">Ownership</div>
            <div className="ctd">The data scientist who built it</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Runbooks, on-call, SLAs, and a governance trail auditors accept
            </div>
          </div>
        </div>
        <p className="close">Most AI teams build the proof-of-concept well. MoogleLabs specializes in creating production-grade AI systems.</p>
      </div>
    </section>
  );
}

export function S3Section() {
  return (
    <section className="band " id="s3">
      <div className="in">
        <div className="eyebrow">Why POCs stall</div>
        <h2>Why Most Enterprise AI POCs Stall Before Production</h2>
        <p className="lede">The underlying model is rarely the bottleneck. Initiatives stall on the data engineering, security, and systems integration surrounding the model.</p>
        <div className="fixes" style={{ "--c": "4" } as CSSProperties}>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>The data doesn't hold up</b>
            </div>
            <p className="fx-d">
              The prototype relied on a static, hand-cleaned extract. In live environments, data arrives late, fragmented, and in unstructured formats models cannot parse.
            </p>
            <div className="fx-f">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              <p>
                <strong>Our fix:</strong>
                {" Automated production data pipelines with schema validation, intelligent document parsing, and governed retrieval (RAG)."}
              </p>
            </div>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>It can't reach core systems</b>
            </div>
            <p className="fx-d">An AI assistant trapped in a standalone browser tab creates copy-paste friction. Real ROI requires reading from and writing to your core operational software.</p>
            <div className="fx-f">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              <p>
                <strong>Our fix:</strong>
                {" Advanced AI integration services delivering secure, permission-aware APIs, event streams, and custom connectors for legacy ERPs and CRMs."}
              </p>
            </div>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>Nobody can prove it's safe</b>
            </div>
            <p className="fx-d">Without automated accuracy benchmarks, role-based access controls, and audit logs, InfoSec and legal teams block deployment.</p>
            <div className="fx-f">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              <p>
                <strong>Our fix:</strong>
                {" Automated evaluation harnesses, input/output guardrails, and compliance audit trails built from the very first sprint."}
              </p>
            </div>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>It can't be operated</b>
            </div>
            <p className="fx-d">Without latency monitoring, rollback protocols, or token cost controls, the first production incident halts adoption.</p>
            <div className="fx-f">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              <p><strong>Our fix:</strong>{" Full LLMOps and MLOps pipelines, real-time observability, and production runbooks established prior to go-live."}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S4Section() {
  return (
    <section className="band soft" id="s4">
      <div className="in">
        <div className="eyebrow">Who this is for</div>
        <h2>Is Your AI Initiative Stuck Between Prototype and Production?</h2>
        <div className="sgs">
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>The demo impressed everyone. Then nothing happened.</blockquote>
            <figcaption>The POC works, but it never moved past one team, one dataset or one environment.</figcaption>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>It has to work inside SAP, Salesforce or Epic.</blockquote>
            <figcaption>The use case only pays off when AI can read and act inside your core systems.</figcaption>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>Security sent back a list of questions we can't answer.</blockquote>
            <figcaption>You need access controls, evaluation evidence and audit trails before go-live.</figcaption>
          </figure>
          <figure className="sg">
            <span className="qm">“</span>
            <blockquote>We don't know what it will cost at scale.</blockquote>
            <figcaption>Token, GPU and infrastructure costs are unknown, and leadership wants a defensible number.</figcaption>
          </figure>
        </div>
        <div className="inl">
          <span>Recognize one of these?</span>
          <a className="btn" href="#talk">Schedule Your POC-to-Production Assessment →</a>
        </div>
      </div>
    </section>
  );
}

export function S5Section() {
  return (
    <section className="band " id="s5">
      <div className="in">
        <div className="eyebrow">Production AI reference architecture</div>
        <h2>What We Engineer Around Your POC</h2>
        <p className="lede">
          A production system is far more than an LLM prompt. Through our generative AI implementation service, we architect, build, and integrate all seven layers required to run AI reliably at enterprise scale.
        </p>
        <div className="arch">
          <div className="stack">
            <div className="ly">
              <span className="ly-n">01</span>
              <b>Experience layer</b>
              <p>
                Where teams interact with the system: web and mobile apps, embedded copilots inside Microsoft Teams, Slack, or your CRM, and enterprise APIs. Built for low-latency streaming responses, user feedback capture, and graceful fallbacks.
              </p>
            </div>
            <div className="ly">
              <span className="ly-n">02</span>
              <b>Integration layer</b>
              <p>
                An enterprise API gateway, prebuilt and custom connectors, event streams, and SSO identity enforcement. Your AI only accesses and executes actions permitted for the authenticated user.
              </p>
            </div>
            <div className="ly">
              <span className="ly-n">03</span>
              <b>Orchestration layer</b>
              <p>
                Delivering agentic AI integration consulting services with multi-step workflow orchestration, secure tool calling, version-controlled prompt templates, and human-in-the-loop approvals for high-stakes actions.
              </p>
            </div>
            <div className="ly hl">
              <span className="ly-n">04</span>
              <b>Model layer</b>
              <p>
                An intelligent model gateway routing each request to the optimal model, whether hosted (OpenAI, Anthropic, Google) or open-source (Llama, Mistral), complete with automatic fallbacks, semantic caching, and per-team token quotas to prevent vendor lock-in.
              </p>
            </div>
            <div className="ly">
              <span className="ly-n">05</span>
              <b>Knowledge and data layer</b>
              <p>
                Automated ingestion and parsing for unstructured documents and relational databases, chunking and embedding pipelines, vector storage with metadata filtering, and continuous data-quality checks that keep RAG accurate in production.
              </p>
            </div>
          </div>
          <div className="rails">
            <div className="rail">
              <b>Trust and governance</b>
              <p>
                Input and output guardrails, automated PII redaction, prompt-injection defenses, continuous evaluation harnesses, and immutable audit logs built to satisfy enterprise compliance reviews.
              </p>
            </div>
            <div className="rail">
              <b>Operations</b>
              <p>
                CI/CD pipelines for code, models, and prompts; infrastructure as code; real-time observability for accuracy, drift, latency, and unit cost; autoscaling; and on-call runbooks.
              </p>
            </div>
          </div>
        </div>
        <p className="close">Every layer is documented and handed over, so your team can run it with us or without us.</p>
      </div>
    </section>
  );
}

export function S6Section() {
  return (
    <section className="band dark2" id="s6">
      <div className="in">
        <div className="eyebrow">{"Quality & Release Governance"}</div>
        <h2>Six Production-Readiness Gates Every Release Must Clear</h2>
        <p className="lede">
          We never deploy based on a promising demo. Every release is validated against six measurable engineering and governance gates, with pass thresholds agreed upon with your leadership before development begins.
        </p>
        <div className="gates" style={{ "--gc": "3" } as CSSProperties}>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">01</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Threshold enforced</span>
            </div>
            <b>{"Quality"}</b>
            <p>{"Accuracy, groundedness, and task-completion scores on a golden test set must meet agreed benchmarks (for example, ≥ 90% answer accuracy and < 2% hallucination rate for a RAG assistant) before deployment."}</p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">02</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Threshold enforced</span>
            </div>
            <b>{"Safety & Security"}</b>
            <p>{"Automated red-team tests for prompt injection, jailbreaks, and data leakage pass; PII redaction is verified; and strict role-based access controls are enforced per user."}</p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">03</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Threshold enforced</span>
            </div>
            <b>{"Performance & Latency"}</b>
            <p>{"Load tests at 2–3× expected peak traffic confirm the system meets latency SLOs (for example, p95 response times under 2 seconds for interactive workflows)."}</p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">04</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Threshold enforced</span>
            </div>
            <b>{"FinOps & Unit Cost"}</b>
            <p>{"Per-request inference cost and monthly run-rate forecasts stay within approved budgets, backed by semantic caching, token limits, and intelligent model routing."}</p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">05</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Threshold enforced</span>
            </div>
            <b>{"Operational Readiness"}</b>
            <p>{"Live observability dashboards, drift alerts, incident runbooks, one-click rollback protocols, and on-call ownership are tested and active before end users arrive."}</p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">06</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Threshold enforced</span>
            </div>
            <b>{"Compliance & Auditability"}</b>
            <p>{"Complete governance evidence packs, including model cards, data lineage, evaluation reports, and risk sign-offs, are mapped to GDPR, HIPAA, SOC 2, or the EU AI Act where applicable."}</p>
          </div>
        </div>
        <p className="close">If a release misses even a single gate, it does not ship, and your team receives a full diagnostic breakdown of what failed and why.</p>
      </div>
    </section>
  );
}

export function S7Section() {
  return (
    <section className="band " id="s7">
      <div className="in">
        <div className="eyebrow">What we take to production</div>
        <h2>AI Implementation Services Across Core Enterprise Use Cases</h2>
        <p className="lede">From prototype to live deployment, we engineer the data pipelines, guardrails, and system integrations required for each workload.</p>
        <div className="caps" style={{ "--cols": "3" } as CSSProperties}>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z" /></svg></span>
            <b>{"Generative AI & RAG Assistants"}</b>
            <p>Grounded enterprise copilots backed by automated document pipelines, permission-aware retrieval, and hallucination controls.</p>
            <a className="go" href="/enterprise-ai-solutions">Explore Enterprise AI Solutions →</a>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <b>{"Autonomous AI Agents"}</b>
            <p>Multi-step workflow agents engineered with scoped tool permissions, human-in-the-loop approvals, action logging, and rollback.</p>
            <a className="go" href="/agentic-ai">Explore Agentic Operations →</a>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>{"Predictive ML Models"}</b>
            <p>Forecasting, risk scoring, and anomaly detection built with automated feature pipelines, model registries, and drift-triggered retraining.</p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" /></svg></span>
            <b>{"Document AI & Processing"}</b>
            <p>Automated extraction and classification for invoices, claims, and contracts using confidence scoring and human review queues.</p>
            <a className="go" href="/enterprise-workflow-automation">Explore Workflow Automation →</a>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></svg></span>
            <b>{"Conversational AI"}</b>
            <p>Customer and employee assistants integrated with live CRM and ticketing APIs, smart human escalation, and conversation analytics.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S8Section() {
  return (
    <section className="band offer-s" id="s8">
      <div className="in">
        <div className="offer">
          <div className="of-l">
            <div className="eyebrow">Where to start</div>
            <h2>Start With a 4–6 Week POC-to-Production Sprint</h2>
            <p className="lede">
              Through a fixed-scope, fixed-price AI implementation consulting sprint, we audit your prototype, design the target stack, and deploy your first live integration. You leave with a board-ready roadmap and real production momentum.
            </p>
            {" "}
            <a className="btn" href="#talk">Book a Sprint Scoping Call →</a>
          </div>
          {" "}
          <div className="of-r">
            <div className="ofk">What you get</div>
            <ul className="ofl">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>{"Production-Readiness Scorecard:"}</b>
                  {" Your POC graded across data, integration, security, performance, and cost, with gaps ranked by risk and effort."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>{"Target Architecture & FinOps Model:"}</b>
                  {" A cloud, hybrid, or private blueprint covering model routing, identity, and projected per-request and monthly run costs."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>{"Evaluation & Compliance Baseline:"}</b>
                  {" A golden test set, automated evaluation harness, threat model, and audit evidence built for InfoSec sign-off."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>{"Execution Roadmap:"}</b>
                  {" Agreed scope, team structure, timeline, and budget to reach full production."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>{"First Integration Live:"}</b>
                  {" At least one secure, working connection to a core enterprise system in your environment."}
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
        <h2>How We Take AI From POC to Production</h2>
        <p className="lede">
          Through a six-stage AI implementation consulting process, every phase ends with a concrete deliverable and a clear go/no-go checkpoint.
        </p>
        <div className="tline">
          <div className="tl">
            <div className="tl-n"><span>01</span></div>
            <div className="tl-b">
              <b>{"Assess"}</b>
              <p>{"We audit your POC code, data quality, prompts, and infrastructure through stakeholder interviews and baseline benchmarking."}</p>
            </div>
            <div className="tl-d"><small>Deliverable</small>{"Production-readiness scorecard"}</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>02</span></div>
            <div className="tl-b">
              <b>{"Architect"}</b>
              <p>{"We design your target system around model routing, cloud hosting, SSO identity, APIs, and threat modeling."}</p>
            </div>
            <div className="tl-d"><small>Deliverable</small>{"Approved architecture and risk register"}</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>03</span></div>
            <div className="tl-b">
              <b>{"Engineer"}</b>
              <p>{"We harden the prototype with production data/RAG pipelines, system integrations, security guardrails, Infrastructure as Code, and CI/CD."}</p>
            </div>
            <div className="tl-d"><small>Deliverable</small>{"Release candidate in staging"}</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>04</span></div>
            <div className="tl-b">
              <b>{"Validate"}</b>
              <p>{"We verify performance before user exposure via golden-set evaluations, red-teaming, bias checks, load tests, and UAT."}</p>
            </div>
            <div className="tl-d"><small>Deliverable</small>{"Readiness-gate evaluation report"}</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>05</span></div>
            <div className="tl-b">
              <b>{"Deploy"}</b>
              <p>{"We roll out safely using shadow mode, canary releases, user training, and tested rollback protocols."}</p>
            </div>
            <div className="tl-d"><small>Deliverable</small>{"Live production system and handover runbooks"}</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>06</span></div>
            <div className="tl-b">
              <b>{"Operate & Scale"}</b>
              <p>{"We sustain accuracy and unit economics with drift monitoring, cost optimization, and scheduled re-evaluations."}</p>
            </div>
            <div className="tl-d"><small>Deliverable</small>{"Monthly performance, FinOps, and compliance report"}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S10Section() {
  return (
    <section className="band dark" id="s10">
      <div className="in">
        <div className="eyebrow">Why MoogleLabs</div>
        <h2>Why Enterprises Choose MoogleLabs as Their AI Implementation Company</h2>
        <div className="why">
          <div className="wy">
            <span>01</span>
            <div>
              <b>{"Production Engineers, Not Demo Builders"}</b>
              <p>{"We architect for live data volumes, concurrency, and failure modes from day one, never as an afterthought."}</p>
            </div>
          </div>
          <div className="wy">
            <span>02</span>
            <div>
              <b>{"One Accountable Delivery Squad"}</b>
              <p>{"AI architects, data engineers, MLOps specialists, and QA work as one unit with zero vendor hand-offs."}</p>
            </div>
          </div>
          <div className="wy">
            <span>03</span>
            <div>
              <b>{"Governance Built Into Every Sprint"}</b>
              <p>{"Automated policy checks, evaluations, and audit trails are generated continuously so InfoSec reviews never stall launch."}</p>
            </div>
          </div>
          <div className="wy">
            <span>04</span>
            <div>
              <b>{"Model- and Cloud-Neutral Architecture"}</b>
              <p>{"As an independent AI integration company, we deploy hosted or open-source models across AWS, Azure, Google Cloud, or on-premise with zero vendor lock-in."}</p>
            </div>
          </div>
          <div className="wy">
            <span>05</span>
            <div>
              <b>{"You Own Everything"}</b>
              <p>{"All source code, prompts, evaluation sets, infrastructure templates, and documentation belong entirely to you."}</p>
            </div>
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
        <div className="eyebrow">Technology Ecosystem</div>
        <h2>Production AI Stack We Engineer With</h2>
        <p className="lede">We integrate directly into your existing cloud, data, and security environment without forcing proprietary lock-in.</p>
        <div className="tgs">
          <div className="tg">
            <b>Models</b>
            <div className="chips">
              <span className="">OpenAI / Azure OpenAI</span>
              <span className="">Anthropic Claude</span>
              <span className="">Google Gemini</span>
              <span className="">Llama</span>
              <span className="">Mistral</span>
            </div>
          </div>
          <div className="tg">
            <b>Cloud AI platforms</b>
            <div className="chips">
              <span className="">AWS Bedrock and SageMaker</span>
              <span className="">Azure AI Foundry</span>
              <span className="">Google Vertex AI</span>
            </div>
          </div>
          <div className="tg">
            <b>Orchestration and agents</b>
            <div className="chips">
              <span className="">LangGraph</span>
              <span className="">LangChain</span>
              <span className="">LlamaIndex</span>
              <span className="">CrewAI</span>
              <span className="">Model Context Protocol (MCP)</span>
            </div>
          </div>
          <div className="tg">
            <b>Data and retrieval</b>
            <div className="chips">
              <span className="">Databricks</span>
              <span className="">Snowflake</span>
              <span className="">PostgreSQL + pgvector</span>
              <span className="">Pinecone</span>
              <span className="">Weaviate</span>
              <span className="">Elasticsearch</span>
            </div>
          </div>
          <div className="tg">
            <b>MLOps / LLMOps</b>
            <div className="chips">
              <span className="">MLflow</span>
              <span className="">Kubeflow</span>
              <span className="">{"Weights & Biases"}</span>
              <span className="">vLLM</span>
              <span className="">Ray</span>
            </div>
          </div>
          <div className="tg">
            <b>Evaluation and guardrails</b>
            <div className="chips">
              <span className="pr">PRISM AI</span>
              <span className="">Ragas</span>
              <span className="">DeepEval</span>
              <span className="">Promptfoo</span>
              <span className="">NVIDIA NeMo Guardrails</span>
            </div>
          </div>
          <div className="tg">
            <b>Infrastructure and observability</b>
            <div className="chips">
              <span className="pr">PRISM AI</span>
              <span className="">Kubernetes</span>
              <span className="">Terraform</span>
              <span className="">GitHub Actions</span>
              <span className="">Prometheus</span>
              <span className="">Grafana</span>
              <span className="">OpenTelemetry</span>
            </div>
          </div>
        </div>
        <p className="fnote">Representative stack only. Our AI integration consulting team adapts to the platforms and compliance standards your enterprise already runs.</p>
      </div>
    </section>
  );
}

export function ResultsSection() {
  return (
    <section className="band " id="results">
      <div className="in">
        <div className="eyebrow">Client results</div>
        <h2>From Stuck POC to Live in Production</h2>
        <div className="rcs">
          <div className="rc">
            <span className="rc-s">Sample</span>
            <span className="rc-i">{"Insurance · Claims RAG assistant"}</span>
            <b>Stalled claims copilot live across 3 regions in 12 weeks</b>
            <p>Rebuilt the pilot's document pipeline, added permission-aware retrieval and an evaluation harness, and integrated it with the claims platform.</p>
            <div className="rc-m"><div><b>41%</b><small>faster claim handling</small></div><div><b>93%</b><small>answer accuracy</small></div></div>
            <span className="go">Read the case study →</span>
          </div>
          <div className="rc">
            <span className="rc-s">Sample</span>
            <span className="rc-i">{"Logistics · Invoice document AI"}</span>
            <b>From notebook demo to 60% straight-through processing</b>
            <p>Productionized extraction with confidence scoring, human review queues and ERP write-back, plus CI/CD and drift monitoring.</p>
            <div className="rc-m"><div><b>60%</b><small>straight-through rate</small></div><div><b>3.2×</b><small>invoice throughput</small></div></div>
            <span className="go">Read the case study →</span>
          </div>
          <div className="rc">
            <span className="rc-s">Sample</span>
            <span className="rc-i">{"Fintech · Agentic support workflows"}</span>
            <b>Support agent passed InfoSec review and cut cost per request</b>
            <p>Added scoped tool permissions, human-in-the-loop approvals, red-team testing and model routing with semantic caching.</p>
            <div className="rc-m"><div><b>58%</b><small>lower cost per request</small></div><div><b>1.4s</b><small>p95 latency</small></div></div>
            <span className="go">Read the case study →</span>
          </div>
        </div>
        <p className="fnote">Sample case studies with illustrative figures. Replace with approved client case studies.</p>
      </div>
    </section>
  );
}

export function EngageSection() {
  return (
    <section className="band soft" id="engage">
      <div className="in">
        <div className="eyebrow">Engagement models</div>
        <h2>Flexible Ways to Work With Us</h2>
        <div className="ens" style={{ "--c": "4" } as CSSProperties}>
          <div className="en on">
            <span className="en-h">{"Fixed scope & price · 4–6 weeks"}</span>
            <b>{"POC-to-Production Sprint"}</b>
            <p>{"For teams with a working prototype who need a validated architecture, cost model, and first live integration."}</p>
          </div>
          <div className="en">
            <span className="en-h">{"Fixed outcome · Milestone billing"}</span>
            <b>{"Production Implementation"}</b>
            <p>{"For organizations with a defined use case ready for end-to-end engineering, security hardening, and launch."}</p>
          </div>
          <div className="en">
            <span className="en-h">{"Monthly retainer · SLA-backed"}</span>
            <b>{"Managed AI Operations"}</b>
            <p>{"For live production AI systems requiring 24/7 monitoring, drift tuning, FinOps optimization, and governance reporting."}</p>
          </div>
          <div className="en">
            <span className="en-h">{"Cross-functional squad · Monthly engagement"}</span>
            <b>{"Dedicated AI Pod"}</b>
            <p>{"For enterprises scaling a multi-quarter roadmap of generative and agentic AI initiatives."}</p>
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
        <h2>Common Questions About AI Implementation Services</h2>
        <div className="qs">
          <div className="qcol">
            <details className="q" open>
              <summary>{"What is the difference between AI consulting and AI implementation services?"}</summary>
              <p>{"AI implementation consulting services define what to build, prioritize ROI, and design your target architecture. AI implementation services handle the full production engineering: connecting models to live data and core systems, enforcing security guardrails, passing compliance audits, and operating the system reliably at scale."}</p>
            </details>
            <details className="q">
              <summary>{"How long does it take to move an AI pilot into production?"}</summary>
              <p>{"Most enterprise deployments go live in 8 to 16 weeks, depending on data readiness and core-system integration complexity. Our fixed-scope POC-to-Production Sprint delivers a validated architectural roadmap and your first live integration within 4 to 6 weeks."}</p>
            </details>
            <details className="q">
              <summary>{"Can you take over a prototype built by our internal team or another vendor?"}</summary>
              <p>{"Yes. Our AI implementation consulting team audits your existing code, prompts, and data pipelines, retains everything that meets production standards, and re-engineers only the gaps blocking scale or security sign-off."}</p>
            </details>
            <details className="q">
              <summary>{"Do you support both generative AI and autonomous agentic workflows?"}</summary>
              <p>{"Yes. We deliver end-to-end generative AI implementation service builds (such as enterprise RAG copilots) as well as agentic AI integration consulting services for multi-step workflow agents equipped with scoped permissions, human-in-the-loop approvals, and rollback controls."}</p>
            </details>
          </div>
          <div className="qcol">
            <details className="q">
              <summary>{"Do you work with our existing cloud provider and preferred AI models?"}</summary>
              <p>{"Yes. We are model- and cloud-neutral, building natively on AWS Bedrock, Azure AI Foundry, Google Vertex AI, Anthropic Claude, OpenAI, and open-source models like Llama or Mistral across cloud, hybrid, or on-premise environments."}</p>
            </details>
            <details className="q">
              <summary>{"How do you keep enterprise data secure and compliant?"}</summary>
              <p>{"Your data stays inside your controlled environment wherever possible, protected by role-based access controls, PII redaction, encryption, and immutable audit logs. Every release must pass automated red-teaming and governance gates before reaching end users."}</p>
            </details>
            <details className="q">
              <summary>{"How much do AI implementation services cost?"}</summary>
              <p>{"Total investment depends on data complexity, security requirements, and the number of core system integrations. Our 4 to 6 week Sprint is fixed-price and produces an itemized cost and timeline estimate for full production rollout."}</p>
            </details>
            <details className="q">
              <summary>{"Who owns the source code, custom models, and IP?"}</summary>
              <p>{"You retain 100% ownership of all source code, fine-tuned weights, prompts, infrastructure configurations, and documentation from day one."}</p>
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
          <a className="rl" href="/enterprise-ai-solutions">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7z" /></svg></span>
            <span><b>Enterprise Intelligence</b><small>End-to-end enterprise AI, idea to scale</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/ai-cloud-engineering">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z" /></svg>
            </span>
            <span><b>{"AI Cloud & Reliability"}</b><small>Cloud, DevOps and MLOps for AI</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/ai-testing-services">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3" /></svg>
            </span>
            <span><b>AI Testing</b><small>Test AI systems before launch</small></span>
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
          <h2>Take your AI from POC to production.</h2>
          <p className="lede">
            30 minutes with a senior AI architect. We audit your current prototype and map the exact technical path to deployment.
          </p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              What stands between your POC and production
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              The gaps ranked by effort and risk
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A realistic path, timeline and cost
            </li>
          </ul>
        </div>
        {" "}
        <form id="f" noValidate>
          {" "}
          <div className="fl">
            <label htmlFor="idea">Tell us about your POC</label>
            <textarea id="idea" placeholder="e.g. A claims assistant that works on sample data but has no SSO, no monitoring and no cost forecast." />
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
            <button className="btn" type="submit">Book a POC-to-Production Assessment →</button>
            <small>We reply within one business day. NDA available on request.</small>
          </div>
          {" "}
          <div className="done" id="done" hidden>Thanks. A specialist will reply within one business day.</div>
          {" "}
        </form>
        {" "}
      </div>
    </section>
  );
}
