/** Ported from https://www.mooglelabs.com/real-estate-app-development. Body copy was edited on 2026-12-11 (plain wording), so it no longer matches the live page word for word. */
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "real-estate-app-development",
  meta: {
    title: "Real Estate Software and Solution",
    description:
      "Empower your real estate business with cutting-edge real estate software and solutions from Mooglelabs. Stay steps ahead in a fiercely competitive market.",
  },
  group: "Industries",
  crumb: "Real Estate",
  hero: {
    title: "Real Estate",
    accent: "Software Development Solutions",
    lede: "Discover a new era in real estate with MoogleLabs’ AI/ML solutions, simplifying property management and finance with advanced automation.",
    button: "Connect Now",
  },
  flow: {
    title: "Real estate · AI-powered",
    label: "Real estate software: listings, tenants, leases and payments are handled by AI-powered search, property management platforms and automated rent and finance, for faster deals and streamlined management",
    input: {
      tag: "PORTFOLIO",
      chips: [
        "Listings",
        "Tenants",
        "Leases",
        "Payments"
      ],
      note: "properties"
    },
    steps: {
      title: "Real estate platform",
      note: "AI · ML · blockchain",
      rows: [
        {
          tag: "Search",
          text: "AI matches buyers to listings"
        },
        {
          tag: "Manage",
          text: "Properties and tenants managed"
        },
        {
          tag: "Finance",
          text: "Rent and payments automated"
        }
      ]
    },
    ends: [
      {
        tone: "ok",
        icon: "up",
        title: "Faster deals",
        text: "Right property, sooner"
      },
      {
        tone: "sf",
        icon: "check",
        title: "Streamlined management",
        text: "Less admin, more automation"
      }
    ]
  },
  blocks: [
    {
      kind: "intro",
      eyebrow: "Overview",
      title: "Infusing AI and ML in Real Estate Software Development",
      paras: [
        "In the dynamic world of real estate, staying ahead requires advanced technology. As Artificial Intelligence (AI) and Machine Learning (ML) are two indispensable tools for changing how we approach real estate software development, MoogleLabs is all set to transform the way the world experiences real estate. From predictive analytics to personalized customer experiences, we are on a mission to transform the entire real estate industry for unbelievable user experience and productivity.",
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Services",
      title: "Our Real Estate Software Development Services",
      paras: [
        "Unlocking Potential, Creating Value",
        "At MoogleLabs, we offer a comprehensive suite of Real Estate Software Development Services",
      ],
      button: "Need Assistance",
      items: [
        {
          title: "Customized CRM Solutions",
          text: "Custom customer relationship management systems to simplify your operations.",
        },
        { title: "Predictive Analytics", text: "Use data-driven insights for informed decision-making." },
        {
          title: "Property Management Platforms",
          text: "Optimize property operations and enhance user experiences.",
        },
        {
          title: "AI-Powered Search Engines",
          text: "Equip users with intelligent property search functionalities.",
        },
        { title: "Mobile Applications", text: "Extend your reach with intuitive and feature-rich mobile apps." },
        {
          title: "Blockchain Integration",
          text: "Ensure secure and transparent transactions with advanced blockchain solutions.",
        },
      ],
    },
    {
      kind: "intro",
      eyebrow: "Process",
      title: "Our Process for Real Estate Software Development",
      paras: ["Crafting Success Through Methodical Innovation"],
    },
    { kind: "cases", tone: "soft" },
    {
      kind: "banner",
      title: "Empower Digital Impression For Your Real Estate Business With MoogleLabs.",
      button: "Share Your Requirement",
    },
    {
      kind: "cards",
      eyebrow: "Why MoogleLabs",
      title: "Why MoogleLabs for Real Estate Software Development?",
      paras: ["Empowering Your Real Estate Future"],
      button: "Let's Collaborate",
      items: [
        {
          title: "Expertise",
          text: "Our team comprises seasoned professionals with extensive experience in real estate software development.",
        },
        {
          title: "Innovation",
          text: "We embrace the latest technologies to deliver advanced solutions that set you apart.",
        },
        {
          title: "Client-Centric Approach",
          text: "Your success is our priority, and we work closely with you to meet your unique requirements.",
        },
        {
          title: "Data Security",
          text: "We prioritize the security and confidentiality of your data, implementing reliable measures at every stage.",
        },
        {
          title: "Proven Track Record",
          text: "MoogleLabs has a history of successfully delivering real estate software solutions that exceed client expectations.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Why do I need Al in my real estate software?",
      a: "AI enhances your software with predictive analytics, personalized recommendations, and efficient data processing, providing a competitive edge in the market.",
    },
    {
      q: "How long does it take to develop a custom real estate software solution?",
      a: "The timeline varies based on the complexity of your requirements. During the discovery phase, we'll provide a detailed estimate.",
    },
    {
      q: "How do you ensure data security in real estate software?",
      a: "We implement strong encryption, secure authentication, and regular security audits to safeguard your data.",
    },
    {
      q: "Can you integrate third-party tools into the software?",
      a: "Yes, our development process allows smooth integration with various third-party tools to enhance functionality.",
    },
    {
      q: "What ongoing support do you provide after deployment?",
      a: "We offer continuous maintenance, updates, and support to ensure your software operates smoothly and adapts to changing needs.",
    },
  ],
};

export default page;
