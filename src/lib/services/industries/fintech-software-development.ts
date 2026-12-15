/** Ported from https://www.mooglelabs.com/fintech-software-development. Body copy was edited on 2026-12-11 (plain wording), so it no longer matches the live page word for word. */
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "fintech-software-development",
  meta: {
    title: "AI Fintech Software Development Services",
    description:
      "MoogleLabs delivers AI-powered fintech software development services with secure apps, smart analytics, and payment solutions for digital finance growth.",
  },
  group: "Industries",
  crumb: "Fintech",
  hero: {
    title: "AI-powered Fintech",
    accent: "Solutions Development",
    lede: "Using technologies like AI, ML, and a diverse array of advanced tools, we craft modern, exceptionally efficient, and engaging FinTech solutions for your business.",
    button: "Let's Collaborate",
  },
  flow: {
    title: "Fintech · AI-powered finance",
    label: "Fintech development: borrowers, merchants and investors are served by AI credit assessment, payments and digital wallets, and end-to-end loan management, for engaging, secure and compliant finance",
    input: {
      tag: "USERS",
      chips: [
        "Borrowers",
        "Merchants",
        "Investors"
      ],
      note: "your customers"
    },
    steps: {
      title: "Fintech platform",
      note: "AI · ML",
      rows: [
        {
          tag: "Credit",
          text: "Credit assessed with AI"
        },
        {
          tag: "Pay",
          text: "Payments and digital wallets"
        },
        {
          tag: "Lend",
          text: "Loans managed end to end"
        }
      ]
    },
    ends: [
      {
        tone: "ok",
        icon: "up",
        title: "Engaging experience",
        text: "Fast, simple finance"
      },
      {
        tone: "sf",
        icon: "shield",
        title: "Secure and compliant",
        text: "Built for regulation"
      }
    ]
  },
  blocks: [
    {
      kind: "intro",
      eyebrow: "Overview",
      title: "Empowering Finance! Engineering The Future!",
      paras: [
        "MoogleLabs pioneering FinTech industry through AI solutions is continually pushing the boundaries of innovation. Our expertise lies in crafting modern FinTech technology for top-tier banks, financial institutions, and diverse investment firms.",
        "We provide a complete FinTech approach that enables you to use financial technology, optimizing financial management efficiency and attaining excellence in financial technology. With a focus on AI, ML, Data Science, and Blockchain, we're your trusted partner for financial solutions.",
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Services",
      title: "Our Range Of Fintech Software Development Services",
      paras: ["Bringing Finance & Technology Together For You."],
      button: "Let's Begin",
      items: [
        {
          title: "Credit Assessment Solution",
          text: "Use advanced Data Science for precise credit assessments, enabling informed lending decisions.",
        },
        {
          title: "Custom Payment Gateways",
          text: "Custom Payment Gateways with blockchain integration for secure, frictionless transactions.",
        },
        {
          title: "Digital Wallet Solution",
          text: "Experience smooth transactions and enhanced security with our advanced Digital Wallet Solution.",
        },
        {
          title: "Expense Management Systems",
          text: "Simplify operations with AI-driven Expense Management Systems, ensuring accuracy and compliance.",
        },
        {
          title: "Individual to Individual Loan Lending",
          text: "Equip individuals with a secure, blockchain-backed platform for peer-to-peer lending",
        },
        {
          title: "Loan Management Solutions",
          text: "Optimize lending processes with AI-driven Loan Management Solutions for swift and secure transactions.",
        },
      ],
    },
    { kind: "cases" },
    {
      kind: "intro",
      tone: "soft",
      eyebrow: "Process",
      title: "Our Process",
      paras: ["At MoogleLabs, we follow a structured approach to deliver exceptional Fintech Solutions."],
    },
    {
      kind: "cards",
      tone: "dark",
      eyebrow: "Why MoogleLabs",
      title: "Why Choose MoogleLabs for Fintech Solutions?",
      button: "Let's Begin",
      items: [
        {
          title: "Cutting-Edge Expertise",
          text: "With massive experience in AI, ML, Data Science, and Blockchain, we have led so many financial innovations.",
        },
        {
          title: "Tailored Solutions",
          text: "We craft custom FinTech solutions that integrate with your operations and systems.",
        },
        {
          title: "Proven Success",
          text: "MoogleLabs consistently exceeds client expectations, driving efficiency, security, and growth.",
        },
        {
          title: "Security & Compliance",
          text: "Rigorous measures safeguard your data, ensuring compliance in a dynamic regulatory landscape.",
        },
        {
          title: "Deployment & Support",
          text: "Comprehensive training and ongoing support for a smooth transition and optimal performance.",
        },
        {
          title: "Future-Ready Solutions",
          text: "Our tech adapts and scales with your business, keeping you ahead in a dynamic industry.",
        },
        {
          title: "Client-Centric Approach",
          text: "Transparent, collaborative, & aligned with your business objectives - your success is our priority.",
        },
        {
          title: "Join the MoogleLabs Advantage",
          text: "Improve your business with secure, customized Fintech Solutions led by a dedicated team of experts.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do you customise solutions to meet specific business needs?",
      a: "We conduct in-depth consultations to understand your unique goals and challenges. This allows us to craft custom solutions that integrate with your existing systems and operations.",
    },
    {
      q: "What measures do you have in place for data security and compliance?",
      a: "Security is a top priority. We implement reliable measures to safeguard data and transactions. Additionally, we strictly adhere to industry-specific compliance standards to ensure your operations meet regulatory requirements.",
    },
    {
      q: "How does MoogleLabs support clients post-deployment?",
      a: "Our commitment extends beyond deployment. We provide comprehensive training and ongoing support to ensure a smooth transition and optimal performance of your Fintech Solution.",
    },
    {
      q: "How do your solutions adapt to changing industry trends?",
      a: "We use the latest advancements in technology to prepare your financial operations for the future. Our solutions are designed to be adaptable and scalable, ensuring your business stays ahead in a rapidly evolving industry.",
    },
    {
      q: "What industries can benefit from MoogleLabs' Fintech Solutions?",
      a: "Our solutions are versatile and can be adapted to various industries, including banking, insurance, e-commerce, and more. We have the expertise to address the unique needs of different sectors within the financial landscape.",
    },
  ],
};

export default page;
