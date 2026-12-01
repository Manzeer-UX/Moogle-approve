// Ported verbatim from https://www.mooglelabs.com/case-study/ai-skill-assessment-question-generator
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "case-study/ai-skill-assessment-question-generator",
  meta: {
    title: "AI-driven Expert Questionnaire System for Precise Skill Evaluation",
    description:
      "An AI-powered question generation platform that creates domain-specific assessments, reduces manual effort and standardizes skill evaluation across roles.",
  },
  group: "Portfolio",
  crumb: "Expert Skill Assessment Questionnaire Creation",
  hero: {
    title: "AI-Driven Expert",
    accent: "Questionnaire System",
    lede: "Precision Skill Evaluation Across Every Job Role",
    button: "Create Your AI Assessment Tool",
  },
  glance: false,
  blocks: [
    {
      kind: "cards",
      eyebrow: "Overview",
      title: "About",
      paras: [
        "The client specializes in corporate hiring, professional training, and workforce development. Their assessment process depended on generic question banks and manual questionnaire creation, which slowed down hiring cycles and often resulted in inaccurate evaluations. They needed a system that could generate expert-level technical and behavioral questions tailored to job roles, difficulty levels, and competency frameworks.",
        "The platform had to support MCQs, coding tasks, case scenarios, and role-based assessments while producing answer keys and rubrics automatically. The backend required an AI-driven generation engine, validation layers, quality scoring models, and secure storage to prevent leaks or exposure.",
      ],
      items: [
        {
          title: "Industry",
          points: ["Corporate Learning"],
        },
        {
          title: "Application Type",
          points: ["AI-Powered Questionnaire Generation Platform"],
        },
        {
          title: "Core Functionality",
          points: ["AI-based question creation, competency mapping, validation pipeline, secure assessment management"],
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Results",
      paras: ["The AI-driven generator transformed questionnaire creation and standardized assessment quality."],
      items: [
        {
          title: "Speed",
          text: "3× faster question creation across departments",
        },
        {
          title: "Effort",
          text: "70 percent reduction in manual work for HR and trainers",
        },
        {
          title: "Quality",
          text: "95 percent consistency validated by SMEs",
        },
        {
          title: "Scale",
          text: "20,000 plus unique questions across 40 plus job roles",
        },
        {
          title: "Efficiency",
          text: "Hiring cycle time reduced by 40 percent",
        },
      ],
    },
    {
      kind: "quote",
      tone: "dark",
      text: "This system finally gave us expert-level questions without the weeks of manual work.",
      button: "Contact Our Team",
    },
    {
      kind: "cards",
      title: "Challenges",
      label: "Technical Challenges",
      items: [
        {
          title: "Multi-domain AI Question Generator",
          text: "Building an AI engine capable of producing accurate questions across varied technical and behavioral domains.",
        },
        {
          title: "Difficulty-Level Classification",
          text: "Creating a reliable taxonomy to tag each question as easy, medium, or hard.",
        },
        {
          title: "Bias- and Repetition-Free Output",
          text: "Ensuring the system generates unique questions without bias or redundancy.",
        },
        {
          title: "Accurate Keys and Explanations",
          text: "Maintaining high precision in AI-generated answers and rationale across all topics.",
        },
        {
          title: "LLM Validation Pipeline",
          text: "Integrating automated scoring, SME feedback loops, and model corrections.",
        },
        {
          title: "Secure Question Storage",
          text: "Developing leak-proof storage and access controls to protect proprietary content.",
        },
      ],
    },
    {
      kind: "cards",
      title: "Operational Challenges",
      items: [
        {
          title: "Competency Role Mapping",
          text: "Linking every job role to the correct skills, domains, and competency frameworks.",
        },
        {
          title: "SME Alignment",
          text: "Organizing experts around consistent formats, weights, and question standards.",
        },
        {
          title: "High-Volume Questionnaire Management",
          text: "Handling large-scale generation needs across hiring and training teams.",
        },
        {
          title: "Industry Standard Compliance",
          text: "Ensuring every assessment meets the expectations of certifications and industry bodies.",
        },
        {
          title: "Team Training",
          text: "Preparing HR and trainers to use and trust the AI-driven workflow.",
        },
        {
          title: "Rapid Iteration",
          text: "Keeping pace with evolving job role requirements and emerging skill categories.",
        },
      ],
    },
    {
      kind: "intro",
      tone: "soft",
      title: "Why It Mattered",
      paras: [
        "Accurate questionnaires define how effectively organizations measure skill. Automating expert-level question creation removed manual bottlenecks and ensured consistent, high-quality assessments across all roles.",
      ],
    },
    {
      kind: "cards",
      eyebrow: "Approach",
      title: "Our Approach-",
      paras: [
        "We built a domain-aware AI question generator backed by competency mapping, validation layers and secure delivery workflows.",
      ],
      items: [
        {
          title: "AI Generator",
          text: "LLM-based question creation trained on domain-specific datasets",
        },
        {
          title: "Competency Mapping",
          text: "Linking every question to skills, job roles and frameworks like Bloom’s taxonomy and KPIs",
        },
        {
          title: "Validation Layers",
          text: "Automated difficulty scoring, plagiarism checks and quality scoring",
        },
        {
          title: "Review Dashboards",
          text: "Simple tools for HR and educators to edit, approve and deploy",
        },
        {
          title: "Universal Export",
          text: "Formats compatible with ATS, LMS and exam systems",
        },
        {
          title: "Secure Storage",
          text: "Encrypted pipelines and RBAC for leak-proof management",
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Our Tools:",
      items: [
        {
          title: "LLM Models",
          points: ["GPT-4", "LLaMA", "Mistral", "custom fine-tuned models"],
        },
        {
          title: "ML Pipelines",
          points: ["Difficulty prediction", "quality scoring"],
        },
        {
          title: "Backend",
          points: ["Python", "FastAPI", "microservices"],
        },
        {
          title: "Frontend",
          points: ["React", "Next.js"],
        },
        {
          title: "Databases",
          points: ["PostgreSQL", "MongoDB", "Redis"],
        },
        {
          title: "Security",
          points: ["AES encryption", "RBAC", "audit logs"],
        },
        {
          title: "DevOps",
          points: ["Docker", "AWS ECS", "S3", "CloudWatch"],
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Results",
      title: "Before & After",
      paras: [
        "Moving from manual questionnaire creation to an AI-driven system dramatically improved speed, consistency, scalability, and hiring efficiency across departments.",
      ],
      columns: ["Feature / Metric", "Before (Manual Creation)", "After (AI-Driven Creation)"],
      rows: [
        ["Creation time for questionnaire", "5–10 days", "1–2 hours"],
        ["Question quality consistency", "Extremely variable", "95 percent consistent"],
        ["SME time investment", "20–25 hours/week", "5–6 hours/week"],
        ["Scalability", "Limited by human effort", "20,000+ questions generated"],
        ["Hiring cycle time", "20–30 days", "40 percent faster"],
      ],
    },
    {
      kind: "quote",
      tone: "soft",
      eyebrow: "Testimonial",
      title: "A Game-Changer for How We Guide Learners and Jobseekers",
      text: "Before this platform, our recommendations were mostly generic and often missed what learners actually needed. We spent hours trying to manually guide students and professionals, and even then the results were inconsistent. The new AI-driven recommendation engine changed everything. It reads user behavior, understands skill levels, and suggests courses and job roles that genuinely fit their goals. Our completion rates went up, placements became faster, and our counselling workload dropped dramatically. It feels like having a full team of expert advisors working behind the scenes, but with far more precision and consistency.",
      role: "Director of Career Service",
    },
    {
      kind: "links",
      title: "Similar Case study",
      items: [
        {
          title: "AI-Powered Screen Damage Detection System",
          text: "An automated approach to check screen damage to create accurate quotes for refurbished phones online.",
          tag: "AI/ML",
          meta: "Python · OpenCV · PyTorch · Flask · AWS S3",
          slug: "case-study/ai-powered-screen-damage-detection",
        },
        {
          title: "Facial Recognition Attendance Tracking Solution",
          text: "Automated attendance marking using facial recognition technology that works with variable angles and network strengths to ensure accuracy.",
          tag: "AI/ML",
          meta: "OpenCV · FaceNet · Python · Flask · Raspberry Pi",
          slug: "case-study/ai-facial-recognition-attendance-system",
        },
      ],
    },
  ],
  faq: [],
  insights: false,
};

export default page;
