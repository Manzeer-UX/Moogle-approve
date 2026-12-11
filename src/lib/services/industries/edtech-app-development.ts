/** Ported from https://www.mooglelabs.com/edtech-app-development. Body copy was edited on 2026-12-11 (plain wording), so it no longer matches the live page word for word. */
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "edtech-app-development",
  meta: {
    title: "Edtech App Development | EdTech Solutions",
    description:
      "Unlock the potential of learning through our expert EdTech app development services, provided by a trusted EdTech app development company",
  },
  group: "Industries",
  crumb: "EdTech",
  hero: {
    title: "Innovation Meets Education",
    accent: "EdTech App Development",
    lede: "A MoogleLabs powers your EdTech apps with AI/ML, breaking learning barriers and inspiring lifelong growth.",
    button: "Let's Collaborate",
  },
  flow: {
    title: "EdTech · AI-powered learning",
    label: "EdTech app development: students, teachers and schools get virtual classrooms and content, AI-powered assessments and learning analytics, breaking learning barriers and supporting lifelong growth",
    input: {
      tag: "LEARNERS",
      chips: [
        "Students",
        "Teachers",
        "Schools"
      ],
      note: "anywhere"
    },
    steps: {
      title: "EdTech platform",
      note: "AI/ML",
      rows: [
        {
          tag: "Learn",
          text: "Virtual classrooms and content"
        },
        {
          tag: "Assess",
          text: "AI-powered assessments"
        },
        {
          tag: "Analyze",
          text: "Learning analytics for teachers"
        }
      ]
    },
    ends: [
      {
        tone: "ok",
        icon: "user",
        title: "No learning barriers",
        text: "Learn anywhere, any pace"
      },
      {
        tone: "sf",
        icon: "growth",
        title: "Lifelong growth",
        text: "Progress tracked over time"
      }
    ]
  },
  blocks: [
    {
      kind: "intro",
      eyebrow: "Overview",
      title: "Adding A Touch Of Innovation To Education",
      paras: [
        "We're on a mission to transform learning experiences and support educators and students alike. Our advanced educational technology solutions integrate with traditional teaching methods, creating a dynamic and engaging environment for all.",
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Services",
      title: "Solutions Tailored for You",
      paras: ["Our Edtech App Development Services"],
      button: "Ask about our EdTech services",
      items: [
        {
          title: "SmartClass+",
          text: "Nurturing all-in-one platforms that facilitate collaborative learning, content creation, and assessment, fostering a dynamic and engaging experience.",
        },
        {
          title: "Virtual Learning Environments",
          text: "Explore the possibilities of virtual classrooms and immersive learning experiences through Metaverse or our VR-powered educational solutions.",
        },
        {
          title: "Learning Analytics",
          text: "Gain valuable insights into student performance and engagement with advanced analytics tools, enabling educators to yield better outcomes.",
        },
        {
          title: "AI-Powered Assessments",
          text: "Change the assessment process with our AI-driven tools, providing real-time feedback and personalized learning paths for students.",
        },
      ],
    },
    { kind: "cases" },
    {
      kind: "banner",
      title: "Together, Let's redefine learning through interactive",
      text: "EdTech app development & empower the next generation of leaders.",
      button: "Talk To Us",
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Approach",
      title: "Adding Dynamism To EdTech",
      items: [
        {
          title: "Innovative Solutions",
          text: "We develop and implement modern educational solutions that use the latest advancements in technology, including AI, VR, and interactive learning platforms.",
        },
        {
          title: "Tailored Platforms",
          text: "MoogleLabs offers customizable platforms to meet the unique needs of educational institutions, ensuring a smooth integration of technology into the learning process.",
        },
        {
          title: "Engaging Content",
          text: "Being an EdTech App Development company, our content is designed to captivate learners, through interactive learning. Afterall, engagement is the key to success in education.",
        },
        {
          title: "Professional Development",
          text: "MoogleLabs provides educators with the tools and training needed to navigate the digital learning landscape effectively. We believe in supporting educators to support students.",
        },
      ],
    },
    {
      kind: "checklist",
      tone: "dark",
      eyebrow: "Why MoogleLabs",
      title: "Why MoogleLabs For EdTech?",
      items: [
        {
          title: "Industry Expertise",
          text: "We bring you a team of industry-leading AI ML developers trained to transform the EdTech software app development of the future.",
        },
        {
          title: "Data-Driven Insights",
          text: "Use powerful analytics to understand student performance, identify areas for improvement, and adapt teaching strategies for optimal outcomes.",
        },
        {
          title: "Continuous Support",
          text: "Our dedicated support team is here to assist you at every step. From implementation to ongoing support, we're committed to your success.",
        },
      ],
    },
  ],
  faq: [],
  cta: {
    title: "Join Us in Transforming Education!",
    text: "Discover the endless possibilities of education technology with MoogleLabs.",
    button: "Connect Now",
  },
};

export default page;
