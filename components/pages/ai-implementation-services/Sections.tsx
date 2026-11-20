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
          <div className="eyebrow" style={{ marginTop: "22px" }}>AI-to-Production</div>
          {" "}
          <h1 style={{ marginTop: "12px" }}>{"From POC to Production: "}<span className="grad">Enterprise AI That Runs in the Real World</span></h1>
          {" "}
          <p className="lede">
            Your proof of concept works on sample data and a demo environment. Production means live data, core-system integration, guardrails, evaluation, monitoring and cost control. MoogleLabs engineers all of it — so your AI ships, scales and stays reliable.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Get a POC-to-Production Assessment →</a>
            <a className="btn light" href="#s5">See our production architecture ↓</a>
          </div>
          {" "}
          <p className="micro">
            30 minutes with a senior AI architect. We review your POC and tell you what stands between it and production.
          </p>
          {" "}
          <div className="trust">
            <span><span className="ph">[160+]</span>{" AI solutions delivered"}</span>
            <span><span className="ph">[97%]</span>{" client retention"}</span>
            <span>Full code and IP ownership</span>
            <span><span className="ph">[AWS / Azure / Google Cloud]</span></span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="con" aria-label="Production readiness · [Claims assistant] example">
          {" "}
          <div className="con-c"><i /><i /><i /><span>release.yourcompany.com</span><em>Live</em></div>
          {" "}
          <div className="con-b">
            <div className="con-h">
              <b>{"Production readiness · "}<span className="ph">[Claims assistant]</span></b>
              <span className="pill p-wn">4 of 6 gates passed</span>
            </div>
            {" "}
            <div className="rows">
              <div className="row ok"><i>✓</i>Quality · accuracy [93]% vs [90]% target<em>pass</em></div>
              <div className="row ok"><i>✓</i>Security · red-team tests<em>pass</em></div>
              <div className="row ok"><i>✓</i>Performance · p95 [1.6]s<em>pass</em></div>
              <div className="row wn"><i>!</i>Cost per request $[0.012]<em>over budget</em></div>
            </div>
            <div className="kp">
              <div><span>Readiness</span><b>[82]%</b></div>
              <div><span>Integrations live</span><b>[2]</b></div>
              <div><span>Go-live</span><b>week [10]</b></div>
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
        <div className="eyebrow">POC vs. production</div>
        <h2>A POC Proves It Can Work. Production Proves It Works Every Time.</h2>
        <p className="lede">
          A proof of concept answers one question: can AI do this task? Production asks a dozen harder ones — at scale, on live data, under security review, at a cost the business can sustain.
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
              SSO and role-based access, secrets management, PII masking, prompt-injection defences
            </div>
            <div className="ctd k">Scale</div>
            <div className="ctd">One user, a few requests</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              {"Concurrent users, autoscaling, latency SLOs (e.g. p95 under "}
              <span className="ph">[2]</span>
              s)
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
              Runbooks, on-call, SLAs and a governance trail auditors accept
            </div>
          </div>
        </div>
        <p className="close">Most AI teams build the left column well. MoogleLabs specialises in the right column.</p>
      </div>
    </section>
  );
}

export function S3Section() {
  return (
    <section className="band " id="s3">
      <div className="in">
        <div className="eyebrow">Why POCs stall</div>
        <h2>Why Most AI POCs Never Reach Production</h2>
        <p className="lede">The model is rarely the problem. POCs stall on the engineering around the model.</p>
        <div className="fixes" style={{ "--c": "4" } as CSSProperties}>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>The data doesn't hold up</b>
            </div>
            <p className="fx-d">
              The POC ran on a hand-cleaned extract. In production, data arrives late, incomplete and in formats AI can't parse.
            </p>
            <div className="fx-f">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              <p>
                <strong>Our fix:</strong>
                {" production data pipelines with validation, document parsing and a governed retrieval layer."}
              </p>
            </div>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>It can't reach core systems</b>
            </div>
            <p className="fx-d">Real value means reading from and writing to the systems your teams use.</p>
            <div className="fx-f">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              <p>
                <strong>Our fix:</strong>
                {" secure, permission-aware integrations through APIs, event streams and, where needed, connectors to legacy platforms."}
              </p>
            </div>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>Nobody can prove it's safe</b>
            </div>
            <p className="fx-d">Without evaluation results, access controls and audit logs, security and compliance can't sign off.</p>
            <div className="fx-f">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              <p>
                <strong>Our fix:</strong>
                {" an evaluation harness, guardrails and governance evidence produced from the first sprint."}
              </p>
            </div>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>It can't be operated</b>
            </div>
            <p className="fx-d">No monitoring, no rollback, no cost controls — so the first incident ends the project.</p>
            <div className="fx-f">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              <p><strong>Our fix:</strong>{" LLMOps/MLOps pipelines, observability and runbooks before go-live."}</p>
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
        <h2>Is Your AI Stuck Between POC and Production?</h2>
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
          <span>Recognise one of these?</span>
          <a className="btn" href="#talk">Get a POC-to-Production Assessment →</a>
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
          A production AI system is far more than a model. These are the layers we design, build and operate so your POC can run safely at enterprise scale.
        </p>
        <div className="arch">
          <div className="stack">
            <div className="ly">
              <span className="ly-n">01</span>
              <b>Experience layer</b>
              <p>
                Where people use the AI: web and mobile apps, copilots inside Microsoft Teams, Slack or your CRM, and APIs for other systems. Built for streaming responses, feedback capture and graceful fallbacks.
              </p>
            </div>
            <div className="ly">
              <span className="ly-n">02</span>
              <b>Integration layer</b>
              <p>
                An API gateway, prebuilt and custom connectors, event streams and SSO-based identity. AI only sees and does what the signed-in user is allowed to see and do.
              </p>
            </div>
            <div className="ly">
              <span className="ly-n">03</span>
              <b>Orchestration layer</b>
              <p>
                Workflow and agent orchestration, tool calling, prompt templates under version control, and human-in-the-loop approval steps for high-risk actions.
              </p>
            </div>
            <div className="ly hl">
              <span className="ly-n">04</span>
              <b>Model layer</b>
              <p>
                A model gateway that routes each request to the right model — hosted (OpenAI, Anthropic, Google) or open-source (Llama, Mistral) — with fallbacks, caching and per-team quotas. No lock-in to one provider.
              </p>
            </div>
            <div className="ly">
              <span className="ly-n">05</span>
              <b>Knowledge and data layer</b>
              <p>
                Ingestion and parsing for documents and databases, chunking and embedding pipelines, a vector store with metadata filters, and data-quality checks. This is what makes RAG accurate in production rather than in a demo.
              </p>
            </div>
          </div>
          <div className="rails">
            <div className="rail">
              <b>Trust and governance</b>
              <p>
                Input and output guardrails, PII redaction, prompt-injection defences, an automated evaluation harness and immutable audit logs —.
              </p>
            </div>
            <div className="rail">
              <b>Operations</b>
              <p>
                CI/CD for code, models and prompts; infrastructure as code; observability for quality, latency, drift and cost; autoscaling; and runbooks with on-call support.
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
        <div className="eyebrow">Production-readiness gates</div>
        <h2>The Production-Readiness Gates Every Release Must Pass</h2>
        <p className="lede">
          We don't ship on a good demo. Each release clears six gates, with thresholds agreed with your team before build starts.
        </p>
        <div className="gates" style={{ "--gc": "3" } as CSSProperties}>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">01</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Quality</b>
            <p>
              {"Accuracy, groundedness and task-success scores on a golden test set meet the agreed threshold (for example, "}
              <span className="ph">[≥ 90%]</span>
              {" answer accuracy and "}
              <span className="ph">{"[< 2%]"}</span>
              {" hallucination rate for a RAG assistant)."}
            </p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">02</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Safety and security</b>
            <p>
              Red-team tests for prompt injection, jailbreaks and data leakage pass; PII redaction is verified; access is enforced per user role.
            </p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">03</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Performance</b>
            <p>
              {"Load tests at "}
              <span className="ph">[2–3×]</span>
              {" expected peak traffic meet latency SLOs (for example, p95 under "}
              <span className="ph">[2]</span>
              {" seconds for interactive use)."}
            </p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">04</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Cost</b>
            <p>
              Cost per request and monthly run cost are forecast and within the agreed budget, with caching and model routing in place.
            </p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">05</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Operability</b>
            <p>
              Dashboards, alerts, runbooks, rollback and on-call ownership are live and tested before users arrive.
            </p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">06</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Compliance</b>
            <p>
              Evidence pack complete: model and data documentation, evaluation reports, risk assessment and approvals, mapped to frameworks such as GDPR, HIPAA, SOC 2 or the EU AI Act where relevant.
            </p>
          </div>
        </div>
        <p className="close">If a release misses a gate, it doesn't ship — and you see exactly why.</p>
      </div>
    </section>
  );
}

export function S7Section() {
  return (
    <section className="band " id="s7">
      <div className="in">
        <div className="eyebrow">What we take to production</div>
        <h2>AI Solutions We Take From POC to Production</h2>
        <div className="caps" style={{ "--cols": "3" } as CSSProperties}>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z" /></svg></span>
            <b>Generative AI and RAG assistants</b>
            <p>
              Knowledge assistants and copilots that answer from your documents with citations. Production work: document pipelines, retrieval tuning, groundedness evaluation and permission-aware search.
            </p>
            <a className="go" href="/enterprise-ai-solutions">Enterprise AI Solutions →</a>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <b>AI agents</b>
            <p>
              Agents that complete multi-step tasks across your systems. Production work: scoped tool permissions, approval thresholds, action logging and rollback.
            </p>
            <a className="go" href="/agentic-ai">Agentic Operations →</a>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>Predictive ML models</b>
            <p>
              Forecasting, risk scoring, fraud and anomaly detection. Production work: feature pipelines, model registry, drift monitoring and scheduled retraining.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5" /></svg></span>
            <b>Document AI</b>
            <p>
              Extraction and classification for invoices, claims, contracts and forms. Production work: confidence scoring, human review queues and straight-through-processing metrics.
            </p>
            <a className="go" href="/enterprise-workflow-automation">Enterprise Workflow Automation →</a>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></svg></span>
            <b>Conversational AI</b>
            <p>
              Customer and employee assistants connected to live account data. Production work: CRM and ticketing integration, escalation to humans and conversation analytics.
            </p>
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
            <h2>Start With a POC-to-Production Sprint</h2>
            <p className="lede">
              {"A fixed-scope, fixed-price engagement of "}
              <span className="ph">[4–6]</span>
              {" weeks. We assess your POC as production engineers would, design the target system, and put the first production component live — so you leave with a plan you can defend and momentum you can see."}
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
                  <b>Production-readiness scorecard.</b>
                  {" Your POC scored across data, integration, security, evaluation, performance, cost and operability, with the gaps ranked by effort and risk."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Target architecture.</b>
                  {" Reference architecture for your environment (cloud, hybrid or private), including model strategy, data flows, identity and network design."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Evaluation baseline.</b>
                  {" A golden test set and automated evaluation harness, with current scores against the agreed quality thresholds."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Risk and compliance register.</b>
                  {" Threat model, data-protection impact notes and the evidence security and compliance will ask for."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Cost model.</b>
                  {" Projected run cost per request and per month at expected volumes, with optimisation options."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Production roadmap.</b>
                  {" Scope, team, timeline and budget to go live, with success metrics agreed up front."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>First integration live.</b>
                  {" At least one secure connection to a core system running in your environment."}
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
          Six stages, each ending with a deliverable and a go/no-go decision. You always know what's done, what's next and what it costs.
        </p>
        <div className="tline">
          <div className="tl">
            <div className="tl-n"><span>01</span></div>
            <div className="tl-b">
              <b>Assess</b>
              <p>We audit the POC code, data, prompts and infrastructure.</p>
              <p className="act">code and architecture review, data profiling, baseline evaluation, stakeholder interviews.</p>
            </div>
            <div className="tl-d"><small>You get</small>Production-readiness scorecard</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>02</span></div>
            <div className="tl-b">
              <b>Architect</b>
              <p>We design the production system around your POC.</p>
              <p className="act">
                reference architecture, model and hosting strategy, integration and identity design, threat modelling.
              </p>
            </div>
            <div className="tl-d"><small>You get</small>Approved architecture and risk register</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>03</span></div>
            <div className="tl-b">
              <b>Engineer</b>
              <p>We harden the POC into a production-grade system.</p>
              <p className="act">
                data and RAG pipelines, API integrations, guardrails, refactoring, infrastructure as code, CI/CD for code, models and prompts.
              </p>
            </div>
            <div className="tl-d"><small>You get</small>Release candidate in a staging environment</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>04</span></div>
            <div className="tl-b">
              <b>Validate</b>
              <p>We prove it works before users see it.</p>
              <p className="act">
                evaluation against the golden set, red-teaming, bias checks, load and failover tests, user acceptance testing.
              </p>
            </div>
            <div className="tl-d"><small>You get</small>Test and evaluation report against the readiness gates</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>05</span></div>
            <div className="tl-b">
              <b>Deploy</b>
              <p>We release in controlled stages.</p>
              <p className="act">shadow mode, canary release to a pilot group, phased rollout, rollback plan, user training.</p>
            </div>
            <div className="tl-d"><small>You get</small>Live system, runbooks and handover documentation</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>06</span></div>
            <div className="tl-b">
              <b>Operate and scale</b>
              <p>We keep it accurate, fast and affordable.</p>
              <p className="act">
                observability, drift and quality monitoring, cost optimisation, scheduled re-evaluation, new use cases on the same platform.
              </p>
            </div>
            <div className="tl-d"><small>You get</small>Monthly performance, cost and governance compliance report</div>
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
        <h2>Why Teams Choose MoogleLabs to Take AI to Production</h2>
        <div className="why">
          <div className="wy">
            <span>01</span>
            <div>
              <b>Production engineers, not demo builders</b>
              <p>
                We design for live data volumes, real users and failure modes from the first sprint, not after the pilot.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>02</span>
            <div>
              <b>One accountable team</b>
              <p>
                AI architects, data engineers, ML engineers, QA and DevOps in one squad, with no hand-offs between vendors when something breaks.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>03</span>
            <div>
              <b>Governance built in</b>
              <p>
                Our governance framework produces policy checks, evaluation results and audit evidence at every stage, so security review stops being a blocker.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>04</span>
            <div>
              <b>Model- and cloud-neutral</b>
              <p>
                We pick the right model and hosting for each workload — hosted or open-source, AWS, Azure, Google Cloud or on-premise — and keep you free to switch.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>05</span>
            <div>
              <b>You own everything</b>
              <p>
                Source code, prompts, evaluation sets, infrastructure code and documentation are yours, ready for your team to run.
              </p>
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
        <div className="eyebrow">Technology stack</div>
        <h2>Production AI Technology We Work With</h2>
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
        <p className="fnote">Shown as examples. We build on the platforms you already use.</p>
      </div>
    </section>
  );
}

export function ResultsSection() {
  return (
    <section className="band " id="results">
      <div className="in">
        <div className="eyebrow">Client results</div>
        <h2>From stuck POC to live in production</h2>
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
            <span className="en-h">{"Fixed scope and price, "}<span className="ph">[4–6]</span>{" weeks"}</span>
            <b>POC-to-Production Sprint</b>
            <p>A working POC that needs a path to production</p>
          </div>
          <div className="en">
            <span className="en-h">Fixed outcome, milestone-based billing</span>
            <b>Production implementation</b>
            <p>A defined use case ready to engineer and launch</p>
          </div>
          <div className="en">
            <span className="en-h">Monthly retainer with SLAs</span>
            <b>Managed AI operations</b>
            <p>Live AI that needs monitoring, tuning and support</p>
          </div>
          <div className="en">
            <span className="en-h">Cross-functional team, monthly engagement</span>
            <b>Dedicated AI pod</b>
            <p>An ongoing roadmap of AI use cases</p>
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
        <h2>Section 11: FAQs (place before the closing CTA)</h2>
        <div className="qs">
          <div className="qcol">
            <details className="q" open>
              <summary>What are AI implementation services?</summary>
              <p>
                AI implementation services take AI from an idea or pilot to live use: integrated with your systems, secured, tested, monitored and supported. Consulting decides what to build; implementation makes it real and keeps it running.
              </p>
            </details>
            <details className="q">
              <summary>How long does it take to move an AI pilot into production?</summary>
              <p>
                {"Typically "}
                <span className="ph">[8–16]</span>
                {" weeks, depending on how ready your data is and how many systems the AI must connect to. The POC-to-Production Sprint gives you a firm timeline within "}
                <span className="ph">[4–6]</span>
                {" weeks."}
              </p>
            </details>
            <details className="q">
              <summary>Can you take over a pilot built by another vendor or our own team?</summary>
              <p>
                Yes. We assess the existing code, data and architecture, keep what is production-ready and rebuild only what isn't.
              </p>
            </details>
            <details className="q">
              <summary>Do you work with our existing cloud and AI models?</summary>
              <p>
                Yes. We are model- and cloud-neutral: Azure OpenAI, AWS Bedrock, Google Vertex AI, Anthropic, open-source models and on-premise deployments.
              </p>
            </details>
          </div>
          <div className="qcol">
            <details className="q">
              <summary>How do you keep our data secure?</summary>
              <p>
                Your data stays in your environment wherever possible, with role-based access, PII masking, encryption and audit logs. Every release passes governance checks before go-live.
              </p>
            </details>
            <details className="q">
              <summary>How do you measure success after go-live?</summary>
              <p>
                Success metrics and a baseline are agreed before build, such as time saved, accuracy, adoption and cost per transaction, and reported monthly.
              </p>
            </details>
            <details className="q">
              <summary>How much does AI implementation cost?</summary>
              <p>
                It depends on scope, data and integrations. The Sprint is fixed-price and produces an itemised estimate for the full rollout.
              </p>
            </details>
            <details className="q">
              <summary>Who owns the code and IP?</summary>
              <p>You do: source code, models, prompts, configurations and documentation.</p>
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
            30 minutes with a senior AI architect. We review your POC and tell you what stands between it and production.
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
            <button className="btn" type="submit">Get a POC-to-Production Assessment →</button>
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
