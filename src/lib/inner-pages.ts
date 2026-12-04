/**
 * The inner pages (ported from the staging site). Each page's body is in
 * src/content/pages/<slug>.html; its route is src/app/(solutions|challenges)/<slug>/page.tsx.
 * Titles are the original page titles; descriptions are the hero introductions.
 */
export type InnerFamily = "solution" | "challenge";

export interface InnerPageMeta {
  slug: string;
  title: string;
  description: string;
  family: InnerFamily;
}

export const INNER_PAGES: Record<string, InnerPageMeta> = {
  "where-to-start": {
    "slug": "where-to-start",
    "title": "Where Should We Start With AI",
    "description": "Share an idea, a challenge, or a business goal. Through our AI implementation services, we turn it into a working proof of concept in 4 weeks, tested with your team…",
    "family": "challenge"
  },
  "ai-pilot-to-production": {
    "slug": "ai-pilot-to-production",
    "title": "Take Your AI Pilot to Production",
    "description": "Share your pilot. Through our AI implementation services and AI implementation consulting, we review what you have built and share a clear, evaluated plan to go live…",
    "family": "challenge"
  },
  "ai-ready-data": {
    "slug": "ai-ready-data",
    "title": "Make Sense of Complex Data for AI",
    "description": "Share where your data lives today. In [2] weeks you get a readiness score for your priority AI use case, then the data layers that turn documents, emails and…",
    "family": "challenge"
  },
  "ai-security-compliance": {
    "slug": "ai-security-compliance",
    "title": "Make AI Secure, Compliant and Controllable",
    "description": "Share where AI is used in your business. In [3&#8211;4] weeks we find every AI system, classify its risk, and put controls and audit-ready evidence in place…",
    "family": "challenge"
  },
  "ai-value": {
    "slug": "ai-value",
    "title": "Show the Value of Your AI Spend",
    "description": "Share what you run today. In 2–3 weeks, we map what every AI system costs and what it returns, then cut infrastructure and token waste without hurting output…",
    "family": "challenge"
  },
  "ai-implementation-services": {
    "slug": "ai-implementation-services",
    "title": "AI Implementation Services",
    "description": "Sandboxes run on sample data. Production requires live pipelines, ERP/CRM integrations, security guardrails, and predictable costs. MoogleLabs engineers the full stack so your AI ships safely, scales reliably, and drives measurable ROI.",
    "family": "solution"
  },
  "enterprise-ai-solutions": {
    "slug": "enterprise-ai-solutions",
    "title": "Enterprise AI Solutions",
    "description": "We help enterprises identify high-value use cases, unify fragmented data, and engineer secure, governed enterprise intelligence solutions that run reliably…",
    "family": "solution"
  },
  "agentic-ai": {
    "slug": "agentic-ai",
    "title": "AI Agent Development Services",
    "description": "We design, engineer, and run production-grade agentic AI solutions that complete multi-step business workflows inside your ERP, CRM, and service platforms.",
    "family": "solution"
  },
  "enterprise-workflow-automation": {
    "slug": "enterprise-workflow-automation",
    "title": "Enterprise Workflow Automation",
    "description": "Our enterprise workflow automation services connect your core business systems end to end -combining API integration, document AI, business rules, RPA, and…",
    "family": "solution"
  },
  "data-engineering-services": {
    "slug": "data-engineering-services",
    "title": "Data Engineering Services",
    "description": "Great AI fails on broken data. Our data engineering services unify, clean, and govern your pipelines, so AI ships faster and scales safely.",
    "family": "solution"
  },
  "ai-cloud-engineering": {
    "slug": "ai-cloud-engineering",
    "title": "AI Cloud Engineering",
    "description": "We engineer and operate resilient AI platforms on AWS, Azure, Google Cloud, or your data center, keeping latency, drift, and spend in check under defined SLAs.",
    "family": "solution"
  },
  "ai-security-governance": {
    "slug": "ai-security-governance",
    "title": "AI Security & Governance Services",
    "description": "We govern the data feeding your AI, secure your models and agents in production, and generate the audit-ready evidence regulators demand - so you can ship AI faster without security or compliance blind spots.",
    "family": "solution"
  },
  "ai-testing-services": {
    "slug": "ai-testing-services",
    "title": "AI Testing Services",
    "description": "Our ISTQB-certified QA architects audit and red-team your LLMs, RAG pipelines, and autonomous agents against measurable release gates, while deploying AI quality engineering solutions that cut testing bottlenecks across web, mobile, and enterprise platforms.",
    "family": "solution"
  },
  "ai-quality-engineering": {
    "slug": "ai-quality-engineering",
    "title": "AI Quality Engineering",
    "description": "We use AI to design tests, generate test data, keep automation working when apps change, and find defects earlier, so releases speed up without quality…",
    "family": "solution"
  },
  "blockchain-services": {
    "slug": "blockchain-services",
    "title": "Blockchain, Web3 & Decentralized AI Solutions",
    "description": "As an enterprise Web3 & blockchain development company, we help builders find where decentralization creates real value, design the right chain and token architecture, engineer custom blockchain solutions and dApps, and run them securely at scale with one partner accountable from Discover to Scale.",
    "family": "solution"
  },
  "our-partners": {
    "slug": "our-partners",
    "title": "Technology Partners and Cloud Ecosystem",
    "description": "AI initiatives stall when data platforms, foundation models, and cloud infrastructure operate in silos. Working alongside leading AI and cloud partners, MoogleLabs integrates Databricks, OpenAI, and AWS into secure, governed systems engineered to run inside your core operations.",
    "family": "solution"
  },
  "our-partners/databricks": {
    "slug": "our-partners/databricks",
    "title": "Databricks AI Partner",
    "description": "As a Databricks solutions partner, MoogleLabs unifies lakehouse engineering, machine learning, and governed generative AI across AWS, Azure, and Google Cloud so your data drives measurable business outcomes.",
    "family": "solution"
  },
  "our-partners/openai": {
    "slug": "our-partners/openai",
    "title": "OpenAI Technology Partner",
    "description": "As an OpenAI integration partner, MoogleLabs connects OpenAI models with your proprietary data, core applications, and security guardrails so generative AI runs reliably inside everyday enterprise operations.",
    "family": "solution"
  },
  "our-partners/aws": {
    "slug": "our-partners/aws",
    "title": "AWS Technology Partner",
    "description": "As an AWS AI partner and engineering team, MoogleLabs builds, migrates, and automates resilient cloud platforms using Amazon Bedrock, SageMaker, Terraform, and containerized DevOps.",
    "family": "solution"
  }
};
