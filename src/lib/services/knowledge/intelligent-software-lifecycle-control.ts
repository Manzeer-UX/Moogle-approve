/** Ported verbatim from https://www.mooglelabs.com/intelligent-software-lifecycle-control */
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "intelligent-software-lifecycle-control",
  meta: {
    title: "ISLC Framework - Intelligent Software Lifecycle Control",
    description:
      "Discover the ISLC Framework for Intelligent Software Lifecycle Control, optimizing your software development process with innovative solutions.",
  },
  group: "Knowledge",
  crumb: "ISLC™",
  hero: {
    eyebrow: "The ISLC™ Framework",
    title: "Governed AI.",
    accent: "Across Every Stage.",
    lede: "Most development frameworks stop at delivery. ISLC™ controls what happens before, during, and after with an intelligent governance architecture that ensures your AI systems are built right, run reliably, and adapt continuously.",
    button: "See How It Works",
  },
  flow: {
    title: "ISLC™ · governed AI lifecycle",
    label: "ISLC framework: models, agents, data and workflows are governed before, during and after delivery, so AI systems are built right, run reliably and adapt continuously",
    input: {
      tag: "AI SYSTEM",
      chips: [
        "Models",
        "Agents",
        "Data",
        "Workflows"
      ],
      note: "every stage"
    },
    steps: {
      title: "Lifecycle control",
      note: "before · during · after",
      rows: [
        {
          tag: "Before",
          text: "Built right, governed by design"
        },
        {
          tag: "During",
          text: "Runs reliably, watched live"
        },
        {
          tag: "After",
          text: "Adapts continuously over time"
        }
      ]
    },
    ends: [
      {
        tone: "ok",
        icon: "shield",
        title: "Governed AI",
        text: "Controls at every stage"
      },
      {
        tone: "sf",
        icon: "growth",
        title: "Keeps improving",
        text: "Adapts as things change"
      }
    ]
  },
  blocks: [
    {
      kind: "chips",
      eyebrow: "Process",
      title: "The ISLC™ Lifecycle in Action",
      paras: ["From generation to adaptation - every stage governed, connected, and continuously improving."],
      chips: ["AI Agents", "Development Pipeline", "Architecture Rules", "System Context", "Validation Data"],
    },
    {
      kind: "checklist",
      title: "ISLC GOVERNANCE CONTROLS",
      items: [
        { title: "AI guardrails" },
        { title: "System architecture" },
        { title: "Execution workflows" },
        { title: "Compliance Enforcement" },
        { title: "Deployment Governance" },
      ],
    },
    {
      kind: "checklist",
      title: "BUSINESS OUTCOMES",
      items: [
        { title: "Reliable AI-Native Systems" },
        { title: "Faster Defect Detection" },
        { title: "Secure Deployments" },
        { title: "Continuous Optimization" },
        { title: "Lifecycle Visibility" },
      ],
    },
    {
      kind: "cards",
      title: "ISLC INTELLIGENCE LAYER",
      items: [
        { title: "Control", text: "Enforces policies & guardrails" },
        { title: "Optimize", text: "Improves quality & performance" },
        { title: "Govern", text: "Ensures compliance & security" },
        { title: "Learn", text: "Continuously learns & adapts" },
      ],
    },
    {
      kind: "links",
      tone: "soft",
      eyebrow: "Capabilities",
      title: "The ISLC™ Capability Stack",
      paras: [
        "The ISLC™ framework is supported by six core capability domains. These capabilities are not independent features — they are interlocking components of an integrated intelligence system:",
      ],
      items: [
        {
          tag: "FLAGSHIP",
          title: "AI-Augmented Development",
          text: "Intelligent co-development environments where AI agents generate code, tests, and documentation under ISLC™ guardrails. Every agent action is bounded, logged, and governed.",
        },
        {
          tag: "LIFECYCLE CORE",
          title: "Lifecycle Intelligence Systems",
          text: "End-to-end observability across the entire software lifecycle — from design intent through production operation. ISLC™ maintains a living model of the system's state, history, and trajectory.",
        },
        {
          tag: "RAG ENGINE",
          title: "Context & Knowledge Systems (RAG)",
          text: "Retrieval-Augmented Generation infrastructure ensures AI agents operate with accurate, current, and system-specific knowledge. Eliminates hallucination in system-critical generation tasks.",
        },
        {
          tag: "AI ANALYTICS",
          title: "Predictive Intelligence",
          text: "Data platform modernization, cloud architecture, MLOps pipelines, vector databases, and LLM integration — ensuring clients have the infrastructure to sustain AI operations long-term.",
        },
        {
          tag: "SMART FLOW",
          title: "Adaptive Workflows",
          text: "Execution workflows that continuously optimize based on observed outcomes. ISLC™ identifies bottlenecks, inefficiencies, and failure patterns — and reconfigures workflows autonomously within approved parameters.",
        },
        {
          tag: "AI-NATIVE",
          title: "Scalable AI Infrastructure",
          text: "Production-grade infrastructure designed for AI-native workloads. Supports high-frequency generation cycles, continuous validation pipelines, and real-time governance enforcement at enterprise scale.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Why MoogleLabs",
      title: "Why ISLC™ by MoogleLabs",
      paras: [
        "There are many tools that promise to accelerate AI adoption in software engineering. ISLC is categorically different. It is not an accelerant - it is a governance architecture. Here is why organizations choose MoogleLabs:",
      ],
      items: [
        {
          title: "Designed for Evolving AI Systems",
          text: "Most governance frameworks were designed for static software in a world before generative AI. ISLC is designed from the ground up for systems where AI is the primary generative force — capturing the speed of AI while controlling its risks.",
        },
        {
          title: "Enhances Existing Workflows, Not Replaces Them",
          text: "ISLC is an intelligence overlay that augments your existing development ecosystem. It does not require a full stack replacement. Teams retain their tools, language, and processes — ISLC wraps them with intelligence and governance.",
        },
        {
          title: "Enables Lifecycle-Wide Intelligence",
          text: "Traditional tools provide visibility into slices of the lifecycle. ISLC provides unified intelligence across the entire journey — from initial design decisions to operational performance — creating a single, coherent intelligence model.",
        },
        {
          title: "Combines AI with Engineering Discipline",
          text: "The risk of AI-native development is that speed overrides discipline. ISLC institutionalizes engineering rigor as an intelligent system function — making it impossible to bypass governance at scale by no manual gatekeepers.",
        },
        {
          title: "Supports Long-Term Adaptability",
          text: "Software systems have long lives. The organizations that thrive are those whose systems can adapt without complete rewrites. ISLC builds adaptability into the lifecycle architecture itself — systems that learn and evolve within governed boundaries.",
        },
      ],
      button: "Let’s Connect",
    },
  ],
  faq: [],
};

export default page;
