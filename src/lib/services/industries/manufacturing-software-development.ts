/** Ported from https://www.mooglelabs.com/manufacturing-software-development. Body copy was edited on 2026-12-11 (plain wording), so it no longer matches the live page word for word. */
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "manufacturing-software-development",
  meta: {
    title: "Manufacturing Software Development",
    description:
      "Boost manufacturing efficiency with Mooglelabs specialized manufacturing software solutions. Streamline operations and enhance productivity for your business",
  },
  group: "Industries",
  crumb: "Manufacturing",
  hero: {
    title: "Streamlining Operations -",
    accent: "Manufacturing Software Development",
    lede: "Experience the best of custom software development for manufacturing, driving efficient production planning and remote asset management.",
    button: "Get Free Consultation Today",
  },
  flow: {
    title: "Manufacturing · smart operations",
    label: "Manufacturing software: machines, orders, inventory and sensors feed production planning and reporting, order and inventory management and predictive maintenance, for efficient production and remote asset management",
    input: {
      tag: "FLOOR",
      chips: [
        "Machines",
        "Orders",
        "Inventory",
        "Sensors"
      ],
      note: "plant data"
    },
    steps: {
      title: "Manufacturing software",
      note: "AI · IoT · ERP",
      rows: [
        {
          tag: "Plan",
          text: "Production planned and reported"
        },
        {
          tag: "Stock",
          text: "Orders and inventory managed"
        },
        {
          tag: "Predict",
          text: "Maintenance predicted early"
        }
      ]
    },
    ends: [
      {
        tone: "ok",
        icon: "up",
        title: "Efficient production",
        text: "Less waste, on schedule"
      },
      {
        tone: "sf",
        icon: "check",
        title: "Remote asset control",
        text: "Monitor from anywhere"
      }
    ]
  },
  blocks: [
    {
      kind: "intro",
      eyebrow: "Overview",
      title: "Infusing AI Solutions Into Manufacturing",
      paras: [
        "Developing software solutions for manufacturing giants across the globe, MoogleLabs enables you to meet your long-term revenue goals. From automating operations to advanced supply chain management, we help you yield reliable productivity solutions. From added transparency to improved asset management, we help you yield the best of web, desktop, and mobile solutions.",
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Services",
      title: "Our Range Of Manufacturing Software Development Services",
      button: "Need Assistance",
      items: [
        {
          title: "Production Planning & Reporting Solution",
          text: "Be it production planning or reporting solutions, we help your manufacturing business transform operations for capacity planning, scheduling, etc.",
        },
        {
          title: "Order & Inventory Management Software",
          text: "From simplifying your orders to improved operational efficiency, we help you with comprehensive order and inventory management software solutions.",
        },
        {
          title: "Customer Behavior Analysis",
          text: "Get the best of customer service while yielding value-driven interactions for your business with AI-driven custom manufacturing software solutions.",
        },
        {
          title: "Predictive Maintenance",
          text: "Drive value from historical data as we help you foster highly-precise AI models to keep watch on your machines, equipment wearing, service, etc.",
        },
        {
          title: "Smart Products",
          text: "From AI to machine learning and IoT, we help you create intelligent products that are made to complement advanced process execution and deliveries.",
        },
        {
          title: "Integrated Software Solutions",
          text: "From third-party API integrations to custom solutions, we help you ensure productive integrations that could complement your business objectives.",
        },
      ],
    },
    { kind: "cases", tone: "soft" },
    { kind: "intro", eyebrow: "Process", title: "Our Process", paras: [] },
    {
      kind: "banner",
      title: "Empower Your Business Objectives With Transformative Manufacturing Software Technologies",
      button: "Share Your Requirement",
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Why MoogleLabs",
      title: "Why MoogleLabs for Manufacturing Software?",
      button: "Let's Collaborate",
      items: [
        {
          title: "Industry Expertise",
          text: "Specialized in crafting solutions suited to manufacturing needs, we bring a wealth of industry expertise to optimize processes and drive growth.",
        },
        {
          title: "Innovative Approach",
          text: "Guided by innovation, MoogleLabs helps you to stay ahead with the latest technologies, ensuring all our software solutions are up to date with industry trends.",
        },
        {
          title: "Tailored to Your Business",
          text: "We take a personalised approach, working closely to understand your unique requirements, ensuring smooth integration and maximum impact on your workflows.",
        },
        {
          title: "Proven Success",
          text: "With a track record of successful implementations, MoogleLabs is committed to tech excellence, industry best practices, and delivering tangible results.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How does custom manufacturing software benefit my business?",
      a: "Custom manufacturing software simplifies operations, enhances efficiency, reduces errors, and provides custom solutions for optimized performance.",
    },
    {
      q: "What is the typical timeline for developing manufacturing software?",
      a: "Timelines vary based on complexity. MoogleLabs ensures a balance between speed and precision, delivering high-quality software within reasonable timeframes.",
    },
    {
      q: "How does MoogleLabs ensure the security of manufacturing software solutions?",
      a: "We prioritize security through encryption, secure coding, and rigorous testing. Following industry best practices, we provide a reliable and secure software solution for your manufacturing processes.",
    },
  ],
};

export default page;
