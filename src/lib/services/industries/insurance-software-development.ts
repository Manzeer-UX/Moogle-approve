/** Ported verbatim from https://www.mooglelabs.com/insurance-software-development */
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "insurance-software-development",
  meta: {
    title: "Insurance Software Development Services",
    description:
      "MoogleLabs delivers custom insurance software solutions using AI, IoT, and blockchain to streamline claims, underwriting, and policy management.",
  },
  group: "Industries",
  crumb: "Insurance",
  hero: {
    title: "Insurance Software",
    accent: "Development",
    lede: "Empowering insurance entities across the globe with custom insurance software solutions that take your business to new heights .",
    button: "Let's Plan A Call",
  },
  flow: {
    title: "Insurance · policy to claim",
    label: "Insurance software: applications, claims, IoT data and documents are risk-scored with AI, claims are checked and settled and suspicious cases are flagged, giving faster claims and less fraud",
    input: {
      tag: "INPUTS",
      chips: [
        "Applications",
        "Claims",
        "IoT data",
        "Documents"
      ],
      note: "high volume"
    },
    steps: {
      title: "Insurance platform",
      note: "AI · big data",
      rows: [
        {
          tag: "Risk",
          text: "Risk scored with AI"
        },
        {
          tag: "Claims",
          text: "Claims checked and settled"
        },
        {
          tag: "Fraud",
          text: "Suspicious cases flagged"
        }
      ]
    },
    ends: [
      {
        tone: "ok",
        icon: "check",
        title: "Faster claims",
        text: "Happier policyholders"
      },
      {
        tone: "sf",
        icon: "shield",
        title: "Less fraud",
        text: "Risk caught early"
      }
    ]
  },
  blocks: [
    {
      kind: "cards",
      eyebrow: "Services",
      title: "Insurance Software Development Services",
      paras: [
        "Leverage our personalized insurance software development solutions to enhance your organizational productivity, reduce expenses, and deliver a superior user experience.",
      ],
      button: "Talk To Us",
      items: [
        { title: "Mutually discussing project goals and objectives." },
        { title: "Converting business requirements into functional specifications." },
        { title: "Defining the initial architectural vision for the project." },
        { title: "Fostering a project plan with focus on risks and budgets." },
        { title: "Pushing a well-defined product strategy & development roadmap." },
        { title: "Financial Software" },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Technology",
      title: "Experience The New-Age Technology Expertise",
      paras: [
        "From driving growth to positively changing the bottom line for top-tier insurance carriers, we know the grind.",
      ],
      items: [
        {
          title: "Legacy System Transformation",
          text: "Upgrade your software, web/mobile solutions, or infrastructure, by implementing necessary innovations through evolving technologies.",
        },
        {
          title: "Customer Experience Transformation",
          text: "Revolutionize strategies, workflows, processes, and technologies, bringing about quantum change to your insurance services.",
        },
        {
          title: "Internet of Things (IoT) Integration",
          text: "Leverage IoT's data abundance to reshape risk assessment, pricing, and limitation, gaining diverse advantages on insurance software solutions.",
        },
        {
          title: "Efficient Big Data Solutions",
          text: "Harness Big Data tools for efficient insurance software solutions, enabling organizations to achieve even their most ambitious goals.",
        },
        {
          title: "Blockchain Innovation",
          text: "Embrace blockchain for heightened transparency, speed, and cost flexibility, essential in meeting customer demands and driving innovation in insurance.",
        },
        {
          title: "AI-Driven Insurance Solutions",
          text: "Experience AI-powered automation, from intelligent Chatbots to machine learning technologies improving insurance industry software solutions.",
        },
      ],
    },
    {
      kind: "banner",
      title: "Make Your Insurance Business Safer, Stable, & Productive With MoogleLabs",
      button: "Talk To Us",
    },
    {
      kind: "steps",
      eyebrow: "Process",
      title: "Our Process To Transform Your Insurance Software Solutions",
      paras: [
        "Be it end-to-end IT support, operational evolution, or developing some potent insurance software solutions, we have a very well-defined process to deliver tailored, efficient, and knowledgeable solutions.",
      ],
      button: "Talk To Us",
      items: [
        { title: "Mutually discussing project goals and objectives." },
        { title: "Converting business requirements into functional specifications." },
        { title: "Defining the initial architectural vision for the project." },
        { title: "Fostering a project plan with focus on risks and budgets." },
        { title: "Pushing a well-defined product strategy & development roadmap." },
        { title: "Financial Software" },
      ],
    },
    { kind: "cases", tone: "soft" },
  ],
  faq: [
    {
      q: "What insurance sectors does MoogleLabs serve?",
      a: "MoogleLabs specializes in providing innovative solutions for various insurance sectors, including life, health, property & casualty, and reinsurance.",
    },
    {
      q: "What type of software solutions do you offer for insurance companies?",
      a: "We offer a range of software solutions tailored to the insurance industry, including policy administration systems, claims management platforms, underwriting tools, and more.",
    },
    {
      q: "How can MoogleLabs help with legacy system modernization?",
      a: "Our experts can guide you through the process of modernising legacy systems, ensuring seamless integration with advanced technologies and improved operational efficiency.",
    },
    {
      q: "What is Customer Experience Transformation in the insurance domain?",
      a: "Customer Experience Transformation involves redefining strategies, workflows, processes, and technologies to enhance the overall customer experience, resulting in substantial positive shifts.",
    },
    {
      q: "How can IoT integration benefit insurance companies?",
      a: "IoT integration provides insurers with valuable data for risk assessment, pricing, and limiting liabilities, leading to more accurate underwriting decisions and improved customer service.",
    },
    {
      q: "What advantages does Big Data bring to the insurance industry?",
      a: "Leveraging Big Data enables insurance companies to analyze large volumes of information, leading to more precise risk assessment, better customer segmentation, and improved operational efficiency.",
    },
    {
      q: "How does blockchain technology impact transparency in insurance?",
      a: "Blockchain technology ensures transparency by creating an immutable ledger of transactions, reducing fraud, and increasing trust between stakeholders in the insurance industry.",
    },
    {
      q: "In what ways can Artificial Intelligence be utilized in the insurance sector?",
      a: "Artificial Intelligence can enhance various aspects of insurance, including claims processing, fraud detection, customer service through chatbots, and personalised policy recommendations.",
    },
    {
      q: "What does MoogleLab's full-cycle IT support entail?",
      a: "Our full-cycle IT support covers every phase of a project, from initial planning and development to ongoing maintenance and support, ensuring seamless and reliable technology solutions.",
    },
  ],
  cta: { title: "Cannot Find Your Query Here?", button: "Schedule A Call" },
};

export default page;
