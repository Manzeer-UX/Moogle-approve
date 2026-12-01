/** Ported verbatim from https://www.mooglelabs.com/about-us */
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


const page: ServicePageData = {
  slug: "about-us",
  meta: {
    title: "About MoogleLabs – AI & Innovation Leaders",
    description:
      "Learn about MoogleLabs, a tech innovator in AI, ML, blockchain & data science driving digital transformation with future-ready solutions and expert teams.",
  },
  group: "Knowledge",
  crumb: "About Us",
  hero: {
    eyebrow: "Dive Into A More Capable",
    title: "Ecosystem With",
    accent: "AI/ML Services & More",
    lede: "We Are The Innovators of Today Who Reflect On The Tech Future Of Tomorrow!",
    button: "Let's Talk",
  },
  blocks: [
    {
      kind: "intro",
      eyebrow: "Overview",
      title: "Engineering Intelligent Operating Layers for Modern Enterprises",
      paras: [
        "We are a specialist artificial intelligence engineering company focused on building intelligent operating layers for modern enterprises.",
        "Our work sits between human decision-makers and machine intelligence, designing AI systems that automate workflows, augment human judgment, and transform fragmented processes into self-learning digital operations.",
        "Beyond services, we develop proprietary AI platforms and tools that accelerate enterprise AI adoption and deployment at scale.",
        "Our mission: To move organizations from AI experimentation to production-grade intelligent operations.",
      ],
    },
    {
      kind: "intro",
      tone: "soft",
      title: "Our Vision: Building the Intelligence Layer for Every AI-Driven Enterprises",
      paras: [
        "As enterprises evolve from software-driven systems to AI-native organizations, the defining infrastructure will be the intelligence layer connecting people, data, and machine reasoning.",
        "We build that layer.",
      ],
    },
    {
      kind: "steps",
      title: "History Of MoogleLabs",
      items: [
        {
          title: "In 2020",
          text: "This year, MoogleLabs was an idea. The abundance of traditional IT companies in the market, and the will to stand out of the crowd, encouraged us to consider future technologies. From the initial stage, we envisioned an organization that would develop and incorporate new technologies as they arrived. During this period, we conceptualized establishing an Innovative and energetic environment that can produce quality outputs for our clients looking for consulting, technology, outsourcing, modernization, DevOps, Data Sciences, applied AI, cybersecurity, and next-generation digital services. Thus, we thought of MoogleLabs.",
        },
        {
          title: "In 2021",
          text: "Pioneered by the three tech-geeks with 15-25 years of experience in consulting, technology, outsourcing, modernization, DevOps, Data Sciences, applied AI, cybersecurity, and next-generation digital services, MoogleLabs processes started to take shape in the second year. In this stage, we created the overall plan for the organization, including the road map, a complete analysis of the market, and our complete pitch to the market. It was the time of the pandemic, which did hamper the process, but we stayed focused on creating the perfect plan for an exceptional launch.",
        },
        {
          title: "In 2022",
          text: "In 2022, we officially launched MoogleLabs as an organization and have already worked on several projects. We grew our team, created a discovery mindset to build a research unit, and grew together with our product offerings expansion. By mid-year, we tripled in size to really put some muscle behind expanding our features. Some of the projects we have worked on include the Employee Attrition Prediction Model, the Screen Damage detection model, and managed cloud infrastructure for a number of clients, allowing them a faster go-to-market time. We are now established as a unit with 45+ team members, currently in exploring mode, working on things not a lot of people do, and looking for collaborations as Partnerships for DevOps, Data Analytics, and Blockchain to add to our innovation ecosystem. Recently, we have added Web 3.0 migration and Metaverse services to our portfolio.",
        },
        {
          title: "In 2023",
          text: "MoogleLabs achieved significant milestones in 2023, expanding our team and solidifying our role as an innovation leader. We focused on delivering high-impact solutions, including the AI-powered road safety tool SleepBleep, a suite of computer vision applications like Mobile Screen Damage Detection, and an advanced Face Attendance System. On the blockchain front, we pioneered the Perpetual Exchange initiative on the Hedera HashGraph network. Through active participation in global webinars and industry events, we strengthened our presence in the tech domain while maintaining a vibrant culture of town halls and client collaborations, setting a strong foundation for future growth.",
        },
        {
          title: "In 2024",
          text: "In 2024, MoogleLabs pivoted toward deep-tech integration and scaling our Generative AI and Web3 ecosystems. We focused on refining our Managed Cloud Infrastructure to offer unparalleled go-to-market speed for global enterprises. This year was marked by a strategic expansion into Metaverse services, helping clients navigate immersive digital environments. By doubling down on MLOps and cybersecurity, we ensured that our AI deployments were not only innovative but resilient and secure. Our team continued to grow in expertise, fostering a research-first mindset that transformed complex technological challenges into streamlined, next-generation digital services for an evolving market.",
        },
        {
          title: "In 2025",
          text: "By 2025, MoogleLabs evolved its strategic positioning toward building intelligent, governed AI-native software ecosystems powered by our proprietary ISLC™ (Intelligent Software Lifecycle Control) framework. This structured architecture enables systems to generate, validate, and continuously adapt throughout the software lifecycle. We integrated this lifecycle intelligence with advanced Agentic AI systems, automated security governance, and enterprise Web3 decentralized infrastructures. By converging data engineering, blockchain, and DevOps into this unified framework, we successfully transitioned enterprises from traditional delivery models to highly scalable, autonomous workflows capable of continuous learning, operational intelligence, and secure, governed AI execution.",
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Services",
      title: "Technology Excellence",
      items: [
        {
          title: "AI Development Solutions",
          text: "Architecting end-to-end AI systems that transform bold ideas into intelligent, production-ready realities.",
        },
        {
          title: "Generative AI Solutions",
          text: "Creating content, code, and experiences that didn't exist yesterday, powered by the models shaping tomorrow.",
        },
        {
          title: "Agentic AI Development",
          text: "Building autonomous AI agents that think, plan, and act, so your business never stops moving forward.",
        },
        {
          title: "Machine Learning Services",
          text: "Harnessing data-driven insights for smarter, automated decision-making that scales with your ambitions.",
        },
        {
          title: "Low-Code No-Code Development",
          text: "Accelerating digital innovation with rapid, visual-first development that turns ideas into live products.",
        },
        {
          title: "Blockchain Services",
          text: "Building decentralized systems with trust, transparency, and the resilience to redefine how business gets done.",
        },
        {
          title: "DevOps Services",
          text: "Streamlining development and operations for agile, continuous delivery at the speed your business demands.",
        },
        {
          title: "Data Engineering",
          text: "Transforming raw, siloed data into structured intelligence pipelines that power decisions worth making.",
        },
        {
          title: "AI Consulting Services",
          text: "Cutting through the AI noise with expert guidance that aligns cutting-edge technology to your real business goals.",
        },
        {
          title: "AI Application Testing",
          text: "Validating AI systems with rigorous testing frameworks that ensure your models perform as brilliantly in production as they do on paper.",
        },
        {
          title: "GDPR and HIPAA Compliance",
          text: "Safeguarding your business and your customers with compliance solutions that turn regulatory complexity into a competitive advantage.",
        },
      ],
    },
    {
      kind: "cards",
      title: "Our Value",
      paras: [
        "MoogleLabs serves as a digital partner for your business, delivering customer centric and intelligent experiences that are aesthetically pleasing too.",
      ],
      items: [
        {
          title: "Happy People",
          text: "We’ve built a diverse and inclusive environment with talented pool from all perspectives, cultures, races, backgrounds, religions, genders, abilities, orientations, and ages to help them 10x their lives.",
        },
        {
          title: "Unstoppable Team",
          text: "We foster a culture of knowledge sharing and mutual support, where team members leverage each other's strengths to achieve exceptional results. Through open communication and a shared vision, we operate as a cohesive unit, consistently exceeding expectations.",
        },
        {
          title: "Growth Mindset",
          text: "MoogleLabs adventure works on growth based on both personal and professional front. We believe in widening boundaries both for ourselves and customers. We seek problems as challenges and obstacles as opportunities to learn.",
        },
        {
          title: "Extreme Ownership",
          text: "Freedom of initiative and carrying the best motivation level drive continuous improvement of our platform and expedites the customers' success. Let's stretch the boundaries together by being a part of the team.",
        },
      ],
      button: "Let’s Connect",
    },
    {
      kind: "cards",
      tone: "dark",
      eyebrow: "Why MoogleLabs",
      title: "Pioneering Innovation,Empowering Tomorrow",
      paras: [
        "At MoogleLabs, we don't just keep pace with technology; we redefine it. What sets us apart is our unwavering commitment to pushing boundaries, creating solutions that not only adapt to the future but shape it.",
      ],
      items: [
        {
          title: "Innovators At Heart",
          text: "We breathe innovation. From AI and blockchain to the metaverse and Web 3.0, we lead the charge in emerging technologies, pioneering solutions that anticipate and respond to evolving industry needs.",
        },
        {
          title: "Purpose-Driven Technology",
          text: "We believe in technology with a purpose. As an AI ML company, our solutions aren't just cutting-edge; they're designed to empower businesses and individuals, enabling them to thrive.",
        },
        {
          title: "Holistic Approach",
          text: "We understand that technology doesn't exist in isolation. Our experts delve deep, considering the broader impact and integration of our solutions within your ecosystem, ensuring seamless operation",
        },
        {
          title: "Security By Design",
          text: "Security is not an afterthought; it's woven into the very fabric of our solutions. From crypto wallets to blockchain networks, we provide robust security measures, safeguarding your digital assets.",
        },
        {
          title: "Community-Driven Innovation",
          text: "We are one of the leading machine learning development companies which shapes our belief in the power of collaboration. Our projects are all about building communities and fostering inclusivity.",
        },
        {
          title: "Adaptability & Scalability",
          text: "In a rapidly changing digital landscape, flexibility is key. Our solutions are designed to grow with you, adapting to new challenges and scaling seamlessly to meet increasing demands.",
        },
        {
          title: "Ethical Framework",
          text: "We take pride in our ethical approach to technology. Our solutions prioritize transparency, fairness, and accountability, ensuring that they not only drive progress but do so responsibly.",
        },
        {
          title: "Client-Centric Philosophy",
          text: "Your success is our success. We work hand-in-hand with our clients, understanding their unique needs, and delivering tailored solutions that drive tangible, lasting results.",
        },
      ],
      button: "Hire AI Developers Now",
    },
    {
      kind: "checklist",
      eyebrow: "Recognition",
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
      tone: "soft",
      eyebrow: "Testimonial",
      title: "What Our Clients Say?",
      paras: [
        "When you are working on anything like blockchain services, AI/ML solutions, Metaverse services, or anything that holds the potential to transform the world, winning confidence is not easy.",
      ],
      items: testimonials,
    },
    {
      kind: "cards",
      title: "Our Culture",
      paras: [
        "We don't settle for less! If our MoogleLabs team has the potential to bring out the real-time solution for the businesses, we provide them with much tranquility and ease at the workplace.",
      ],
      items: [
        {
          title: "We Think. We Care. We Deliver",
          text: "Alone we cannot change the world, but with certain things, we can craft the future and work for business outcomes. We believe in the success of our clients, the accomplishments of our team, and the value we provide for the industry. We follow transparency, compassion, and collaboration.",
        },
        {
          title: "Speaking Up",
          text: "We encourage our team to present their views freely and without any hesitation. Our right attitude fuels up the constructive approach towards our businesses. We have allowed every individual in our team to think and act like an owner. We strive to CREATE a difference.",
        },
        {
          title: "Being good to each other",
          text: "We are open, honest, and sincere not only towards our ideas but while building a team, clients, and communities. We support each other and stay good with each other.",
        },
      ],
    },
    {
      kind: "banner",
      title: "Got A Killer Product Idea?",
      text: "Bring it to life now with no more delay!",
      button: "Meet Us for Digital Coffee",
    },
    { kind: "cases", tone: "soft" },
  ],
  faq: [],
};

export default page;
