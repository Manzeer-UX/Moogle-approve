import type { CSSProperties } from "react";

export function TopSection() {
  return (
    <section className="band ohero" id="top">
      <div className="in">
        {" "}
        <div>
          {" "}
          <div className="crumb"><a href="/">Home</a><span>/</span><span>Solutions</span><span>/</span><b>AI Testing</b></div>
          {" "}
          <div className="eyebrow" style={{ marginTop: "22px" }}>AI TESTING SERVICES</div>
          {" "}
          <h1 style={{ marginTop: "12px" }}>{"Enterprise AI Testing Services for LLMs, Agents "}<span className="grad">and ML Models</span></h1>
          {" "}
          <p className="lede">
            Prove your AI is accurate, safe, fair and robust before your users test it for you. We evaluate models, RAG applications and AI agents against measurable release gates, red-team them for security, and keep testing once they're live.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">{"Get an AI Evaluation & Red-Team Assessment →"}</a>
            <a className="btn light" href="#s6">See our release gates ↓</a>
          </div>
          {" "}
          <p className="micro">Share your AI system and use case; we'll propose the test plan and thresholds.</p>
          {" "}
          <div className="trust">
            <span><span className="ph">[ISTQB-certified testers]</span></span>
            <span>Mapped to NIST AI RMF and OWASP Top 10 for LLM Applications</span>
            <span>Evidence for governance</span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="con" aria-label="Release gates · v[2.3] example">
          {" "}
          <div className="con-c"><i /><i /><i /><span>evals.yourcompany.com</span><em>Live</em></div>
          {" "}
          <div className="con-b">
            <div className="con-h"><b>Release gates · v<span className="ph">[2.3]</span></b><span className="pill p-bd">Blocked</span></div>
            {" "}
            <div className="rows">
              <div className="row ok"><i>✓</i>Answer accuracy [93]%<em>≥ [90]%</em></div>
              <div className="row bd"><i>✕</i>Hallucination rate [3.1]%<em>≤ [2]%</em></div>
              <div className="row ok"><i>✓</i>Fairness gap [2] pts<em>≤ [5] pts</em></div>
              <div className="row ok"><i>✓</i>Critical red-team findings<em>0</em></div>
            </div>
            <div className="kp">
              <div><span>Test cases</span><b>[x]</b></div>
              <div><span>Issues caught</span><b>[x]</b></div>
              <div><span>Releases gated</span><b>[x]</b></div>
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
        <div className="eyebrow">Why AI needs a different kind of testing</div>
        <h2>Why Traditional QA Isn't Enough for AI</h2>
        <p className="def">
          Testing AI means measuring behavior across thousands of realistic and adversarial cases, setting thresholds the business agrees with, and checking again every time the model, prompt, data or world changes.
        </p>
        <div className="cmp-w">
          <div className="cmp" style={{ "--c": "3" } as CSSProperties}>
            <div className="cth" />
            <div className="cth">Traditional software testing</div>
            <div className="cth hl">AI testing</div>
            <div className="ctd k">Expected output</div>
            <div className="ctd">One correct answer</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A range of acceptable answers
            </div>
            <div className="ctd k">Pass criteria</div>
            <div className="ctd">Pass or fail</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Scores against agreed thresholds
            </div>
            <div className="ctd k">Failure modes</div>
            <div className="ctd">Bugs in code</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Hallucination, bias, drift, manipulation
            </div>
            <div className="ctd k">When to test</div>
            <div className="ctd">Before release</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Before release and continuously after
            </div>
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
        <div className="eyebrow">What we test</div>
        <h2>AI Systems We Test</h2>
        <div className="caps" style={{ "--cols": "4" } as CSSProperties}>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>LLM and generative AI applications</b>
            <p>
              Chatbots, copilots and content generators: answer quality, hallucination, tone, safety and policy compliance.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z" /></svg></span>
            <b>RAG and knowledge assistants</b>
            <p>
              Retrieval accuracy, groundedness in source documents, citation correctness and permission-aware answers.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <b>AI agents and multi-agent systems</b>
            <p>
              Task success, correct tool use, safe actions, escalation to humans and behavior over multi-step workflows.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
              </svg>
            </span>
            <b>Machine learning models</b>
            <p>
              Classification, prediction, scoring, vision and NLP models: accuracy, fairness, robustness, explainability and drift.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S4Section() {
  return (
    <section className="band " id="s4">
      <div className="in">
        <div className="eyebrow">AI testing services</div>
        <h2>Our AI Testing Services</h2>
        <div className="caps" style={{ "--cols": "2" } as CSSProperties}>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>LLM output evaluation</b>
            <p>
              Accuracy, relevance, completeness, tone and policy compliance of generated answers, scored on real and edge-case questions.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10" /></svg>
            </span>
            <b>Hallucination and groundedness testing</b>
            <p>
              We check whether answers are supported by the source documents and data, and measure how often the system invents facts.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" /></svg></span>
            <b>RAG retrieval testing</b>
            <p>Whether the right passages are found, ranked and cited, including with access permissions applied.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <b>AI agent testing</b>
            <p>
              Task success, correct tool selection and parameters, safe handling of exceptions, and correct escalation, replayed on historical cases.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></svg></span>
            <b>Data and model validation</b>
            <p>Data integrity, train/test leakage, accuracy and generalization for ML models.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
              </svg>
            </span>
            <b>Bias and fairness testing</b>
            <p>
              Performance compared across groups to find and reduce unfair outcomes, aligned with NIST AI RMF and IEEE 7000 guidance.
            </p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg></span>
            <b>Explainability testing</b>
            <p>
              Whether model decisions can be explained to users, auditors and regulators, using techniques such as SHAP and feature attribution.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" /></svg>
            </span>
            <b>Robustness and adversarial testing</b>
            <p>Behavior under noisy, unusual or deliberately manipulated inputs.</p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M12 14l4-4M4 18a9 9 0 1 1 16 0" /></svg></span>
            <b>AI performance and load testing</b>
            <p>Latency, throughput and cost per request at peak load, for models and full AI applications.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <b>AI security testing and red teaming</b>
            <p>Prompt injection, jailbreaks, data leakage and unsafe tool use.</p>
          </div>
        </div>
        <p className="close">
          Looking to use AI to speed up testing of your software?
          <a className="go" href="/ai-quality-engineering">AI Quality Engineering →</a>
        </p>
      </div>
    </section>
  );
}

export function S5Section() {
  return (
    <section className="band " id="s5">
      <div className="in">
        <div className="eyebrow">How we evaluate AI</div>
        <h2>How We Evaluate AI: A Repeatable Method</h2>
        <p className="lede">Every engagement follows the same evaluation loop, so results are comparable release after release.</p>
        <div className="loopw">
          <div className="loop">
            <div className="ring" />
            <div className="lp" style={{ "--a": "-90.0deg" } as CSSProperties}><span>1</span><b>Define success</b></div>
            <div className="lp" style={{ "--a": "-30.0deg" } as CSSProperties}><span>2</span><b>Build test sets</b></div>
            <div className="lp" style={{ "--a": "30.0deg" } as CSSProperties}><span>3</span><b>Run evaluations</b></div>
            <div className="lp" style={{ "--a": "90.0deg" } as CSSProperties}><span>4</span><b>Gate the release</b></div>
            <div className="lp" style={{ "--a": "150.0deg" } as CSSProperties}><span>5</span><b>Monitor in production</b></div>
            <div className="lp" style={{ "--a": "210.0deg" } as CSSProperties}><span>6</span><b>Learn from failures</b></div>
            <div className="core"><small>Release gate</small><b>Pass or block</b></div>
          </div>
          <ol className="lpl">
            <li>
              <b>Define success.</b>
              {" Agree with your business, risk and compliance owners what \"good\" means for this use case, and the thresholds for release."}
            </li>
            <li>
              <b>Build test sets.</b>
              {" A golden dataset of real cases with expected answers, plus edge cases and adversarial prompts."}
            </li>
            <li>
              <b>Run evaluations.</b>
              {" Automated metrics, LLM-as-judge scoring calibrated against human reviewers, and expert human review where it matters."}
            </li>
            <li>
              <b>Gate the release.</b>
              {" Results are compared to thresholds; anything that misses a gate is blocked, with the failing cases shown."}
            </li>
            <li><b>Monitor in production.</b>{" Live traffic is sampled and scored continuously."}</li>
            <li>
              <b>Learn from failures.</b>
              {" Every new failure becomes a test case, so the test set gets stronger over time."}
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export function S6Section() {
  return (
    <section className="band dark2" id="s6">
      <div className="in">
        <div className="eyebrow">Release gates and metrics</div>
        <h2>Release Gates: How We Decide Your AI Is Ready</h2>
        <p className="lede">
          "It looks good in the demo" isn't a release criterion. Every AI system we test is measured against gates agreed with you before testing starts.
        </p>
        <div className="gates" style={{ "--gc": "4" } as CSSProperties}>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">01</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Accuracy / task success</b>
            <p>Correct answers or completed tasks on the golden set</p>
            <div className="thr"><small>Threshold</small><span className="ph">[≥ 90%]</span></div>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">02</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Groundedness</b>
            <p>Share of answers fully supported by sources</p>
            <div className="thr"><small>Threshold</small><span className="ph">[≥ 95%]</span></div>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">03</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Hallucination rate</b>
            <p>Share of answers with unsupported claims</p>
            <div className="thr"><small>Threshold</small><span className="ph">[≤ 2%]</span></div>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">04</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Fairness</b>
            <p>Performance gap between user groups</p>
            <div className="thr"><small>Threshold</small>{"Within "}<span className="ph">[5]</span>{" percentage points"}</div>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">05</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Safety and security</b>
            <p>Red-team attacks that succeed</p>
            <div className="thr">
              <small>Threshold</small>
              <span className="ph">[0]</span>
              {" critical, "}
              <span className="ph">[≤ 1%]</span>
              {" overall"}
            </div>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">06</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Robustness</b>
            <p>Accuracy drop under noisy or unusual inputs</p>
            <div className="thr"><small>Threshold</small><span className="ph">[≤ 5]</span>{" points"}</div>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">07</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Performance</b>
            <p>p95 latency and cost per request at peak load</p>
            <div className="thr"><small>Threshold</small>{"p95 under "}<span className="ph">[2]</span>{" s; cost within budget"}</div>
          </div>
        </div>
        <p className="close">If a release misses a gate, you see exactly which cases failed and why, and what to fix.</p>
      </div>
    </section>
  );
}

export function S7Section() {
  return (
    <section className="band soft" id="s7">
      <div className="in">
        <div className="split">
          <div>
            <div className="eyebrow">AI red teaming</div>
            <h2>AI Red Teaming: We Attack Your AI Before Someone Else Does</h2>
            <p className="lede">
              Our red team tries to make your AI misbehave the way a real attacker or careless user would, using the OWASP Top 10 for LLM Applications as a baseline and adding attacks specific to your use case.
            </p>
          </div>
          <div>
            <ul className="chk">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Prompt injection and jailbreaks.</b>
                  {" direct and indirect (hidden in documents, emails or web pages)."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Sensitive data leakage.</b>
                  {" attempts to extract personal data, secrets or other users' information."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Unsafe tool use by agents.</b>{" tricking an agent into actions outside its permissions."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Harmful or off-policy content.</b>{" outputs that breach your policies, brand or regulations."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Model and system abuse.</b>
                  {" excessive usage, denial-of-wallet and manipulation of retrieval sources."}
                </span>
              </li>
            </ul>
            <p className="close">
              <strong>Deliverable:</strong>
              {" a findings report rated by severity, with reproducible examples and recommended fixes, plus a re-test after fixes."}
            </p>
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
        <div className="prose">
          <div>
            <div className="eyebrow">Continuous evaluation in production</div>
            <h2>Testing That Continues After Launch</h2>
          </div>
          <div>
            <p className="lede">
              Models change, prompts change, data changes, and so does user behavior. We build evaluation into your CI/CD pipeline so every model, prompt or retrieval change is tested before release, and we sample live traffic to track accuracy, hallucination, drift and safety in production. When scores move, you get an alert and the failing examples, not a vague warning.
            </p>
            <a className="go" href="/ai-cloud-engineering">{"AI Cloud & Reliability Engineering →"}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S9Section() {
  return (
    <section className="band soft" id="s9">
      <div className="in">
        <div className="eyebrow">Industry and compliance testing</div>
        <h2>AI Testing for Regulated Industries</h2>
        <div className="inds">
          <div className="ind">
            <b>Healthcare</b>
            <p>
              Diagnostic and clinical AI tested for accuracy and fairness across patient groups, with PHI-safe test data, supporting HIPAA and FDA expectations.
            </p>
          </div>
          <div className="ind">
            <b>Financial services</b>
            <p>
              Fraud, credit and KYC models tested for false positives, bias and explainability, supporting PCI-DSS and model-risk practices.
            </p>
          </div>
          <div className="ind">
            <b>Insurance</b>
            <p>Claims and underwriting AI tested for consistency, fairness and auditability of decisions.</p>
          </div>
          <div className="ind">
            <b>Automotive and industrial</b>
            <p>Perception and safety-related systems tested against scenarios aligned with ISO 26262.</p>
          </div>
          <div className="ind">
            <b>Any AI placed on the EU market</b>
            <p>
              {"Test evidence that supports EU AI Act documentation, accuracy and robustness requirements. → AI Security & Governance"}
            </p>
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
            <h2>{"Start With an AI Evaluation & Red-Team Assessment"}</h2>
            <p className="lede">
              {"In "}
              <span className="ph">[2–4]</span>
              {" weeks, we test one AI system end to end and tell you, with evidence, whether it's ready, and what to fix if it isn't."}
            </p>
            {" "}
            <a className="btn" href="#talk">{"Get an AI Evaluation & Red-Team Assessment →"}</a>
          </div>
          {" "}
          <div className="of-r">
            <div className="ofk">What you get</div>
            <ul className="ofl">
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Agreed success criteria and thresholds.</b>{" for your use case."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>A golden test set.</b>{" built from your real cases, which you keep."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span>
                  <b>Evaluation report.</b>
                  {" accuracy, groundedness, hallucination, fairness and performance against the gates."}
                </span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Red-team findings.</b>{" rated by severity, with reproducible examples."}</span>
              </li>
              <li>
                <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                <span><b>Fix plan and re-test.</b>{" , plus a recommendation for continuous evaluation."}</span>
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
        <h2>Our Six-Step AI Testing Process</h2>
        <div className="tline">
          <div className="tl">
            <div className="tl-n"><span>01</span></div>
            <div className="tl-b"><b>Scope</b><p>Understand the AI system, its users, risks and regulations.</p></div>
            <div className="tl-d"><small>You get</small>Test strategy</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>02</span></div>
            <div className="tl-b">
              <b>Define criteria</b>
              <p>Agree metrics and release thresholds with business, risk and compliance owners.</p>
            </div>
            <div className="tl-d"><small>You get</small>Signed-off release gates</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>03</span></div>
            <div className="tl-b">
              <b>Build test assets</b>
              <p>Golden datasets, edge cases, adversarial prompts and evaluation harness.</p>
            </div>
            <div className="tl-d"><small>You get</small>Reusable test suite</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>04</span></div>
            <div className="tl-b"><b>Test</b><p>Run evaluations, bias and robustness tests, performance tests and red teaming.</p></div>
            <div className="tl-d"><small>You get</small>Results against each gate</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>05</span></div>
            <div className="tl-b">
              <b>Report and fix</b>
              <p>Prioritized findings with examples; support the team through fixes; re-test.</p>
            </div>
            <div className="tl-d"><small>You get</small>Evaluation report and audit evidence</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>06</span></div>
            <div className="tl-b"><b>Automate and monitor</b><p>Plug evaluations into CI/CD and production monitoring.</p></div>
            <div className="tl-d"><small>You get</small>Continuous evaluation in place</div>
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
        <h2>Why MoogleLabs for AI Testing</h2>
        <div className="why">
          <div className="wy">
            <span>01</span>
            <div>
              <b>Evidence, not opinions</b>
              <p>Every result is measured against thresholds you agreed in advance.</p>
            </div>
          </div>
          <div className="wy">
            <span>02</span>
            <div>
              <b>Built for GenAI and agents</b>
              <p>
                We test hallucination, groundedness, prompt injection and multi-step agent behavior, not just classic ML accuracy.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>03</span>
            <div>
              <b>Independent and thorough</b>
              <p>Our testers weren't the builders, so they look for what breaks.</p>
            </div>
          </div>
          <div className="wy">
            <span>04</span>
            <div>
              <b>Testing that keeps going</b>
              <p>Evaluation in CI/CD and on live traffic, not a one-off sign-off.</p>
            </div>
          </div>
          <div className="wy">
            <span>05</span>
            <div>
              <b>Compliance-ready evidence</b>
              <p>Results and documentation that feed your governance program and.</p>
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
        <h2>What testing caught before launch</h2>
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
            <span className="en-h">{"Fixed scope, "}<span className="ph">[2–4]</span>{" weeks"}</span>
            <b>{"AI Evaluation & Red-Team Assessment"}</b>
            <p>One system near launch or live</p>
          </div>
          <div className="en">
            <span className="en-h">Per release or sprint</span>
            <b>Release testing</b>
            <p>Ongoing releases of AI features</p>
          </div>
          <div className="en"><span className="en-h">Monthly service</span><b>Continuous evaluation</b><p>Live AI systems</p></div>
          <div className="en">
            <span className="en-h">Fixed scope</span>
            <b>Red-team exercise</b>
            <p>Security assurance before launch or audit</p>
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
        <h2>AI Testing Services: what buyers ask us</h2>
        <div className="qs">
          <div className="qcol">
            <details className="q" open>
              <summary>What are AI testing services?</summary>
              <p>
                AI testing services evaluate AI systems (machine learning models, LLM and RAG applications, and AI agents) for accuracy, safety, fairness, robustness, performance and compliance. Unlike traditional QA, they measure behavior across many realistic and adversarial cases against agreed thresholds, before release and continuously in production.
              </p>
            </details>
            <details className="q">
              <summary>How do you test LLM applications?</summary>
              <p>
                We agree success criteria, build a golden dataset of real questions with expected answers, add edge cases and adversarial prompts, then score outputs using automated metrics, LLM-as-judge calibrated against human reviewers, and expert review. Results are compared with release thresholds, and the tests run again on every change.
              </p>
            </details>
            <details className="q">
              <summary>How do you measure hallucination?</summary>
              <p>
                We check each answer's claims against the source documents or data it should rely on. The share of answers containing unsupported claims is the hallucination rate, and the share fully supported is groundedness. Both are tracked per release and on sampled live traffic.
              </p>
            </details>
            <details className="q">
              <summary>What is AI red teaming?</summary>
              <p>
                AI red teaming is structured attack testing of an AI system. Testers try prompt injection, jailbreaks, data extraction, unsafe agent actions and harmful outputs, the way real attackers or careless users would, then report findings by severity with reproducible examples and fixes.
              </p>
            </details>
            <details className="q">
              <summary>How do you test AI agents?</summary>
              <p>
                We replay real historical cases and scenario scripts, then measure task success, whether the right tools were called with the right parameters, how exceptions were handled, and whether the agent escalated when it should. We also red-team agents for unsafe or out-of-scope actions.
              </p>
            </details>
            <details className="q">
              <summary>How do you test AI for bias?</summary>
              <p>
                We compare performance and outcomes across relevant groups, such as age, gender or region where lawful and appropriate, using fairness metrics agreed with your risk team. Gaps above the threshold are investigated back to data or model causes, fixed and re-tested.
              </p>
            </details>
          </div>
          <div className="qcol">
            <details className="q">
              <summary>What is the difference between AI testing and AI-powered test automation?</summary>
              <p>
                AI testing checks whether an AI system behaves correctly. AI-powered test automation uses AI to test ordinary software faster, for example by generating test cases or self-healing scripts. We offer both; the second is covered on our AI Quality Engineering page.
              </p>
            </details>
            <details className="q">
              <summary>How long does AI testing take?</summary>
              <p>
                {"An initial evaluation and red-team assessment of one AI system typically takes "}
                <span className="ph">[2–4]</span>
                {" weeks; broader programs take "}
                <span className="ph">[2–8]</span>
                {" weeks depending on the number of systems, data access and compliance needs. After that, continuous evaluation runs automatically with every release."}
              </p>
            </details>
            <details className="q">
              <summary>Can you integrate AI testing into our existing QA and CI/CD?</summary>
              <p>
                Yes. We add AI evaluation suites to your existing pipelines and test management tools, so model, prompt and data changes are tested automatically alongside your regular test runs, with human review where needed.
              </p>
            </details>
            <details className="q">
              <summary>Can you provide documentation for compliance audits?</summary>
              <p>
                Yes. We provide test strategies, release-gate definitions, results, red-team findings and re-test evidence, mapped to frameworks such as the EU AI Act, NIST AI RMF and sector regulations, ready for auditors and your governance program.
              </p>
            </details>
            <details className="q">
              <summary>How do you handle personal data during testing?</summary>
              <p>
                We avoid live personal data wherever possible, using anonymized, masked or synthetic data. Where real data is needed, it stays in your environment under restricted access, with audit trails of every test run.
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
          <a className="rl" href="/ai-quality-engineering">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg></span>
            <span><b>AI Quality Engineering</b><small>AI-powered QA for your software</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/ai-security-governance">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <span><b>{"AI Security & Governance"}</b><small>Secure, compliant, controllable AI</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/ai-implementation-services">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 19c2-6 6-11 14-14-1 7-5 12-11 14zM5 19l4-4" /></svg>
            </span>
            <span><b>AI-to-Production</b><small>Take AI from pilot to secure production</small></span>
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
          <h2>Know your AI is ready, with evidence.</h2>
          <p className="lede">Share your AI system and use case; we'll propose the test plan and thresholds.</p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              The biggest risks in your AI system
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Release gates that fit your use case
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              A test plan, timeline and cost
            </li>
          </ul>
        </div>
        {" "}
        <form id="f" noValidate>
          {" "}
          <div className="fl">
            <label htmlFor="idea">What AI system are you about to launch?</label>
            <textarea id="idea" placeholder="e.g. A customer assistant that answers policy questions from our documents." />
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
            <button className="btn" type="submit">{"Get an AI Evaluation & Red-Team Assessment →"}</button>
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
