/*
 * Home page copy.
 * Text comes from "Moogle Home Page" content brief (PDF).
 * Items marked SAMPLE are synthetic placeholders for sections the brief only names
 * (case studies, tech stack, testimonials, stage time frames, industry use cases) —
 * replace them with real data before launch.
 */

export const ICONS = {
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
  rocket: "M5 19c2-6 6-11 14-14-1 7-5 12-11 14zM5 19l4-4",
  db: "M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
  shieldCheck: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  trend: "M4 19h16M6 15l4-4 3 3 5-6",
  cube: "M12 2l9 5v10l-9 5-9-5V7z",
  bot: "M12 8V4M8 4h8M5 8h14v11H5zM9 13h.01M15 13h.01M9 17h6",
  flow: "M5 6h5v4H5zM14 14h5v4h-5zM7.5 10v4a2 2 0 0 0 2 2H14",
  cloud: "M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z",
  flask: "M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3",
  check: "M5 12l5 5L20 7",
  chain: "M7 7h4v4H7zM13 13h4v4h-4zM11 9h4v2M9 11v4h2",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v4l3 2",
  lock: "M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10zM8 11h2l1-2 2 4 1-2h2",
  truck: "M3 6h11v10H3zM14 9h4l3 3v4h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  card: "M3 6h18v12H3zM3 10h18M7 15h4",
  cap: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
  home: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5",
  factory: "M3 21V10l6 4V10l6 4V6l6 4v11zM7 17h2M12 17h2M17 17h2",
  umbrella: "M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 12v7a2 2 0 0 1-4 0",
  crane: "M4 21h8M8 21V5h12M8 5l4-2v2M18 5v6M16 11h4v3h-4z",
  gov: "M3 21h18M5 21v-9M10 21v-9M14 21v-9M19 21v-9M3 10l9-6 9 6z",
} as const;
export type IconName = keyof typeof ICONS;

export const HERO = {
  eyebrow: "Enterprise AI Engineering",
  title: ["Move", "from", "experimental", "AI", "to", "Production-grade", "Intelligence"],
  gradFrom: 5, // words from this index render with the brand gradient
  lede:
    "Most enterprise AI initiatives stall between proof-of-concept and deployment. As an AI/ML development company, we engineer secure, governed, and cost-efficient AI platforms integrated directly into your core operational infrastructure that are built to perform reliably at scale.",
  primary: { label: "Discuss Your AI Roadmap", href: "#talk" },
  secondary: { label: "Explore Solutions Below ↓", href: "#solutions" },
  pickerTitle: "Where is your AI roadmap encountering friction?",
  pickerHint: "Pick one to start",
  challenges: [
    { q: "We know AI can help, but where should we start?", tag: "Enterprise AI Strategy", href: "/where-to-start", icon: "bulb", tone: "c-blue" },
    { q: "Our AI pilots aren’t reaching production.", tag: "AI PoC-to-Production", href: "/ai-pilot-to-production", icon: "rocket", tone: "c-green" },
    { q: "How can we make sense of complex, unstructured, and growing data?", tag: "AI-Ready Data Foundation", href: "/ai-ready-data", icon: "db", tone: "c-violet" },
    { q: "How do we make AI secure, compliant and controllable?", tag: "AI Security & Governance", href: "/ai-security-compliance", icon: "shieldCheck", tone: "c-ind" },
    { q: "Our AI costs are growing, but the value isn’t clear.", tag: "AI Value Optimization", href: "/ai-value", icon: "trend", tone: "c-orange" },
  ] as { q: string; tag: string; href: string; icon: IconName; tone: string }[],
};

export const TRUST = {
  label: "Trusted by teams at",
  // Client names from the existing site, shown as logo-style wordmarks until approved logo files are supplied.
  logos: [
    { name: "MetLife", mark: "circle" },
    { name: "IHG", mark: "square" },
    { name: "Schreiber", mark: "drop" },
    { name: "Boldt", mark: "tri" },
    { name: "Greensight", mark: "leaf" },
    { name: "CoOptimal", mark: "ring" },
    { name: "Pratham International", mark: "globe" },
    { name: "Ceretech", mark: "hex" },
    { name: "Colossal", mark: "square" },
    { name: "Faith", mark: "circle" },
    { name: "Tweet/Garot", mark: "tri" },
  ],
};

export const SERVICES = {
  eyebrow: "Services",
  title: "Capabilities &",
  titleGrad: "Solutions",
  intro: "Four capability areas, one accountable team. Each solution stands on its own and is engineered to work with the rest.",
  categories: [
    {
      n: "01",
      name: "Build & Scale AI",
      desc: "Transform models from lab experiments into resilient, revenue-generating enterprise software with our AI/ML services.",
      items: [
        { name: "AI Implementation Services", href: "/ai-implementation-services", icon: "rocket", desc: "Deploy production-grade machine learning models into live environments with hardened security, minimal latency, and measurable business ROI." },
        { name: "Enterprise Intelligence", href: "/enterprise-ai-solutions", icon: "cube", desc: "Unify predictive analytics and custom LLMs across operational workflows to accelerate executive decision-making and automate complex problem-solving." },
        { name: "Agentic Operations", href: "/agentic-ai", icon: "bot", desc: "Deploy autonomous AI agents that orchestrate multi-step business logic, interact with enterprise software, and execute complex workflows reliably." },
        { name: "Workflow Automation", href: "/enterprise-workflow-automation", icon: "flow", desc: "Eliminate manual bottlenecks with enterprise workflow automation that integrates intelligent agents across legacy architectures, enterprise ERPs, and modern cloud applications." },
      ],
    },
    {
      n: "02",
      name: "Data Engineering & Cloud Infrastructure",
      desc: "Build the high-throughput, governed pipelines through specialized data engineering services and resilient cloud architectures.",
      items: [
        { name: "AI-Ready Data Foundation", href: "/data-engineering-services", icon: "db", desc: "Consolidate siloed enterprise data into structured, clean, and vector-indexed pipelines ready for high-accuracy model training and retrieval." },
        { name: "AI Cloud & Reliability", href: "/ai-cloud-engineering", icon: "cloud", desc: "Combine AI cloud engineering, continuous MLOps pipelines, and infrastructure guardrails for zero-downtime model serving at scale." },
      ],
    },
    {
      n: "03",
      name: "Trust, Quality & Verification",
      desc: "De-risk deployment through comprehensive compliance, model security, and quality assurance.",
      items: [
        { name: "AI Security & Governance", href: "/ai-security-governance", icon: "shield", desc: "Protect proprietary intellectual property, eliminate hallucinations, and enforce strict regulatory compliance through continuous model monitoring and guardrails." },
        { name: "AI Testing", href: "/ai-testing-services", icon: "flask", desc: "Stress-test model accuracy, safety limits, and edge-case behavior before launch to prevent hallucination, drift, and unexpected runtime failures." },
        { name: "AI Quality Engineering", href: "/ai-quality-engineering", icon: "check", desc: "Accelerate traditional software release cycles using AI-driven automated testing, intelligent test design, and continuous regression analysis." },
      ],
    },
    {
      n: "04",
      name: "Decentralized Architecture",
      desc: "Ensure tamper-proof provenance, data sovereignty, and distributed execution.",
      items: [
        { name: "Web3 & Decentralized AI", href: "/blockchain-web3-solutions", icon: "chain", desc: "Combine distributed ledgers with artificial intelligence to ensure cryptographic data provenance, secure compute sharing, and verifiable model execution." },
      ],
    },
  ] as { n: string; name: string; desc: string; items: { name: string; href: string; icon: IconName; desc: string }[] }[],
};

export const INDUSTRIES = {
  eyebrow: "Industries We Serve",
  title: "Intelligence tailored to how your sector",
  titleGrad: "actually operates.",
  // SAMPLE: use cases per industry are synthetic placeholders.
  list: [
    { name: "Healthcare", icon: "heart", tone: "t-o", uses: ["Clinical documentation AI", "Prior-auth automation", "Patient triage assistants"] },
    { name: "Logistics & Supply Chain", icon: "truck", tone: "t-b", uses: ["Demand forecasting", "Route optimization", "Shipment exception agents"] },
    { name: "Fintech", icon: "card", tone: "t-g", uses: ["Fraud & AML detection", "Credit risk models", "KYC document processing"] },
    { name: "EdTech", icon: "cap", tone: "t-v", uses: ["Adaptive learning paths", "AI tutoring copilots", "Automated assessment"] },
    { name: "Real Estate", icon: "home", tone: "t-o", uses: ["Property valuation models", "Lease abstraction", "Lead qualification agents"] },
    { name: "Manufacturing", icon: "factory", tone: "t-b", uses: ["Predictive maintenance", "Visual quality inspection", "Production planning"] },
    { name: "Insurance", icon: "umbrella", tone: "t-g", uses: ["Claims triage & FNOL", "Underwriting assistants", "Policy document search"] },
    { name: "Construction", icon: "crane", tone: "t-v", uses: ["Bid & tender analysis", "Site safety monitoring", "Schedule risk forecasting"] },
    { name: "Government", icon: "gov", tone: "t-o", uses: ["Citizen service assistants", "Records digitization", "Policy & compliance search"] },
  ] as { name: string; icon: IconName; tone: string; uses: string[] }[],
};

export const CASES = {
  eyebrow: "Case Studies",
  title: "Work we've delivered.",
  titleGrad: "Proof, not promises.",
  // SAMPLE: synthetic case studies — replace with approved client stories.
  list: [
    {
      tone: "c1", industry: "Insurance", client: "Mid-market P&C insurer",
      title: "Claims intake agent in production",
      body: "Replaced manual first-notice-of-loss triage with a governed document AI pipeline wired into the core claims system.",
      metric: "62%", result: "faster claims triage", stack: ["RAG", "Azure OpenAI", "Guardrails"],
    },
    {
      tone: "c2", industry: "Logistics", client: "Regional 3PL provider",
      title: "Forecasting platform on a unified data layer",
      body: "Consolidated 14 siloed WMS and ERP feeds into a governed lakehouse powering SKU-level demand forecasts.",
      metric: "3.4×", result: "forecast accuracy uplift", stack: ["Databricks", "MLflow", "dbt"],
    },
    {
      tone: "c3", industry: "Manufacturing", client: "Industrial components maker",
      title: "Visual inspection moved from pilot to 6 lines",
      body: "Took a stalled computer-vision PoC to a monitored, edge-deployed system with drift alerts and retraining loops.",
      metric: "$1.8M", result: "annual scrap reduction", stack: ["Edge MLOps", "PyTorch", "Kubernetes"],
    },
  ],
};

export const PLATFORM = {
  eyebrow: "End-to-End Enterprise Delivery",
  title: "One unified team across the full enterprise AI lifecycle.",
  lede: "One team across the whole AI stack, backed by our own platform and product suite.",
  stack: ["AI", "Data", "Engineering", "Cloud", "Security", "Governance", "Automation"],
};

export const TECH = {
  eyebrow: "Technology Ecosystem",
  title: "Engineered to integrate with your",
  titleGrad: "existing enterprise stack.",
  intro: "We work inside the platforms you already run, cloud, data, models and business systems, rather than asking you to rebuild around ours.",
  // SAMPLE: representative tooling — confirm the final list.
  groups: [
    { name: "Cloud & Compute", tone: "t-b", tools: ["AWS", "Microsoft Azure", "Google Cloud", "Oracle Cloud", "Kubernetes"] },
    { name: "Foundation Models", tone: "t-o", tools: ["OpenAI GPT", "Anthropic Claude", "Google Gemini", "Meta Llama", "Mistral"] },
    { name: "Data & Lakehouse", tone: "t-g", tools: ["Snowflake", "Databricks", "BigQuery", "Apache Kafka", "dbt"] },
    { name: "Vector & Retrieval", tone: "t-v", tools: ["Pinecone", "Weaviate", "pgvector", "Elasticsearch", "Azure AI Search"] },
    { name: "MLOps & LLMOps", tone: "t-b", tools: ["MLflow", "Kubeflow", "SageMaker", "Vertex AI", "Azure ML"] },
    { name: "Agents & Orchestration", tone: "t-o", tools: ["LangGraph", "LlamaIndex", "Semantic Kernel", "Temporal", "Airflow"] },
    { name: "Enterprise Systems", tone: "t-g", tools: ["SAP", "Salesforce", "ServiceNow", "Workday", "Dynamics 365"] },
    { name: "Security & Observability", tone: "t-v", tools: ["Okta", "HashiCorp Vault", "Datadog", "Grafana", "OpenTelemetry"] },
  ],
};

export const STAGES = {
  eyebrow: "Delivery Stages",
  title: "The 7 Delivery Stages",
  lede: "Seven stages, one accountable team, each with a defined time frame. Pick a stage to see what we engineer and which challenges it solves.",
  footnote: "Security, data and AI governance checks run at every stage, not just at the end.",
  // Time frames are SAMPLE estimates for a typical 8–16 week engagement.
  list: [
    {
      n: "01", name: "Discover", time: "Week 1–2",
      focus: "Commercial Feasibility & Technical Scoping",
      exec: "We audit data readiness, legacy architecture constraints, and operational bottlenecks to define technically viable, high-ROI target applications.",
      outcome: "Identify the right problems",
      solves: [{ label: "Enterprise AI Strategy & Opportunity Mapping", href: "/where-to-start" }],
    },
    {
      n: "02", name: "Strategize", time: "Week 2–4",
      focus: "Use-Case Prioritization & Commercial Roadmapping",
      exec: "We map technical dependencies against business urgency, defining delivery milestones, infrastructure resource requirements, and risk thresholds.",
      outcome: "A clear transformation plan",
      solves: [{ label: "Enterprise AI Strategy", href: "/where-to-start" }, { label: "AI Value & Cost Optimization", href: "/ai-value" }],
    },
    {
      n: "03", name: "Architect", time: "Week 3–5",
      focus: "Platform, Vector, & Infrastructure Design",
      exec: "We design production data pipelines, foundation model integration layers, vector storage, and zero-trust security postures.",
      outcome: "An implementation blueprint",
      solves: [{ label: "AI-Ready Data Foundation", href: "/ai-ready-data" }, { label: "AI PoC-to-Production", href: "/ai-pilot-to-production" }],
    },
    {
      n: "04", name: "Build", time: "Week 5–12",
      focus: "Full-Stack AI/ML development & Data Pipeline Engineering",
      exec: "We develop clean data ingestion flows, train or fine-tune task-specific models, build retrieval pipelines (RAG), and deploy autonomous workflow agents.",
      outcome: "A production-grade solution",
      solves: [{ label: "AI-Ready Data Foundation", href: "/ai-ready-data" }, { label: "AI PoC-to-Production", href: "/ai-pilot-to-production" }],
    },
    {
      n: "05", name: "Deploy", time: "Week 10–16",
      focus: "Cloud, DevOps, MLOps, Orchestration, & System Integration",
      exec: "We automate continuous delivery pipelines (CI/CD/CT), containerized model serving, fallback routing, and latency-budget monitoring.",
      outcome: "Complete deployment",
      solves: [{ label: "AI PoC-to-Production Integration", href: "/ai-pilot-to-production" }],
    },
    {
      n: "06", name: "Govern", time: "Continuous",
      focus: "Model Safety, Guardrails, & Auditability",
      exec: "We implement continuous red-teaming, automated prompt-injection defenses, drift monitoring, and compliance logging across the full stack.",
      outcome: "Secure and compliant operations",
      solves: [{ label: "AI Security & Enterprise Governance", href: "/ai-security-compliance" }],
    },
    {
      n: "07", name: "Scale", time: "Ongoing, quarterly",
      focus: "Compute Optimization, FinOps, & Continuous Learning",
      exec: "We run model quantization, caching strategies, active inference tuning, and sustained multi-tenant infrastructure support.",
      outcome: "Sustainable enterprise adoption",
      solves: [{ label: "AI Value Optimization", href: "/ai-value" }, { label: "AI Implementation", href: "/ai-implementation-services" }],
    },
  ],
};

export const WHY = {
  eyebrow: "Why MoogleLabs",
  title: "We do not sell headcount or prototypes. We deliver",
  titleGrad: "operational capability.",
  lede: "An end-to-end transformation partner, taking ownership from the business problem to a secure, governed, and scalable AI/ML solutions.",
  list: [
    { title: "Business problem first, technology second", body: "We start with the commercial outcome you need, then engineer the stack that achieves it.", diff: "Outcome-led, not technology-led", icon: "clock", tone: "t-b" },
    { title: "PoC-to-production ownership", body: "We bridge the gap between experimental prototypes and dependable, mission-critical systems.", diff: "We stay through the hard part", icon: "rocket", tone: "t-d", dark: true },
    { title: "Full IP ownership & architectural independence", body: "You retain 100% ownership of your custom models, data pipelines, and codebase; built on open, portable standards without proprietary platform traps.", diff: "Zero vendor lock-in", icon: "lock", tone: "t-v" },
    { title: "AI and data foundation together", body: "Data engineering, knowledge retrieval layers, and security controls built alongside the model.", diff: "The foundation, not just the interface", icon: "db", tone: "t-g" },
    { title: "Enterprise-grade by design", body: "Model guardrails, zero-trust security, cost optimization, and observability embedded from day one.", diff: "Production-ready from the first commit", icon: "shield", tone: "t-o" },
    { title: "From one use case to an operating model", body: "Once initial value is proven, we establish the platform architecture to scale AI across the enterprise.", diff: "Point solutions to an AI-enabled enterprise", icon: "trend", tone: "t-b" },
  ] as { title: string; body: string; diff: string; icon: IconName; tone: string; dark?: boolean }[],
};

export const TESTIMONIALS = {
  eyebrow: "Testimonials",
  title: "Don’t take our word for it.",
  titleGrad: "Take theirs.",
  // SAMPLE: synthetic testimonials — replace with real, approved quotes.
  list: [
    {
      quote: "We had three pilots stuck in notebooks for a year. MoogleLabs got the first one into production in eleven weeks, with the monitoring and audit trail our risk team asked for.",
      name: "Priya Raman", role: "VP, Data & Analytics", org: "Global insurance group", result: "PoC to production in 11 weeks",
    },
    {
      quote: "What stood out was ownership. They didn’t hand us a model and leave; they built the pipelines, the guardrails and the runbooks, and our team owns all of it.",
      name: "Daniel Okafor", role: "CTO", org: "Logistics & supply chain platform", result: "100% IP and code ownership",
    },
    {
      quote: "Our inference bill was growing faster than usage. Their FinOps work on routing and caching cut it substantially without any drop in answer quality.",
      name: "Laura Fischer", role: "Head of AI Platform", org: "Fintech scale-up", result: "41% lower inference cost",
    },
  ],
};

export const FINAL_CTA = {
  eyebrow: "Next Steps",
  title: "Discuss your roadmap with an AI solutions architect.",
  sub: "Share where your team is facing friction. In a focused 30-minute technical session, we will assess your current constraints and outline a practical path toward production. No sales pitch, no commitment.",
  button: "Schedule a Technical Discovery Call",
  micro: "Direct access to senior engineering leads · Zero obligation",
};

export const FAQ = {
  eyebrow: "FAQ",
  title: "Frequently Asked",
  titleGrad: "Questions",
  intro: "Straight answers to what enterprise teams ask us before an engagement starts.",
  list: [
    {
      q: "How do you ensure our AI pilots actually reach production instead of stalling in testing?",
      a: "Most proofs-of-concept fail because they are built in isolated sandboxes without accounting for live data pipelines, latency budgets, or security requirements. We engineer for production constraints from day one, building data ingestion, MLOps deployment pipelines, automated testing, and fallback routing concurrently with the model so your system integrates cleanly into existing enterprise infrastructure.",
    },
    {
      q: "Who owns the intellectual property, custom models, and codebase once a project is delivered?",
      a: "You retain 100% ownership of all custom code, fine-tuned weights, data pipelines, and architectural documentation. We build on open, portable cloud and MLOps frameworks with zero proprietary vendor lock-in, ensuring your internal teams can maintain, audit, and extend the platform independently.",
    },
    {
      q: "How do you protect proprietary enterprise data, prevent model hallucinations, and ensure compliance?",
      a: "Governance is embedded across every stage of delivery rather than treated as a post-launch checklist. We deploy private VPC or on-premise model hosting so your data never trains public third-party models, enforce Retrieval-Augmented Generation (RAG) grounded strictly in verified enterprise sources, and implement automated guardrails, red-teaming, and audit logging aligned with your regulatory standards.",
    },
    {
      q: "Our enterprise data is currently fragmented across legacy systems. Can we still start an AI initiative?",
      a: "Yes. You do not need a multi-year data warehouse overhaul before capturing AI value. Our data engineering team builds targeted, AI-ready ingestion and vector pipelines specifically scoped to the workflows required for your initial use cases. This allows you to launch securely while modernizing your broader data foundation incrementally.",
    },
    {
      q: "How do you keep cloud compute and LLM inference costs from spiraling as usage grows?",
      a: "We incorporate AI FinOps directly into our architecture. Rather than defaulting to oversized, expensive foundation models for every task, we optimize unit economics through right-sized small language models (SLMs), model quantization, semantic caching, and intelligent query routing. This ensures infrastructure costs scale predictably alongside business value.",
    },
    {
      q: "How does MoogleLabs differ from traditional IT staffing agencies or niche AI boutiques?",
      a: "Staffing agencies supply disconnected headcount without architectural accountability, while niche AI boutiques often lack the enterprise engineering depth required for cloud security, legacy ERP integration, and quality assurance. We provide a single, accountable team covering the full stack: data engineering, AI/ML development, cloud MLOps, security governance, and automated QA.",
    },
    {
      q: "What does a typical engagement look like, and how quickly can we see measurable results?",
      a: "Engagements are structured around your current maturity. For organizations defining their roadmap, a fixed-scope 2 to 4 week AI Readiness & Strategy Sprint validates feasibility and ROI. For defined initiatives, production-grade deployments typically reach live operational environments within 8 to 16 weeks, using milestone-based delivery so you see working capability early.",
    },
  ],
};
