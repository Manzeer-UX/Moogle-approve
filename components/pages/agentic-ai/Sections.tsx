import type { CSSProperties } from "react";

export function TopSection() {
  return (
    <section className="band ohero" id="top">
      <div className="in">
        {" "}
        <div>
          {" "}
          <div className="crumb"><a href="/">Home</a><span>/</span><span>Solutions</span><span>/</span><b>Agentic Operations</b></div>
          {" "}
          <div className="eyebrow" style={{ marginTop: "22px" }}>AGENTIC AI DEVELOPMENT COMPANY</div>
          {" "}
          <h1 style={{ marginTop: "12px" }}>{"AI Agent Development Services "}<span className="grad">for Agentic Operations</span></h1>
          {" "}
          <p className="lede">
            We design, build and run AI agents that complete multi-step business processes inside your ERP, CRM and service platforms. You set what they may do; they log every action and ask for approval when it matters.
          </p>
          {" "}
          <div className="ctas">
            <a className="btn" href="#talk">Book an Agent Use-Case Workshop →</a>
            <a className="btn light" href="#s6">See how we keep agents in control ↓</a>
          </div>
          {" "}
          <div className="trust">
            <span><span className="ph">[number]</span>{" AI solutions delivered"}</span>
            <span>Built on open standards (MCP, A2A)</span>
            <span>Any model, any cloud</span>
            <span>Full code and IP ownership</span>
          </div>
          {" "}
        </div>
        {" "}
        <div className="con" aria-label="Agent run #2041 example">
          {" "}
          <div className="con-c"><i /><i /><i /><span>agents.yourcompany.com</span><em>Live</em></div>
          {" "}
          <div className="con-b">
            <div className="con-h"><b>Agent run #2041</b><span className="pill p-wn">Needs approval</span></div>
            {" "}
            <div className="rows">
              <div className="row ok"><i>✓</i>Read the request and attachments<em>0.4s</em></div>
              <div className="row ok"><i>✓</i>Checked records in 2 systems<em>1.2s</em></div>
              <div className="row ok"><i>✓</i>Applied your refund policy<em>passed</em></div>
              <div className="row wn"><i>!</i>$[x] is above the limit<em>sent to [manager]</em></div>
            </div>
            <div className="kp">
              <div><span>Done end to end</span><b>[x]%</b></div>
              <div><span>Average time</span><b>[x] min</b></div>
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
        <div className="eyebrow">Agents vs. chatbots vs. RPA</div>
        <h2>What Makes an AI Agent Different</h2>
        <p className="lede">
          A chatbot answers. A bot follows a script. An agent works toward a goal: it plans the steps, uses your systems, handles exceptions and checks its own work.
        </p>
        <div className="cmp-w">
          <div className="cmp" style={{ "--c": "4" } as CSSProperties}>
            <div className="cth" />
            <div className="cth">Chatbot / GenAI assistant</div>
            <div className="cth">RPA bot</div>
            <div className="cth hl">AI agent</div>
            <div className="ctd k">What it does</div>
            <div className="ctd">Answers questions, drafts text</div>
            <div className="ctd">Repeats fixed, rule-based clicks</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Plans and completes multi-step tasks toward a goal
            </div>
            <div className="ctd k">Handles exceptions</div>
            <div className="ctd">No; hands back to a human</div>
            <div className="ctd">No; breaks when screens or rules change</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Yes; reasons about the exception, escalates when unsure
            </div>
            <div className="ctd k">Uses your systems</div>
            <div className="ctd">Rarely; read-only at best</div>
            <div className="ctd">Yes, through the user interface</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Yes, through APIs and tools, with scoped permissions
            </div>
            <div className="ctd k">Unstructured input</div>
            <div className="ctd">Yes</div>
            <div className="ctd">No</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Yes: emails, PDFs, chats, images
            </div>
            <div className="ctd k">Learns from feedback</div>
            <div className="ctd">Limited</div>
            <div className="ctd">No</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Yes, through evaluation and human feedback loops
            </div>
            <div className="ctd k">Best for</div>
            <div className="ctd">{"Q&A and drafting"}</div>
            <div className="ctd">Stable, high-volume, rule-based steps</div>
            <div className="ctd hl">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Variable, judgment-heavy processes across systems
            </div>
          </div>
        </div>
        <p className="close">
          Most real processes need all three. We design agents that work alongside your existing chatbots and RPA, not in place of them.
        </p>
      </div>
    </section>
  );
}

export function S3Section() {
  return (
    <section className="band dark" id="s3">
      <div className="in">
        <div className="eyebrow">Why agent projects fail</div>
        <h2>Most Agent Projects Fail. Here's How Ours Don't.</h2>
        <div className="sts-g">
          <div>
            <p>
              Gartner predicts that by 2028, 33% of enterprise software applications will include agentic AI, up from less than 1% in 2024. It also predicts that over 40% of agentic AI projects will be canceled by the end of 2027, because of escalating costs, unclear business value or inadequate risk controls. (Gartner, June 2025)
            </p>
          </div>
          <div className="sts">
            <div className="st">
              <b>33%</b>
              <span>of enterprise software apps will include agentic AI by 2028, up from under 1% in 2024</span>
              <small>Gartner, June 2025</small>
            </div>
            <div className="st">
              <b>40%+</b>
              <span>of agentic AI projects will be canceled by the end of 2027</span>
              <small>Gartner, June 2025</small>
            </div>
          </div>
        </div>
        <div className="fix3">
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>Unclear business value</b>
            </div>
            <div className="fx-f">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              <p>
                We start from a process and a metric. Every agent has a baseline (cost per case, cycle time, error rate) agreed before build.
              </p>
            </div>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>Escalating costs</b>
            </div>
            <div className="fx-f">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              <p>
                We engineer for unit economics. Cost per completed task is tracked from the pilot, with model routing and caching to keep it down.
              </p>
            </div>
          </div>
          <div className="fx">
            <div className="fx-p">
              <svg className="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
              <b>Inadequate risk controls</b>
            </div>
            <div className="fx-f">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              <p>
                Control is designed in, not added later. Scoped permissions, approval thresholds, evaluation and audit logs come with the first release.
              </p>
            </div>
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
        <div className="eyebrow">Where agents run operations</div>
        <h2>Agentic Operations: Where AI Agents Do the Work</h2>
        <div className="ucs">
          <div className="uc">
            <span className="tag">insurance, healthcare</span>
            <b>Claims and case triage</b>
            <p>
              The agent reads the claim and attachments, checks policy and history, flags fraud signals and routes or settles straightforward cases.
            </p>
            <div className="hm">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
              </svg>
              <span>Humans approve payouts above a set threshold.</span>
            </div>
            <div className="mv"><small>Moves</small>cycle time, cost per claim.</div>
          </div>
          <div className="uc">
            <span className="tag">fintech, banking</span>
            <b>Customer onboarding and KYC</b>
            <p>
              The agent collects and verifies documents, screens against watchlists, opens accounts in core systems and chases missing information.
            </p>
            <div className="hm">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
              </svg>
              <span>Humans review flagged risks.</span>
            </div>
            <div className="mv"><small>Moves</small>time to onboard, drop-off rate.</div>
          </div>
          <div className="uc">
            <span className="tag">finance</span>
            <b>Invoice, PO and payment reconciliation</b>
            <p>
              The agent matches invoices to POs and receipts across ERP and email, resolves mismatches it can explain and queues the rest.
            </p>
            <div className="mv"><small>Moves</small>straight-through processing rate, days payable.</div>
          </div>
          <div className="uc">
            <span className="tag">shared services</span>
            <b>IT and HR service desk</b>
            <p>
              The agent resolves tickets end to end: password resets, access requests, laptop orders, policy questions. It acts in ServiceNow or Jira with scoped permissions.
            </p>
            <div className="mv"><small>Moves</small>first-contact resolution, ticket backlog.</div>
          </div>
          <div className="uc">
            <span className="tag">logistics, manufacturing</span>
            <b>Supply-chain exception handling</b>
            <p>
              The agent monitors shipments and inventory, detects delays, proposes re-routing or re-ordering and updates the ERP after approval.
            </p>
            <div className="mv"><small>Moves</small>on-time delivery, stock-outs.</div>
          </div>
          <div className="uc">
            <span className="tag">B2B</span>
            <b>Sales and account research</b>
            <p>
              The agent researches accounts, enriches CRM records, drafts tailored outreach and logs activity for reps to review.
            </p>
            <div className="mv"><small>Moves</small>rep hours saved, pipeline coverage.</div>
          </div>
        </div>
        <p className="close">
          Don't see your process? If it is high-volume, rules-plus-judgment and spans several systems, it is probably a good agent candidate.
        </p>
      </div>
    </section>
  );
}

export function S5Section() {
  return (
    <section className="band soft" id="s5">
      <div className="in">
        <div className="eyebrow">How an agent works</div>
        <h2>How Our AI Agents Work</h2>
        <p className="lede">
          Every agent we build follows the same controlled loop: understand the goal, plan, act through approved tools, check the result, and ask a human when the stakes are high.
        </p>
        <div className="aloop">
          <span>Understand the goal</span>
          <i>→</i>
          <span>Plan the steps</span>
          <i>→</i>
          <span>Act through approved tools</span>
          <i>→</i>
          <span>Check the result</span>
          <i>→</i>
          <span className="h">Ask a person when the stakes are high</span>
        </div>
        <div className="caps" style={{ "--cols": "3" } as CSSProperties}>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></svg>
            </span>
            <b>Planner and reasoning model</b>
            <p>
              Breaks a goal into steps and decides which tool to use next. Model chosen per task for accuracy, speed and cost.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5" /></svg>
            </span>
            <b>Tools via Model Context Protocol (MCP)</b>
            <p>
              Standard, permission-scoped connections to your ERP, CRM, databases, email and documents. The agent can only use the tools it is given.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" /></svg>
            </span>
            <b>Memory and knowledge</b>
            <p>
              Short-term task state plus retrieval from your policies, past cases and knowledge bases, so decisions are grounded in your rules.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <b>Multi-agent collaboration</b>
            <p>
              For complex processes, specialist agents (intake, verification, decision) hand work to each other through the Agent-to-Agent (A2A) protocol or an orchestrator.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <b>Guardrails and approval gates</b>
            <p>Policy checks on every input and action; anything above a risk threshold pauses for human approval.</p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /></svg>
            </span>
            <b>Observability</b>
            <p>
              Every step, tool call and decision is traced and logged, so you can replay exactly what the agent did and why.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S6Section() {
  return (
    <section className="band " id="s6">
      <div className="in">
        <div className="eyebrow">Graduated autonomy and guardrails</div>
        <h2>Autonomy You Grant Step by Step</h2>
        <p className="lede">
          Agents don't start with full autonomy. They earn it. Each agent moves up a level only when its measured accuracy meets the threshold you set, and you can move it back down at any time.
        </p>
        <div className="ladder">
          <div className="lad" style={{ "--i": "0" } as CSSProperties}>
            <span className="lv">Level 1</span>
            <b>Assist</b>
            <p>Gathers information and drafts the next step</p>
            <div className="hr">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
              </svg>
              <span>Does the work, using the draft</span>
            </div>
          </div>
          <div className="lad" style={{ "--i": "1" } as CSSProperties}>
            <span className="lv">Level 2</span>
            <b>Recommend</b>
            <p>Proposes every action with its reasoning</p>
            <div className="hr">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
              </svg>
              <span>Approves or rejects each action</span>
            </div>
          </div>
          <div className="lad" style={{ "--i": "2" } as CSSProperties}>
            <span className="lv">Level 3</span>
            <b>Act with approval</b>
            <p>Executes routine actions; pauses on high-risk ones</p>
            <div className="hr">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
              </svg>
              <span>Approves exceptions and high-value actions</span>
            </div>
          </div>
          <div className="lad" style={{ "--i": "3" } as CSSProperties}>
            <span className="lv">Level 4</span>
            <b>Act within limits</b>
            <p>Runs the process end to end inside set limits</p>
            <div className="hr">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
              </svg>
              <span>Reviews samples, alerts and dashboards</span>
            </div>
          </div>
          <div className="lad-ax"><span>Less autonomy</span><span>More autonomy, earned by measured accuracy</span></div>
        </div>
        <h3 className="sub3">The controls built into every agent</h3>
        <div className="caps" style={{ "--cols": "3" } as CSSProperties}>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5" /></svg>
            </span>
            <b>Least-privilege tool access</b>
            <p>Each agent gets only the tools and data scopes its task needs, tied to your identity provider.</p>
          </div>
          <div className="cap">
            <span className="t"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg></span>
            <b>Action thresholds</b>
            <p>
              {"Limits on value, volume and type of action (e.g. refunds above "}
              <span className="ph">[$500]</span>
              {" always need approval)."}
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <b>Input and output guardrails</b>
            <p>
              Checks for prompt injection, sensitive data, policy breaches and off-topic actions before anything executes.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24">
                <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6" />
              </svg>
            </span>
            <b>Human-in-the-loop queues</b>
            <p>
              Approvals and escalations arrive in tools your team already uses: Teams, Slack, email or your case system.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /></svg>
            </span>
            <b>Full audit trail</b>
            <p>
              Every plan, tool call, input, output and approval is logged and replayable, producing governance evidence for auditors.
            </p>
          </div>
          <div className="cap">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6" /></svg>
            </span>
            <b>Kill switch and rollback</b>
            <p>Pause any agent instantly; reversible actions can be rolled back.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S7Section() {
  return (
    <section className="band dark2" id="s7">
      <div className="in">
        <div className="eyebrow">Agent readiness gates</div>
        <h2>How We Prove an Agent Is Ready</h2>
        <p className="lede">Agents are tested like any critical system, against your real cases, before they touch production.</p>
        <div className="gates" style={{ "--gc": "3" } as CSSProperties}>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">01</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Task-success</b>
            <p>
              {"The agent completes "}
              <span className="ph">[≥ 90%]</span>
              {" of cases in a replay set of real historical cases correctly."}
            </p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">02</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Tool-use</b>
            <p>
              {"Correct tool, correct parameters, no unauthorised calls across "}
              <span className="ph">[500+]</span>
              {" test runs."}
            </p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">03</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Safety</b>
            <p>Red-team tests for prompt injection, data leakage and policy breaches pass.</p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">04</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Escalation</b>
            <p>The agent correctly hands over cases it should not decide, with no silent failures.</p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">05</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Cost and latency</b>
            <p>Cost per completed task and end-to-end time are within the agreed budget.</p>
          </div>
          <div className="gt">
            <div className="gt-h">
              <span className="gn">06</span>
              <span className="gp"><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>Pass</span>
            </div>
            <b>Operability</b>
            <p>Tracing, dashboards, alerts, kill switch and runbooks are live before go-live.</p>
          </div>
        </div>
        <p className="close">
          After launch, the same tests run continuously on sampled live cases, so you see accuracy and cost every week.
        </p>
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
            <h2>Start Small, Prove Value, Then Scale</h2>
            <p className="lede" />
            {" "}
            <a className="btn" href="#talk">Book an Agent Use-Case Workshop →</a>
          </div>
          {" "}
          <div className="of-r">
            <div className="off2">
              <div className="ofc">
                <span className="ofs">Step 1 · Free</span>
                <b>Agent Use-Case Workshop (60 minutes, free)</b>
                <p>
                  We map your candidate processes against volume, variability, systems involved and risk, and leave you with 3 ranked agent use cases, each with an estimated ROI and the autonomy level it can safely start at.
                </p>
              </div>
              {" "}
              <div className="ofc main">
                <span className="ofs">Step 2 · Fixed scope</span>
                <b>Agent Pilot (<span className="ph">[6–8]</span>{" weeks, fixed scope)"}</b>
                <p>One agent, one process, on your real data and systems. You get:</p>
                <ul className="ofl">
                  <li>
                    <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                    <span>
                      {"A working agent at Level 2 or 3 autonomy, connected to "}
                      <span className="ph">[1–2]</span>
                      {" core systems"}
                    </span>
                  </li>
                  <li>
                    <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                    <span>A replay test set built from your historical cases, with accuracy results</span>
                  </li>
                  <li>
                    <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                    <span>Guardrails, approval queues and a full audit trail</span>
                  </li>
                  <li>
                    <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                    <span>A cost-per-task model and ROI against your baseline</span>
                  </li>
                  <li>
                    <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
                    <span><b>A scale-up plan.</b>{" next autonomy level, next processes, run cost"}</span>
                  </li>
                </ul>
              </div>
            </div>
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
        <h2>How We Build and Run AI Agents</h2>
        <div className="tline">
          <div className="tl">
            <div className="tl-n"><span>01</span></div>
            <div className="tl-b"><b>Discover</b><p>Map the process, its systems, its exceptions and its metrics.</p></div>
            <div className="tl-d"><small>You get</small>Process map and baseline</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>02</span></div>
            <div className="tl-b">
              <b>Design</b>
              <p>Define the agent's goal, tools, permissions, autonomy level and escalation rules; threat-model it.</p>
            </div>
            <div className="tl-d"><small>You get</small>Agent specification and risk register</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>03</span></div>
            <div className="tl-b"><b>Build</b><p>Develop the agent, MCP tool connectors, memory and guardrails; set up tracing.</p></div>
            <div className="tl-d"><small>You get</small>Agent in a sandbox connected to test systems</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>04</span></div>
            <div className="tl-b"><b>Evaluate</b><p>Replay historical cases, red-team, test escalations and cost.</p></div>
            <div className="tl-d"><small>You get</small>Readiness-gate report</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>05</span></div>
            <div className="tl-b">
              <b>Launch</b>
              <p>
                Shadow mode first (agent proposes, humans act), then live at the agreed autonomy level with approval queues.
              </p>
            </div>
            <div className="tl-d"><small>You get</small>Live agent, runbooks, trained team</div>
          </div>
          <div className="tl">
            <div className="tl-n"><span>06</span></div>
            <div className="tl-b">
              <b>Operate and expand</b>
              <p>
                Monitor accuracy, cost and drift; raise autonomy as results allow; add the next process on the same platform.
              </p>
            </div>
            <div className="tl-d"><small>You get</small>Monthly performance and governance report</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function S10Section() {
  return (
    <section className="band soft" id="s10">
      <div className="in">
        <div className="eyebrow">Frameworks and protocols</div>
        <h2>Built on Current, Open Agent Standards</h2>
        <p className="lede">
          We choose the framework per use case and build on open protocols, so your agents aren't locked to one vendor or model.
        </p>
        <div className="tgs">
          <div className="tg">
            <b>Agent frameworks</b>
            <div className="chips">
              <span className="">LangGraph</span>
              <span className="">CrewAI</span>
              <span className="">Microsoft Agent Framework</span>
              <span className="">Google Agent Development Kit (ADK)</span>
              <span className="">OpenAI Agents SDK</span>
              <span className="">LlamaIndex</span>
            </div>
          </div>
          <div className="tg">
            <b>Protocols</b>
            <div className="chips">
              <span className="">Model Context Protocol (MCP) for tools and data</span>
              <span className="">Agent-to-Agent (A2A) for agent collaboration</span>
            </div>
          </div>
          <div className="tg">
            <b>Agent platforms</b>
            <div className="chips">
              <span className="">Amazon Bedrock AgentCore</span>
              <span className="">Azure AI Foundry Agent Service</span>
              <span className="">Google Vertex AI Agent Builder</span>
            </div>
          </div>
          <div className="tg">
            <b>Models</b>
            <div className="chips">
              <span className="">OpenAI</span>
              <span className="">Anthropic Claude</span>
              <span className="">Google Gemini</span>
              <span className="">Llama</span>
              <span className="">Mistral</span>
            </div>
          </div>
          <div className="tg">
            <b>Evaluation and observability</b>
            <div className="chips">
              <span className="pr">PRISM AI</span>
              <span className="">LangSmith</span>
              <span className="">Arize Phoenix</span>
              <span className="">OpenTelemetry</span>
            </div>
          </div>
        </div>
        <p className="fnote">Shown as examples. We build on the platforms you already use.</p>
      </div>
    </section>
  );
}

export function S11Section() {
  return (
    <section className="band dark" id="s11">
      <div className="in">
        <div className="eyebrow">Why MoogleLabs</div>
        <h2>Why Choose MoogleLabs as Your Agentic AI Development Company</h2>
        <div className="why">
          <div className="wy">
            <span>01</span>
            <div>
              <b>Operations first</b>
              <p>We start from your process and its numbers, not from a framework demo.</p>
            </div>
          </div>
          <div className="wy">
            <span>02</span>
            <div>
              <b>Control by design</b>
              <p>Graduated autonomy, least-privilege access and approvals are part of every build.</p>
            </div>
          </div>
          <div className="wy">
            <span>03</span>
            <div>
              <b>Real agents, not rebadged bots</b>
              <p>
                Our agents plan, use tools and handle exceptions; where simple RPA or a chatbot is the better answer, we will tell you.
              </p>
            </div>
          </div>
          <div className="wy">
            <span>04</span>
            <div>
              <b>Open and portable</b>
              <p>MCP, A2A and model-neutral design mean you can change models or frameworks without starting over.</p>
            </div>
          </div>
          <div className="wy">
            <span>05</span>
            <div>
              <b>We run them with you</b>
              <p>Monitoring, tuning and support after launch, with SLAs and monthly reporting.</p>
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
        <h2>Agents at work for our clients</h2>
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

export function S13Section() {
  return (
    <section className="band " id="s13">
      <div className="in">
        <div className="eyebrow">Industries and engagement models</div>
        <h2>An agent for every industry</h2>
        <div className="inds">
          <div className="ind"><b>Healthcare</b><p>Prior-authorization agent</p></div>
          <div className="ind"><b>Fintech and banking</b><p>KYC agent</p></div>
          <div className="ind"><b>Insurance</b><p>Claims triage agent</p></div>
          <div className="ind"><b>Logistics</b><p>Exception-handling agent</p></div>
          <div className="ind"><b>Manufacturing</b><p>Procurement agent</p></div>
          <div className="ind"><b>Real estate</b><p>Lease-abstraction agent</p></div>
          <div className="ind"><b>Retail and e-commerce</b><p>Returns agent</p></div>
          <div className="ind"><b>Education</b><p>Student-services agent</p></div>
        </div>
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
        <div className="ens" style={{ "--c": "3" } as CSSProperties}>
          <div className="en on">
            <span className="en-h">{"Fixed scope, "}<span className="ph">[6–8]</span>{" weeks"}</span>
            <b>Agent Pilot</b>
            <p>Proving one agent on one process</p>
          </div>
          <div className="en">
            <span className="en-h">Milestone-based, shared agent platform</span>
            <b>Agent program</b>
            <p>Rolling agents out across several processes</p>
          </div>
          <div className="en">
            <span className="en-h">Monthly retainer with SLAs</span>
            <b>Managed agent operations</b>
            <p>Running and improving live agents</p>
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
        <h2>AI Agent Development: what buyers ask us</h2>
        <div className="qs">
          <div className="qcol">
            <details className="q" open>
              <summary>What is agentic AI?</summary>
              <p>
                Agentic AI refers to AI systems that pursue a goal rather than just respond to a prompt. An AI agent plans the steps, uses tools and business systems, handles exceptions and checks its own results. In enterprises, agents complete multi-step processes such as claims triage or invoice reconciliation, with humans approving high-risk actions.
              </p>
            </details>
            <details className="q">
              <summary>How is agentic AI different from generative AI and chatbots?</summary>
              <p>
                Generative AI creates content, and chatbots answer questions. Agentic AI uses those language abilities to take action: it decides what to do next, calls your systems through approved tools and completes the task. A chatbot tells you the refund policy; an agent checks eligibility, issues the refund and updates the CRM.
              </p>
            </details>
            <details className="q">
              <summary>How do you stop an AI agent from taking a wrong or harmful action?</summary>
              <p>
                Through layered controls: least-privilege tool access, action thresholds, input and output guardrails, human approval for high-risk steps and a full audit trail. Agents also start at low autonomy and move up only after their measured accuracy meets your threshold. Any agent can be paused instantly.
              </p>
            </details>
            <details className="q">
              <summary>What are MCP and A2A, and why do they matter?</summary>
              <p>
                Model Context Protocol (MCP) is an open standard for connecting agents to tools and data. Agent-to-Agent (A2A) is an open protocol for agents to work with each other across frameworks. Building on both keeps your agents portable, easier to secure and free from lock-in to one vendor.
              </p>
            </details>
            <details className="q">
              <summary>Can AI agents work with legacy systems that have no API?</summary>
              <p>
                Yes. We connect through existing APIs where possible, add lightweight API layers or MCP servers where needed, and for older screen-based systems combine agents with RPA or computer-use automation, wrapped in the same permissions and logging.
              </p>
            </details>
          </div>
          <div className="qcol">
            <details className="q">
              <summary>What are multi-agent systems, and when do we need one?</summary>
              <p>
                A multi-agent system splits a complex process across specialist agents, for example intake, verification and decision, coordinated by an orchestrator. It helps when a process spans several teams or systems. For simpler processes, one well-scoped agent is cheaper and easier to control, and that is where we usually start.
              </p>
            </details>
            <details className="q">
              <summary>How do you measure an agent's accuracy and ROI?</summary>
              <p>
                Before build, we record a baseline: cost per case, cycle time and error rate. We test the agent on replayed historical cases, then track task success, escalation rate, cost per completed task and time saved in production, reported monthly.
              </p>
            </details>
            <details className="q">
              <summary>How long does it take to build an AI agent?</summary>
              <p>
                {"A first production agent on one process typically takes "}
                <span className="ph">[6–8]</span>
                {" weeks through our Agent Pilot, including integration, testing and a shadow-mode launch. Further agents on the same platform are faster because tools, guardrails and monitoring are reused."}
              </p>
            </details>
            <details className="q">
              <summary>How much does it cost to build and run an AI agent?</summary>
              <p>
                {"Cost depends on process complexity, integrations and volume. The Agent Pilot is fixed-scope, and it gives you a cost-per-task model so you know the run cost before scaling. "}
                <span className="ph">[Optional: add a price range if the team approves one.]</span>
              </p>
            </details>
            <details className="q">
              <summary>Which industries benefit most from AI agents?</summary>
              <p>
                Any industry with high-volume, judgment-heavy processes across several systems: insurance, healthcare, banking and fintech, logistics, manufacturing, real estate, retail and shared services such as finance, HR and IT.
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
          <a className="rl" href="/enterprise-workflow-automation">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 6h5v4H5zM14 14h5v4h-5zM7.5 10v4a2 2 0 0 0 2 2H14" /></svg>
            </span>
            <span><b>Workflow Automation</b><small>Automate work across your systems</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/ai-implementation-services">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 19c2-6 6-11 14-14-1 7-5 12-11 14zM5 19l4-4" /></svg>
            </span>
            <span><b>AI-to-Production</b><small>Take AI from pilot to secure production</small></span>
            <span className="a">→</span>
          </a>
          <a className="rl" href="/ai-security-governance">
            <span className="t">
              <svg className="ico" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>
            </span>
            <span><b>{"AI Security & Governance"}</b><small>Secure, compliant, controllable AI</small></span>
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
          <h2>Put Your First AI Agent to Work</h2>
          <p className="lede">
            Tell us which process eats the most time. In 60 minutes, we'll show you where an agent fits, what it can safely do on day one and what it's worth.
          </p>
          {" "}
          <ul>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              Where an agent fits in your process
            </li>
            <li>
              <svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
              What it can safely do on day one
            </li>
            <li><svg className="ico" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>What it is worth</li>
          </ul>
        </div>
        {" "}
        <form id="f" noValidate>
          {" "}
          <div className="fl">
            <label htmlFor="idea">Tell Us About the Process</label>
            <textarea id="idea" placeholder="e.g. Our team checks refund requests against policy and updates three systems by hand." />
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
            <button className="btn" type="submit">Book an Agent Use-Case Workshop →</button>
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
