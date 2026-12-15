/** Ported from https://www.mooglelabs.com/global-capability-centers. Body copy was edited on 2026-12-11 (plain wording), so it no longer matches the live page word for word. */
import type { Item, ServicePageData } from "@/lib/service-types";

const story = (
  title: string,
  sectors: string,
  text: string,
  ownership: string,
  years: string,
  teams: string,
  model: string,
): Item => ({
  title,
  text,
  points: [
    sectors,
    `Program Ownership: ${ownership}`,
    `Years Of Engagement: ${years}`,
    `Cross-Functional Teams: ${teams}`,
    `Operating Model: ${model}`,
  ],
});

const page: ServicePageData = {
  slug: "global-capability-centers",
  meta: {
    title: "Maximize Efficiency with Global Capability Centers",
    description:
      "Transform your business operations with Mooglelabs' Global Capability Centers. Enhance efficiency and drive innovation for lasting success.",
  },
  group: "Knowledge",
  crumb: "GCC",
  hero: {
    title: "India's Enterprise AI Orchestration Hub for",
    accent: "Global Capability Centers",
    lede: "An enterprise AI orchestration partner that connects models, workflows, systems, employees, governance, and business outcomes.",
    button: "Schedule A Meeting",
  },
  flow: {
    title: "GCC · enterprise AI orchestration",
    label: "Global capability center: models, workflows, systems and employees are connected through a GCC in Mohali that is built, operated with governance and transferred when ready, tying AI to business outcomes at lower operating cost",
    input: {
      tag: "CONNECTS",
      chips: [
        "Models",
        "Workflows",
        "Systems",
        "Employees"
      ],
      note: "Mohali, India"
    },
    steps: {
      title: "Your GCC",
      note: "BOT · captive · hybrid",
      rows: [
        {
          tag: "Build",
          text: "Team and setup in Mohali"
        },
        {
          tag: "Operate",
          text: "AI delivery with governance"
        },
        {
          tag: "Transfer",
          text: "Handed over when ready"
        }
      ]
    },
    ends: [
      {
        tone: "ok",
        icon: "growth",
        title: "Business outcomes",
        text: "AI tied to real results"
      },
      {
        tone: "sf",
        icon: "check",
        title: "30–50% lower costs",
        text: "Lower attrition, ready talent"
      }
    ]
  },
  glance: false,
  blocks: [
    {
      kind: "cards",
      eyebrow: "Overview",
      title: "",
      items: [
        { title: "Chandigarh-Mohali", text: "Positioned as a new GCC destination in the foothills of the Himalayas." },
        { title: "2,000-Seat", text: "Plug-and-play Global Capability Center India campus." },
        { title: "AI-Native GCC", text: "Operating model and GCC strategy & advisory built for autonomous workflows." },
        { title: "AI Center of Excellence" },
        { title: "Moogle GCC", text: "India's Enterprise AI Orchestration Hub and premier Global AI Capability Center." },
        {
          title: "200+",
          text: "AI engineers, architects, data scientists, and GenAI specialists onboarded via MoogleLabs.",
        },
        {
          title: "Enterprise AI Orchestration Framework",
          text: "Proprietary infrastructure connecting workflows to secure business outcomes.",
        },
      ],
      button: "Download Brochure",
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Why Mohali",
      title: "Why Global Enterprises Choose Moogle GCC Mohali",
      items: [
        {
          title: "Close Proximity to Mohali International Airport",
          text: "Easy global connectivity with direct access to major business ecosystems across India, the Middle East, Europe, North America, and other global markets.",
        },
        {
          title: "30–50% Lower Operating Costs",
          text: "Average GCC operating costs in Mohali are approximately 33% lower than Tier-I cities such as Chennai and Bengaluru.",
        },
        {
          title: "Lower Attrition Rate",
          text: 'Improved workforce stability driven by better work-life balance and strong "hometown" employee preference.',
        },
        {
          title: "Thriving Talent Ecosystem",
          text: "Continuous inflow of skilled professionals from leading universities, supporting specialized AI, ML, and DevOps engineering centers.",
        },
        {
          title: "Ready Infrastructure & Business Ecosystem",
          text: "Modern facilities with 2,000 plug-and-play seats available in a ready-to-operate environment for end-to-end GCC-as-a-Service operations.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Success Stories",
      title: "Proven Experience Building And Scaling Enterprise Delivery Centers (GCC-Like Models)",
      paras: ["Across Mobility, Healthcare, Energy, Insurance & Public Sector"],
      items: [
        story(
          "Saber (USA)",
          "Public Sector | Transportation | GovTech",
          "Operated A Dedicated Delivery Center Supporting Mission-Critical Government Mobility Systems, Owning End-To-End Modernization, Process Automation, And Operational Scalability For DMV Platforms.",
          "120 Million $",
          "4 Years",
          "Platform Engineering, Quality Engineering, Production Support",
          "Dedicated Delivery Center",
        ),
        story(
          "EDS (Electronic Data Systems)",
          "Healthcare | GovTech | Social Services",
          "Ran Long-Term Healthcare Technology Programs Supporting Child Welfare And Medicaid Systems, Managing Large-Scale Platforms With High Compliance, Continuity, And Citizen-Facing Impact.",
          "60 Million $",
          "2 Years",
          "Platform Engineering, Quality Engineering, Production Support",
          "Dedicated Delivery Center",
        ),
        story(
          "HP (Hewlett-Packard)",
          "Enterprise IT | Sustainability | Supply Chain",
          "Supported Global Enterprise Platforms Through A Sustained Delivery Center Model, Integrating Sustainability-Focused Solutions Across HP's International IT And Supply Chain Ecosystem.",
          "50 Million $",
          "2 Years",
          "Platform Engineering, Quality Engineering, Production Support",
          "Dedicated Delivery Center",
        ),
        story(
          "Harley-Davidson",
          "Automotive | Mobility | Manufacturing",
          "Built And Operated A Specialized Engineering Team Owning Dealer Platforms And Next-Generation EV Systems, Aligned With Harley-Davidson's Digital Transformation And Mobility Roadmap.",
          "5 Million $",
          "1 Years",
          "Application Engineering, Quality Engineering, Operations Support",
          "Dedicated Delivery Center",
        ),
        story(
          "Schneider Electric",
          "Energy | Industrial | Sustainability",
          "Delivered A GCC-Style Operating Model For Global Energy Management Platforms, Supporting Sustainability Initiatives, Enterprise Compliance, And Large-Scale Industrial Clients Worldwide.",
          "50 Million $",
          "5 Years",
          "Application Engineering, Quality Engineering, Operations Support, Data & Reporting",
          "Build Operate Scale",
        ),
        story(
          "Assurant",
          "Insurance | FinTech | Risk & Compliance",
          "Established Scalable Delivery Teams For Core Insurance Platforms, Focusing On Regulatory Compliance, Secure Data Handling, And Operational Resilience Across Global Markets.",
          "100 Million $",
          "8 Years",
          "Product Engineering, Quality Engineering, Operations Support, Data & Reporting, DevOps & Release Management",
          "Build Operate Scale",
        ),
        story(
          "Quick Card",
          "Public Sector | CivicTech | Security",
          "Operated Secure, High-Availability Systems Supporting Voter Registration And Election Processes, Emphasizing Data Integrity, Automation, And Cyber-Security At National Scale.",
          "8 Million $",
          "5 Years",
          "Product Engineering, Quality Engineering, Operations Support, Data & Reporting, DevOps & Release Management",
          "Managed GCC Model",
        ),
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Engagement Model",
      title: "Flexible GCC Engagement Models",
      paras: ["Tailored Frameworks For Strategic Control"],
      items: [
        {
          title: "Build - Operate - Transfer (BOT)",
          text: "We build the team and infrastructure, operate to maturity, then transfer full legal ownership to you.",
          points: ["Risk-Free Entry", "Defined Exit Timeline"],
        },
        {
          title: "Virtual Captive GCC",
          text: "Your dedicated center from day one. We handle administrative and legal compliance while you retain full control of culture and operations.",
          points: ["Full Strategic Control", "IP Protection Focus"],
        },
        {
          title: "Accelerator / Incubation",
          text: "Rapid setup for pilot teams or innovation pods. Plug-and-play infrastructure enables faster speed to market.",
          points: ["45 Day Setup", "Innovation Focus"],
        },
        {
          title: "Hybrid / Co-Managed",
          text: "Shared responsibility model using our operational backbone while you lead technical strategy and business direction.",
          points: ["Shared Risk Profile", "Flexible Staffing"],
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Process",
      title: "Scalability Roadmap",
      items: [
        { title: "Pilot Team", text: "Months 1 - 6", points: ["10 - 50 FTEs"] },
        { title: "Growth Phase", text: "Months 6 - 18", points: ["50 - 200 FTEs"] },
        { title: "Mature GCC", text: "Months 18+", points: ["200 - 500+ FTEs"] },
      ],
    },
    {
      kind: "cards",
      tone: "dark",
      eyebrow: "The GCC Launch Matrix",
      title: "Everything you need to launch, operate and scale.",
      items: [
        { title: "AI Orchestration", text: "Governed AI workflows connected to enterprise outcomes." },
        { title: "Digital Engineering", text: "Product and platform engineering teams built for scale." },
        { title: "Shared Services", text: "Shared operating support for finance, people, and business teams." },
        { title: "Cybersecurity", text: "Security controls embedded across every operating layer." },
        { title: "Data & Analytics", text: "Trusted data pipelines for faster operational intelligence." },
        { title: "GCC Operations", text: "End-to-end rhythm, governance, and execution cadence." },
      ],
    },
    {
      kind: "intro",
      title: "Infrastructure Built For Enterprise GCC Teams",
      paras: [
        "Explore the ready-to-operate workspace, campus, and plug-and-play facilities designed for global teams in Mohali.",
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "The Execution Gap",
      title: "Where Enterprise AI Programs Stall",
      paras: [
        "Most organizations have the models, data and tools. The hard part is turning those assets into repeatable business execution.",
      ],
      items: [
        { title: "They Have", points: ["AI Models", "Data", "Tools", "Technology", "Cloud Infrastructure"] },
        {
          title: "But They Lack",
          points: [
            "Workflow Orchestration",
            "Enterprise Integration",
            "Governance & Compliance",
            "User Adoption",
            "Business Execution",
          ],
        },
      ],
    },
    {
      kind: "chips",
      eyebrow: "Corporate Operating Model",
      title: "Moogle GCC Mohali Connects Delivery",
      paras: ["We connect strategy, systems, teams, workflows and outcomes in one governed operating layer."],
      chips: ["Models", "Systems", "Employees", "Workflows", "Outcomes"],
    },
    {
      kind: "intro",
      tone: "soft",
      eyebrow: "Economic Advantage",
      title: "Save up to 30-50% on operating costs.",
      paras: ["Significant cost savings without compromising on talent, infrastructure or quality."],
      stats: [
        { value: "100", label: "Bengaluru" },
        { value: "95", label: "Gurgaon" },
        { value: "90", label: "Hyderabad" },
        { value: "88", label: "Pune" },
        { value: "65", label: "Mohali" },
        { value: "100%", label: "Power Backup" },
        { value: "High-Speed", label: "Fiber Connectivity" },
        { value: "Grade A", label: "Green Building Campus" },
        { value: "Scalable", label: "Future Expansion" },
      ],
    },
    {
      kind: "chips",
      eyebrow: "Industries",
      title: "Designed For Global Capability Centers Across Industries",
      chips: [
        "Technology",
        "Banking/Finance",
        "Healthcare & Life Sciences",
        "Manufacturing",
        "Retail & E-commerce",
        "Logistics & Supply Chain",
        "Insurance",
        "Travel & Hospitality",
      ],
    },
    {
      kind: "steps",
      tone: "soft",
      eyebrow: "GCC execution starts here",
      title: "Launch Your GCC Faster. Operate Smarter. Scale Efficiently.",
      paras: [
        "Whether you are setting up your first GCC or expanding an existing one, Moogle GCC Mohali provides the infrastructure, ecosystem and AI orchestration capabilities to accelerate your success.",
      ],
      items: [
        { title: "Readiness Snapshot", text: "From briefing to operating model" },
        { title: "45-day Launch Track", text: "Pilot teams, seats and core operating rhythm" },
        { title: "Mohali Campus Ready", text: "Airport-adjacent infrastructure for global teams" },
      ],
      button: "Explore Our AI Solutions",
    },
  ],
  faq: [],
};

export default page;
