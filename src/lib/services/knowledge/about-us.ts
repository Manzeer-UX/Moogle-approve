/** Testimonials ported verbatim from https://www.mooglelabs.com/about-us; page copy from the About Us document (below). */
import type { ServicePageData } from "@/lib/service-types";

const testimonials: { role: string; text: string; author?: string }[] = [
  {
    role: "Generative AI ChatBot for Twitter",
    text: "MoogleLabs team is skilled at what they do. They are punctual and responsive. They met all the deadlines. The communication skills are at par. They also helped me find another freelancers for my other work. I enjoyed working with them. Definitely I will hire them for my next projects.",
    author: "Vineet Dutta",
  },
  {
    role: "ML Model Deployment & MLOps SME to write and review blueprint and assessments",
    text: "MoogleLabs was an asset to this project. They were quick to respond to communications and asked all the right questions. I would hire them again for any project in this content area.",
    author: "Jennifer Lynn",
  },
  {
    role: "SME needed to develop a data collection X and exploration assessment for professional development",
    text: "This project lasted longer than intended due to some delays on both sides, and MoogleLabs stuck with it the entire time. Their expertise, hard work, and willingness to see this project through are much appreciated. I would welcome the chance to work with them again.",
    author: "Marlena Zapf",
  },
  {
    role: "Bespoke Version of Pinipol as per Discussions and Milestones.",
    text: "Excellent service. Highly recommended. Will use again.",
    author: "Kourosh Saeb-Parsy",
  },
  {
    role: "Add new functionality to an existing application",
    text: "Very happy with the completed work. MoogleLabs team did a great job and was very easy to work with",
    author: "Frank Warwick",
  },
  {
    role: "Portfolio website",
    text: "Great work and very efficient, very good communicator and always friendly.",
    author: "Gabriel G",
  },
  {
    role: "Seeking Data Scientists/Data Engineers with ETL, ML, Python and AWS experience [aws-gsml-2023-1]",
    text: "MoogleLabs did a great job on ETL and ML tasks using Amazon Web Services (AWS) capabilities. We'd be happy to work with them again.",
    author: "Paris K",
  },
  {
    role: "Integrate native App data into a TensorFlow ML/AI model",
    text: "Very knowledgeable in implementing complex Al/ML models. Easy to work with. Highly recommend hiring MoogleLabs for your project. The team effort is amazing and superb deliveries.",
    author: "Sajjad Syed",
  },
  {
    role: "Web3.0 Project",
    text: "Very cooperative and fast depolyment!",
    author: "Hassan Bawab",
  },
  {
    role: "Python developer to help develop and evaluate NLP solutions",
    text: "Highly recommend. They responded quick and where on task we decided to go a different direction on this.",
    author: "David Kob",
  },
  {
    role: "Integrate native App data into a TensorFlow ML/AI model",
    text: "MoogleLabs team did an amazing job for us! They have a very deep understanding of machine language models, preprocessing, and integration with TensorFlow. They met all the requirements and deliverables on time. They display critical thinking and contribute to the team. They have gone above and beyond to help advance our application. I look forward to working with the team gain and highly recommend them to anyone who wants to build an Al application.",
    author: "Sajjad Syed",
  },
  {
    role: "Implement Auto deployment in project using AWS Services",
    text: "The delivery on the project was seamless. The team was knowledgeable and flexible with their approach. Would recommend.",
    author: "Norbert Greene",
  },
  {
    role: "Integrate native App data into a TensorFlow ML/AI model",
    text: "MoogleLabs has done a fantastic job in integrating a very scalable DL/ML model into our platform. They understood the project details, quickly learned the functionality of the application, and implemented a LSTM based DL model based on the requirements. I would highly recommend them for any ML project.",
    author: "Sajjad Syed",
  },
  {
    role: "Al Algorithm Design | Skincare Recommendations",
    text: "Extremely skilled team. The A.I. project was unique and one of a kind, and MoogleLabs and their team were able to provide consulting, direction and execution that lead to a highly usable final product within the timeframe needed. Very responsive as well.These guys know what they're doing, highly recommend.",
    author: "Shafee Hassan",
  },
  {
    role: "Machine Learning Software for IT Consulting Firm",
    text: "Although documentation could be improved, we are satisfied with MoogleLabs' work. Their team was able to improve our operations costs with an understanding of our needs. They're proactive in identifying potential risks, as well. They are also good at setting expectations.",
  },
  {
    role: "DevOps Services for Digital Marketing Agency",
    text: "MoogleLabs' DevOps services enabled our production environment to efficiently process multiple PB of data - steadily increasing by 300 to 400 GB daily in a continual work cycle. Moreover, we are impressed by their communication efforts, high-quality work, and supportive team.",
  },
  {
    role: "Blockchain Dev for IT Services Company",
    text: "The new tool was instrumental to the client's business. MoogleLabs followed agile and Scrum methodology to manage tasks efficiently, and they impressed the internal team with their work ethic, technical expertise, and knowledge of the industry.",
  },
];


/**
 * Copy from the "MoogleLabs Webpage About Us" document (2026-12), in its section order. Sections 6
 * and 7 of the document are screenshots of the existing "Our Commitment To Excellence",
 * "Our Clients And Partners" and "What Our Clients Say?" sections, which are kept.
 */
const page: ServicePageData = {
  slug: "about-us",
  meta: {
    title: "About MoogleLabs – AI & Innovation Leaders",
    description:
      "As an artificial intelligence solution provider and AI/ML development company, MoogleLabs turns experiments into governed operations…",
  },
  group: "Knowledge",
  crumb: "About Us",
  hero: {
    eyebrow: "ABOUT MOOGLELABS | ENTERPRISE AI COMPANY",
    title: "Most AI Never Leaves the Lab.",
    accent: "We Engineer AI That Runs Your Business.",
    lede: "As an artificial intelligence solution provider and AI/ML development company, MoogleLabs turns experiments into governed operations. Through ai implementation consulting, data engineering services, and enterprise ai agent solutions, we build the intelligence layer enterprises scale reliably.",
    button: "Book a 30-Minute Discovery Call",
    strip: ["AWS, Azure & Google Cloud", "Model-Neutral", "100% IP Ownership"],
  },
  flow: {
    title: "MoogleLabs · lab to operations",
    label: "MoogleLabs: AI pilots, prototypes and ideas stuck in the lab are turned into governed operations through AI implementation consulting, data engineering and enterprise AI agents, with full IP ownership on AWS, Azure or Google Cloud",
    input: {
      tag: "IN THE LAB",
      chips: [
        "Pilots",
        "Prototypes",
        "Ideas"
      ],
      note: "experiments",
      raw: true
    },
    steps: {
      title: "We engineer",
      note: "model-neutral · any cloud",
      rows: [
        {
          tag: "Consult",
          text: "AI implementation planned"
        },
        {
          tag: "Data",
          text: "Data engineered and governed"
        },
        {
          tag: "Agents",
          text: "Enterprise AI agents deployed"
        }
      ]
    },
    ends: [
      {
        tone: "ok",
        icon: "check",
        title: "Runs your business",
        text: "Governed AI in production"
      },
      {
        tone: "sf",
        icon: "shield",
        title: "100% IP ownership",
        text: "On AWS, Azure or Google Cloud"
      }
    ]
  },
  glance: false,
  blocks: [
    // Section 2: Credibility Strip
    {
      kind: "facts",
      title: "",
      items: [
        {
          title: "2020 · Built for Production AI",
          text: "Conceptualized in 2020, launched in 2022 as a dedicated AI engineering unit.",
        },
        {
          title: "200+ · AI & Data Builders",
          text: "Engineers, data scientists, and architects across MoogleLabs and Moogle GCC.",
        },
        {
          title: "25+ Years · Delivery Heritage",
          text: "Enterprise engineering discipline and multi-decade delivery maturity.",
        },
        {
          title: "Mississauga, ON · North American Hub",
          text: "55 Village Centre Place, Suite 307, Mississauga, ON L4Z 1V9.",
        },
      ],
    },
    // Section 3: Why We Exist
    {
      kind: "intro",
      tone: "soft",
      eyebrow: "OUR STORY",
      title: "Built to Close the Gap Between AI Hype and Enterprise Reality.",
      paras: [
        "Traditional IT outsourcers treat AI as a side experiment, while standalone AI shops often lack the systems engineering rigor for live enterprise traffic. Founded in 2020 and launched in 2022 as a dedicated artificial intelligence services company, MoogleLabs quickly scaled to 45+ specialists. Today, we help businesses replace manual bottlenecks with secure, accountable AI operations.",
        "**Our Mission:** Move organizations past endless experimentation into secure, production-grade AI operations.",
        "**Our Vision:** Build the intelligence layer connecting people, proprietary data, and governed machine reasoning.",
      ],
    },
    // Section 4: Our Evolution
    {
      kind: "steps",
      eyebrow: "OUR JOURNEY",
      title: "Six Years of Compounding Deep-Tech Execution",
      items: [
        {
          title: "2020 · Conception",
          text: "Conceptualized as a dedicated partner for applied AI, data science, and engineering.",
        },
        {
          title: "2021 · Formulation",
          text: "Finalized the technical roadmap and delivery operating model.",
        },
        {
          title: "2022 · Launch & Rapid Growth",
          text: "Launched officially, scaled to 45+ specialists within months, and shipped early ML models for attrition prediction, screen damage detection, and managed cloud.",
        },
        {
          title: "2023 · Applied AI & Web3",
          text: "Delivered computer vision systems including SleepBleep driver safety alerts and face attendance, alongside Perpetual Exchange on Hedera HashGraph.",
        },
        {
          title: "2024 · Generative AI & Cloud",
          text: "Scaled enterprise GenAI, MLOps, cybersecurity, and multi-cloud delivery.",
        },
        {
          title: "2025–2026 · Autonomous Enterprise AI",
          text: "Expanded to 200+ AI and data specialists delivering production agents, data foundations, and scalable AI operations.",
        },
      ],
    },
    // Section 5: How We Work
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "OUR CULTURE",
      title: "We Think. We Care. We Deliver.",
      items: [
        {
          title: "Every Client Gets an Advocate",
          text: "We pair direct communication with a dedicated client advocate and measure success by live uptime, cycle-time reduction, and ROI.",
        },
        {
          title: "Extreme Ownership, Open Voices",
          text: "Diverse teams across continents empowered to challenge assumptions, take initiative, and own outcomes end to end.",
        },
        {
          title: "Privacy & Ethics Built In",
          text: "From synthetic training sets to zero-trust architectures, responsible data minimization and explainability are engineered from commit one.",
        },
      ],
    },
    // Section 5: Forward Thinkers
    {
      kind: "cards",
      tone: "dark",
      title: "Pioneering Innovation, Empowering Tomorrow",
      paras: [
        "At MoogleLabs, we don't just keep pace with technology; we shape what comes next. We build practical, reliable AI and engineering solutions that help ambitious businesses move faster and scale with confidence.",
      ],
      items: [
        {
          title: "Built for Real-World Impact",
          text: "We focus on solving meaningful business problems with AI and modern engineering rather than chasing trends for the sake of it.",
        },
        {
          title: "Connected Systems Thinking",
          text: "Every solution is designed to fit cleanly into your existing workflows, data, and architecture so teams can adopt it without friction.",
        },
        {
          title: "Security & Governance Early",
          text: "Data protection, access control, and responsible engineering practices are built into our work from the start, not bolted on later.",
        },
        {
          title: "Ready to Scale",
          text: "We architect systems and workflows that grow with your workload, user volume, and evolving business goals.",
        },
        {
          title: "Clear Accountability & Partnership",
          text: "You work directly with an engaged team that owns outcomes, communicates clearly, and stays focused on measurable results.",
        },
      ],
      button: "Hire AI Developers Now",
    },
    // Section 6: Badges (the document's screenshot of this section)
    {
      kind: "checklist",
      title: "Our Commitment To Excellence",
      paras: [
        "Being an AI development company, our foremost objective is to enhance the value of every project we embark upon. By doing so, we guarantee that our clients not only outshine the competition but also attain a level of excellence that sets them apart.",
      ],
      items: [
        { title: "Top Blockchain Companies 2025 By Superbcompanies" },
        { title: "Blockchain Development Companies By SeclectedFirms" },
        { title: "Top Blockchain Companies By Appfutura" },
        { title: "Top Artificial Intelligence Company in USA By GoodFirms" },
        { title: "Top Blockchain Development Company By iTRate" },
        { title: "Top Rated Mobile App Development Company By AppFirmsReviews" },
        { title: "Top Artificial Intelligence Company in Canada By TechBehemoths" },
        { title: "Top Generative AI Company By Clutch" },
        { title: "Top Service Provider 2025 By RightFirms" },
        { title: "Top Artificial Intelligence Companies In Canada by Supercompanies" },
        { title: "Top Software Development Companies By Topfirms" },
        { title: "Top Artificial Intelligence Company 2024 By Truefirms" },
        { title: "Top Artificial Intelligence Companies by Firmstalk" },
        { title: "Artificial Intelligence Company Of The Year 2025" },
        { title: "Rf Badge Top Artificial Intelligence 2026" },
        { title: "Top Clutch Ai Consulting Company Toronto 2026" },
        { title: "Top Clutch Ai Deployment Company San Francisco 2026" },
        { title: "Top Artificial Intelligence Companies Badge1" },
        { title: "Top Rated 2026" },
      ],
    },
    // Section 7 (the document's screenshot): clients and partners, then testimonials
    {
      kind: "chips",
      tone: "soft",
      title: "Our Clients And Partners",
      chips: ["Google", "IBM", "AWS", "Foundership", "Hyperledger", "Knowledger", "Bitani", "Zanran", "Voxi"],
    },
    {
      kind: "quotes",
      // Live testimonials from the backend; these ported ones show if it is unavailable.
      source: "testimonials",
      title: "What Our Clients Say?",
      paras: [
        "When you are working on anything like blockchain services, AI/ML solutions, Metaverse services, or anything that holds the potential to transform the world, winning confidence is not easy.",
      ],
      items: testimonials,
    },
    // Section 8: Conversion
    {
      kind: "banner",
      eyebrow: "START WITH CLARITY",
      title: "Ready to Put Production-Grade AI to Work?",
      text: "Bring us your toughest operational bottleneck, fragmented data stack, or stalled pilot. Spend 30 focused minutes with a senior MoogleLabs AI architect to map feasibility, security posture, and your fastest path to ROI.",
      button: "Schedule a Technical Discovery Call",
      note: "Direct access to senior AI architects · Zero obligation · Mutual NDA available on request",
    },
  ],
  faq: [],
  insights: false,
};

export default page;
