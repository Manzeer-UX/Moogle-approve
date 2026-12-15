/** Ported from https://www.mooglelabs.com/healthcare-software-development. Body copy was edited on 2026-12-11 (plain wording), so it no longer matches the live page word for word. */
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "healthcare-software-development",
  meta: {
    title: "AI Healthcare Software Development Services",
    description:
      "MoogleLabs delivers AI-powered healthcare software development services with smart clinical apps, predictive analytics, and secure solutions for better care.",
  },
  group: "Industries",
  crumb: "Health",
  hero: {
    title: "Custom Healthcare Software Development",
    accent: "with AI",
    lede: "MoogleLabs’ healthcare IT solutions automate operations, enhance decision-making, and spark innovation for patient-centric care.",
    button: "Work With Us",
  },
  flow: {
    title: "Healthcare AI · patient-centric",
    label: "Healthcare software with AI: EHR, lab, imaging and device data is secured while operations are automated, AI supports clinical decisions and patients are served on any device, for better, compliant patient care",
    input: {
      tag: "CARE DATA",
      chips: [
        "EHR",
        "Labs",
        "Imaging",
        "Devices"
      ],
      note: "secure"
    },
    steps: {
      title: "Healthcare software",
      note: "secure · compliant",
      rows: [
        {
          tag: "Automate",
          text: "Admin and operations automated"
        },
        {
          tag: "Insight",
          text: "AI supports clinical decisions"
        },
        {
          tag: "Engage",
          text: "Patients served on any device"
        }
      ]
    },
    ends: [
      {
        tone: "ok",
        icon: "user",
        title: "Better patient care",
        text: "Faster, informed decisions"
      },
      {
        tone: "sf",
        icon: "shield",
        title: "Secure and compliant",
        text: "Health data protected"
      }
    ]
  },
  blocks: [
    {
      kind: "intro",
      eyebrow: "Overview",
      title: "Empowering Healthcare Solutions",
      paras: [
        "With extensive experience in IT, MoogleLabs leads the way in implementing advanced technology in the healthcare industry.",
        "Our healthcare software development solutions, supported by years of expertise and profound technical understanding, aim to provide a wide range of tools that enhance patient care and optimize operations.",
        "Whether it's reliable hospital information systems, remote patient care solutions, or fitness applications, we are dedicated to assisting you in your journey towards digital transformation.",
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Services",
      title: "Our Services",
      paras: ["Transform Your Healthcare Model With MoogleLabs."],
      button: "Connect Now",
      items: [
        { title: "Comprehensive Hospital Information Systems" },
        { title: "Value-Driven Electronic Health Records" },
        { title: "Robust Fitness & Health Awareness Apps" },
        { title: "Advanced Internet of Medical Things (IoMT)" },
        { title: "Ultra-productive Remote Patient Care Solutions" },
        { title: "Dynamic Data Engines" },
      ],
    },
    {
      kind: "checklist",
      eyebrow: "Technology",
      title: "Embrace The Healthcare Technology Trends",
      paras: [
        "When it comes to AI-based custom healthcare software development solutions, the service providers choose to move with caution. However, MoogleLabs ensures to offer reliable, effective, and secure healthcare IT solutions while feeding on AI, Data science, and all the tech trends redefining the healthcare landscape.",
      ],
      items: [
        { title: "Artificial Intelligence" },
        { title: "Blockchain" },
        { title: "Cloud Computing" },
        { title: "Digital Supply Chains" },
        { title: "Electronic Data Management Systems" },
        { title: "Hyper-Personalized Medicine" },
        { title: "Medical Chatbots & Mobile Healthcare Apps" },
        { title: "Telehealth Services" },
      ],
    },
    { kind: "cases", tone: "soft" },
    {
      kind: "checklist",
      tone: "dark",
      eyebrow: "Why MoogleLabs",
      title: "Why Choose MoogleLabs For Healthcare IT Solutions?",
      paras: [
        "At MoogleLabs, we understand that the healthcare industry demands innovative, secure, and reliable IT solutions to deliver the best patient care and simplify operations. Here are compelling reasons why MoogleLabs stands out as your trusted partner in healthcare software development.",
      ],
      button: "Connect Now",
      items: [
        {
          title: "Specialized Expertise",
          text: "Seasoned healthcare and IT experts dedicated to crafting custom solutions.",
        },
        {
          title: "Comprehensive Solutions",
          text: "A full suite of IT solutions designed exclusively for the healthcare sector.",
        },
        {
          title: "Security and Compliance",
          text: "Rigorous adherence to industry-leading compliance protocols like HIPA & more.",
        },
        {
          title: "Scalability and Flexibility",
          text: "Solutions designed to grow smoothly with your healthcare organization.",
        },
        {
          title: "User-Friendly Interfaces",
          text: "Intuitive interfaces for easy navigation and increased productivity.",
        },
        {
          title: "Innovation-Driven Approach",
          text: "Using AI, Blockchain, and Cloud Computing for forward-thinking solutions.",
        },
      ],
    },
    {
      kind: "banner",
      title: "Embrace The Most Advanced AI Solutions",
      text: "To Complement Healthcare Services And Patient Care",
      button: "Reach Our Team",
    },
  ],
  faq: [
    {
      q: "What types of healthcare IT solutions does MoogleLabs offer?",
      a: "MoogleLabs is a Custom Healthcare Software Development Company that provides a comprehensive suite of healthcare IT solutions, including Electronic Health Records (EHR) systems, Telehealth platforms, Medical Chatbots, and more.",
    },
    {
      q: "How does MoogleLabs ensure the security of patient data?",
      a: "We prioritize data security and strictly adhere to industry-leading protocols. Our solutions are designed to comply with healthcare regulations such as HIPAA, ensuring the protection of sensitive information.",
    },
    {
      q: "Can MoogleLabs customize solutions to fit the specific needs of our healthcare organization?",
      a: "Absolutely. We understand that each healthcare organization is unique. Our team works closely with you to design and implement solutions that align perfectly with your specific goals and workflows.",
    },
    {
      q: "What kind of training and support does MoogleLabs provide after inmplementation?",
      a: "We offer comprehensive training for your staff to ensure they can effectively use our solutions. Additionally, our team provides ongoing support, regular updates, and performance monitoring to maximize the benefits of the technology.",
    },
    {
      q: "How does MoogleLabs stay updated with the latest healthcare technology trends?",
      a: "We are committed to innovation. MoogleLabs stays up to date with healthcare technology by using the latest advancements like Artificial Intelligence, Blockchain, and Cloud Computing in our solutions.",
    },
  ],
  cta: { title: "Cannot Find Your Query Here?", button: "Write To Us" },
};

export default page;
