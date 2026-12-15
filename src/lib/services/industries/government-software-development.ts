/** Ported from https://www.mooglelabs.com/government-software-development. Body copy was edited on 2026-12-11 (plain wording), so it no longer matches the live page word for word. */
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "government-software-development",
  meta: {
    title: "Custom Government Software Development Solutions",
    description:
      "Transform your agency with tailored software solutions. Our expert team specializes in government software development to enhance efficiency and service",
  },
  group: "Industries",
  crumb: "Government",
  hero: {
    title: "Government AI Solutions",
    accent: "for Public Sector Agencies",
    lede: "Purpose-built AI and software solutions that modernize operations, improve citizen relationships, automate inefficiencies, and restore public trust.",
    button: "Book a Free GovTech Consultation",
  },
  flow: {
    title: "GovTech · public sector AI",
    label: "Government AI solutions: legacy systems, data silos and paperwork are modernized, documents are processed by AI and citizens are helped around the clock, improving citizen service and restoring public trust",
    input: {
      tag: "TODAY",
      chips: [
        "Legacy systems",
        "Data silos",
        "Paperwork"
      ],
      note: "slowing you down",
      raw: true
    },
    steps: {
      title: "Government AI",
      note: "secure · compliant",
      rows: [
        {
          tag: "Upgrade",
          text: "Legacy systems modernized"
        },
        {
          tag: "Automate",
          text: "Documents processed by AI"
        },
        {
          tag: "Serve",
          text: "Citizens helped 24x7"
        }
      ]
    },
    ends: [
      {
        tone: "ok",
        icon: "user",
        title: "Better citizen service",
        text: "Faster, simpler help"
      },
      {
        tone: "sf",
        icon: "shield",
        title: "Public trust restored",
        text: "Secure and transparent"
      }
    ]
  },
  blocks: [
    {
      kind: "intro",
      eyebrow: "Overview",
      title: "Your Specialized GovTech Solutions Partner Built for Public Sector Complexity",
      paras: [
        "MoogleLabs is an enterprise AI/ML development company with 10+ years of experience building secure, compliant technology for high-stakes industries. We don't sell templates. Our every solution is engineered for your agency's specific mandates, infrastructure, and citizen obligations.",
      ],
      stats: [
        { value: "160+", label: "AI Solutions Delivered" },
        { value: "97%", label: "Client Retention" },
        { value: "250+", label: "Projects Completed" },
        { value: "40%", label: "Average Efficiency Gain" },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "CHALLENGES WE SOLVE",
      title: "We Know What's Slowing Government Down",
      items: [
        {
          title: "Legacy Infrastructure",
          text: "Outdated systems consume 80% of IT budgets, leaving nothing for innovation.",
        },
        {
          title: "Data Silos",
          text: "Departments can't share data. Decisions get made blind. Citizens fall through the gaps.",
        },
        {
          title: "Cybersecurity Risks",
          text: "Government agencies are among the world's most targeted organizations.",
        },
        { title: "Manual Processes", text: "Staff spend thousands of hours on tasks AI handles in seconds." },
        {
          title: "Poor Citizen Experience",
          text: "People expect smooth digital services. Most government portals aren't close.",
        },
        {
          title: "Compliance Burden",
          text: "FISMA. FedRAMP. NIST. GDPR. ADA. One misstep carries serious consequences.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Solutions",
      title: "Enterprise AI Development for Government Workflows",
      items: [
        {
          title: "AI Citizen Support",
          text: "24/7 virtual assistants that resolve inquiries and slash call center load.",
        },
        {
          title: "Smart Document Processing",
          text: "Auto-classify, extract, and route millions of documents. Eliminate backlogs.",
        },
        {
          title: "Predictive Analytics",
          text: "Anticipate failures, model policy outcomes, and allocate resources proactively.",
        },
        {
          title: "Fraud Detection",
          text: "Real-time anomaly monitoring that stops tax, benefits, and procurement fraud before damage is done.",
        },
        {
          title: "Smart City Platforms",
          text: "Connected IoT and AI for traffic, utilities, environment, and urban services.",
        },
        {
          title: "Government Cybersecurity",
          text: "DevSecOps-native threat detection and vulnerability management built for government attack surfaces.",
        },
        {
          title: "Blockchain for Government",
          text: "Tamper-proof records, transparent procurement, and secure interagency data sharing.",
        },
        {
          title: "AI Surveillance & Security",
          text: "Computer vision-powered public safety tools offering real-time situational awareness within legally compliant, privacy-respecting frameworks.",
        },
        {
          title: "Generative AI Solutions",
          text: "LLMs deployed within secure government environments for everything from policy drafting to citizen communication, while maintaining full data sovereignty.",
        },
        {
          title: "Testing & Quality Assurance",
          text: "Thorough testing to ensure the deployment of a stable and secure system that works well across all devices and user types.",
        },
        {
          title: "Maintenance & Support Services",
          text: "We offer ongoing maintenance, updates, and support, ensuring smooth operations and quick responses whenever issues arise.",
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Services",
      title: "Full-Stack Government Software Development Services",
      paras: [
        "MoogleLabs delivers a comprehensive portfolio of public sector software development services, helping organizations modernize their core digital infrastructure with high-performing, secure solutions.",
      ],
      button: "Consult Us Today",
      items: [
        {
          title: "Government Portal Development",
          text: "Multi-channel, multilingual, and WCAG 2.1 AA/AAA compliant front-end interfaces ensuring equal, accessible public service delivery.",
        },
        {
          title: "eGovernance Solutions",
          text: "Automated, secure, and paperless internal workflows featuring secure document routing, digital signatures, and transparent audit trails.",
        },
        {
          title: "AI/ML Development",
          text: "Custom cognitive model design and production-grade deployments (predictive analytics, NLP, computer vision) built within secure, private environments.",
        },
        {
          title: "Cloud Solutions",
          text: "Secure cloud migrations (public, private, hybrid) engineered with geographic residency controls to protect sovereign citizen records.",
        },
        {
          title: "Mobile App Development",
          text: "Secure iOS/Android applications with integrated mobile payments, emergency alerts, sandboxed data, and offline-access capabilities.",
        },
        {
          title: "Data Engineering",
          text: "High-performance data fabrics and pipelines to clean, ingest, and unify disparate departmental records for AI-ready analysis.",
        },
        {
          title: "DevOps Services",
          text: "Automated CI/CD pipelines integrating automated code scanning, dependency vulnerability checks, and zero-downtime containerized deployments.",
        },
        {
          title: "Blockchain Development",
          text: "Secure ledger architectures, custom smart contracts, and decentralized identities (DIDs) to prevent administrative tampering.",
        },
        {
          title: "Legacy System Modernization",
          text: "Cloud-native microservices transformations executed incrementally via secure APIs to prevent public service interruptions.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Industries",
      title: "Across Every Function of Government, AI Is Delivering Results",
      items: [
        {
          title: "Defense & Intelligence",
          text: "Threat modeling, intelligence analysis, secure communications, real-time situational awareness.",
        },
        {
          title: "Healthcare",
          text: "Public health surveillance, outbreak prediction, benefits eligibility automation, clinical resource optimization.",
        },
        {
          title: "Education",
          text: "Personalized learning platforms, student analytics, administrative automation, data-driven policy tools.",
        },
        {
          title: "Transportation",
          text: "Intelligent traffic management, predictive infrastructure maintenance, multi-modal mobility platforms.",
        },
        {
          title: "Taxation",
          text: "Automated audit selection, fraud detection, intelligent filing assistance, revenue forecasting.",
        },
        {
          title: "Municipal Services",
          text: "Smart permit workflows, citizen complaint resolution, infrastructure inspection, integrated service delivery.",
        },
        {
          title: "Judiciary",
          text: "Case management modernization, AI legal document analysis, docket automation, digital evidence management.",
        },
        {
          title: "Smart Cities",
          text: "Unified urban intelligence platforms integrating IoT, AI, and citizen engagement.",
        },
      ],
    },
    {
      kind: "chips",
      tone: "dark",
      eyebrow: "Technology",
      title: "The Right Technology, Applied with Purpose",
      chips: [
        "Generative AI",
        "Machine Learning",
        "Cognitive AI",
        "Data & Search",
        "MLOps & AI Governance",
        "Blockchain",
        "IoT & Smart Cities",
        "Cybersecurity AI",
      ],
    },
    {
      kind: "cards",
      eyebrow: "Why MoogleLabs",
      title: "Why Government Bodies Choose MoogleLabs",
      items: [
        {
          title: "AI Expertise",
          text: "160+ AI solutions delivered. Proven patterns. Production-grade results that have been deployed. Not proof-of-concepts that gather dust.",
        },
        {
          title: "No Off-the-Shelf Compromises",
          text: "Every custom government software development is built for your agency's specific mandates, systems, and citizen obligations.",
        },
        {
          title: "Security-First, Always",
          text: "Zero-trust architecture with end-to-end encryption and DevSecOps embedded in every line of code. We offer compliance readiness aligned to FedRAMP, FISMA, NIST 800-53, and SOC 2 standards.",
        },
        {
          title: "No Generalists",
          text: "Specialized AI, ML, blockchain, and cloud engineers who've solved these exact problems before.",
        },
        {
          title: "Scales to National Demand",
          text: "Whether the system serves 10,000 or 100 million users, our architecture scales without degradation or budget overruns.",
        },
        {
          title: "The ISLC™ Difference",
          text: "Our proprietary governance framework ensures continuous AI validation, auditability, and performance monitoring long after go-live. Partners don't disappear at deployment. Vendors do.",
        },
      ],
    },
    {
      kind: "intro",
      tone: "soft",
      eyebrow: "Process",
      title: "How We Deliver",
      paras: ["From First Call to Full Deployment"],
    },
    {
      kind: "cards",
      eyebrow: "Security",
      title: "Built for Government's Highest Security Standards",
      paras: [
        "Built to meet the highest government security standards with advanced protection, compliance, and continuous risk monitoring.",
      ],
      items: [
        {
          title: "Data Protection",
          text: "Multi-layer controls, field-level encryption, data minimization, access logging, and strict data residency enforcement.",
        },
        {
          title: "Compliance Standards",
          text: "FISMA · FedRAMP · NIST 800-53 · ISO 27001 · SOC 2 Type II · GDPR · HIPAA · WCAG 2.1. Built in. Not bolted on.",
        },
        {
          title: "Encryption",
          text: "AES-256 and TLS 1.3 throughout, with HSM integration available for the highest classification environments.",
        },
        {
          title: "Access Control",
          text: "RBAC, ABAC, MFA, privileged access management, and just-in-time provisioning. Every access event logged and auditable.",
        },
        {
          title: "Risk Monitoring",
          text: "Continuous AI-powered threat detection, behavioral anomaly analysis, and 24/7 security posture dashboards across all deployed solutions.",
        },
      ],
    },
    {
      kind: "chips",
      tone: "soft",
      eyebrow: "Industries",
      title: "Every Level of Government. Every Function.",
      paras: [
        "Whether you're managing a national agency or a municipal department, MoogleLabs has the expertise, security posture, and track record to deliver.",
      ],
      chips: [
        "Federal Government",
        "State Government",
        "Local Government",
        "Public Safety",
        "Defense & Security",
        "Healthcare",
        "Education",
        "Utilities",
        "Justice",
        "Civil",
      ],
    },
  ],
  // The live page places Case Studies after the FAQ.
  afterFaq: [{ kind: "cases" }],
  faq: [
    {
      q: "What types of government organizations does MoogleLabs work with?",
      a: "Federal agencies, state and provincial governments, local authorities, public safety, defense, health services, education systems, and utility authorities. If you're public sector, we've likely solved your type of problem before.",
    },
    {
      q: "How do you ensure data security and compliance?",
      a: "Security is foundational, not an add-on. Every solution is built aligned to FISMA, FedRAMP, NIST 800-53, ISO 27001, and SOC 2 frameworks. Our ISLC™ framework provides ongoing AI governance and auditability post-deployment.",
    },
    {
      q: "Can you modernize legacy systems without disrupting services?",
      a: "Yes, and it's one of our specializations. We use a phased approach that maintains full operational continuity throughout, with rollback capabilities at every stage.",
    },
    {
      q: "How long does a government AI project take?",
      a: "Focused solutions (document processing, citizen chatbots) typically deliver in 3–5 months. Enterprise-scale platforms or full modernization programs run 12–24 months, with phased milestones delivering value throughout.",
    },
    {
      q: "What makes MoogleLabs different from large government IT contractors?",
      a: "Specialization, speed, and accountability. Large contractors bring generalist teams and move at the pace of their overhead. We bring focused AI expertise and operate like a partner who's invested in your outcomes, not just your contract value.",
    },
  ],
};

export default page;
