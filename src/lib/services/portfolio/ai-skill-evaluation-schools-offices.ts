// Ported from https://www.mooglelabs.com/case-study/ai-skill-evaluation-schools-offices (copy verbatim).
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "case-study/ai-skill-evaluation-schools-offices",
  meta: {
    title: "AI-Powered Skill Evaluation Platform for Schools & Offices",
    description: "AI-powered skill evaluation platform automating scoring for schools and enterprises with NLP, speech analysis, coding tests, and real-time analytics."
  },
  group: "Portfolio",
  crumb: "AI-Powered Skill Evaluation Platform for Schools & Offices",
  hero: {
    title: "AI-Powered",
    accent: "Competency Evaluation System",
    lede: "Automation Using an AI Assessment Tool for Education & Corporate Entities",
    button: "Develop Your AI App"
  },
  glance: false,
  blocks: [
    {
      kind: "cards",
      eyebrow: "Overview",
      title: "About",
      paras: [
        "The client operates in both the education and corporate L&D space, providing evaluation services to schools, universities, and enterprise-level workforce management teams. Their existing assessment process was inefficient, manual, and dependent on subjective scoring, making it difficult to scale.",
        "They required a comprehensive AI-powered skill evaluation platform capable of automating multi-modal assessments, including AI-based evaluation of written responses through NLP, and speech-based scoring via recognition, tone, and sentiment analysis. Additionally, it had automated code evaluation using generated test cases, behavioral scoring aligned to predefined rubrics, cognitive pattern analysis, personalized improvement recommendations, and seamless integration into LMS and HR systems.",
        "From an engineering standpoint, the automated assessment software for schools and offices demanded multi-modal AI, scalable scoring pipelines, and secure, audited decision-making models suitable for both education assessments and enterprise hiring cycles."
      ],
      items: [
        {
          title: "Industry",
          points: [
            "Corporate Learning"
          ]
        },
        {
          title: "Application Type",
          points: [
            "Web Platform & API-based Assessment System"
          ]
        },
        {
          title: "Core Functionality",
          points: [
            "AI-based skill evaluation, automated scoring, analytics platform"
          ]
        }
      ]
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Results",
      paras: [
        "The AI-powered skill evaluation platform helped the client move from slow, inconsistent scoring to a fast, scalable, and data-driven assessment system"
      ],
      items: [
        {
          title: "Consistency",
          text: "85% improvement in scoring consistency"
        },
        {
          title: "Speed",
          text: "4 times faster evaluation cycle, reducing days of work to minutes"
        },
        {
          title: "Efficiency",
          text: "30% reduction in training costs through targeted upskilling"
        },
        {
          title: "Accuracy",
          text: "90% accuracy in progress and performance analytics"
        },
        {
          title: "Scalability",
          text: "More than 10,000 assessments completed in the first 90 days with zero downtime."
        }
      ]
    },
    {
      kind: "quote",
      tone: "dark",
      text: "The platform transformed our evaluation process and gave us the confidence to scale without compromise.",
      button: "Contact Our Team"
    },
    {
      kind: "cards",
      title: "Challenges",
      label: "Technical Challenges",
      items: [
        {
          title: "Multi-Modal AI Development",
          text: "Building AI that can reliably evaluate text, speech, coding, and behavioral inputs together."
        },
        {
          title: "Explainable Scoring Models",
          text: "Creating transparent models that justify scoring decisions and stay close to human judgment."
        },
        {
          title: "High-Load Architecture",
          text: "Designing systems that handle thousands of concurrent assessments without slowing or failing."
        },
        {
          title: "Enterprise-Grade Security",
          text: "Protecting sensitive academic and corporate data with strict security and compliance controls."
        }
      ]
    },
    {
      kind: "cards",
      title: "Operational Challenges",
      items: [
        {
          title: "Transition to AI-Driven Evaluation",
          text: "Helping teams shift from manual scoring habits to automated, AI-supported workflows."
        },
        {
          title: "Rubric Alignment Across Domains",
          text: "Ensuring scoring frameworks match academic standards and diverse corporate role expectations."
        },
        {
          title: "Handling Diverse Data Inputs",
          text: "Managing inconsistent formats from multiple institutions without disrupting assessment accuracy."
        },
        {
          title: "Guaranteed Uptime Under Pressure",
          text: "Keeping the platform fully available during high-volume exam periods and hiring cycles."
        }
      ]
    },
    {
      kind: "intro",
      tone: "soft",
      eyebrow: "Impact",
      title: "Why It Mattered",
      paras: [
        "Accurate assessment shapes learning outcomes and hiring decisions. Automation of evaluation using an AI skill assessment platform for students & employees removed bias, improved speed, and helped institutions offer more personalized growth paths at scale. This platform now acts as a unified AI assessment tool for education and the corporate workforce, enabling real-time, quantified decision-making."
      ]
    },
    {
      kind: "cards",
      eyebrow: "Approach",
      title: "Our Approach-",
      paras: [
        "We built a multi-modal AI engine supported by scalable microservices and secure data pipelines."
      ],
      items: [
        {
          title: "AI Engine",
          text: "NLP, speech analysis, and ML models built to evaluate writing, speaking, coding, and behavior"
        },
        {
          title: "Scoring Framework",
          text: "Configurable rubrics for academic standards and diverse job roles"
        },
        {
          title: "Scalable Architecture",
          text: "Microservices and distributed pipelines for high-volume assessment cycles"
        },
        {
          title: "Insight Dashboards",
          text: "Real-time analytics with predictive recommendations"
        },
        {
          title: "Security Layer",
          text: "Enforced audit trails and enterprise-grade data protection"
        }
      ]
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Tools",
      title: "Our Tools:",
      items: [
        {
          title: "ML & AI",
          points: [
            "TensorFlow",
            "PyTorch",
            "HuggingFace Transformers"
          ]
        },
        {
          title: "NLP & Speech",
          points: [
            "BERT",
            "Whisper",
            "SpaCy",
            "Custom scoring models"
          ]
        },
        {
          title: "Backend",
          points: [
            "Python",
            "FastAPI",
            "Node.js microservices"
          ]
        },
        {
          title: "Frontend",
          points: [
            "React.js",
            "Tailwind",
            "Next.js"
          ]
        },
        {
          title: "Database",
          points: [
            "PostgreSQL",
            "Redis",
            "AWS S3"
          ]
        },
        {
          title: "DevOps",
          points: [
            "AWS Lambda",
            "ECS",
            "Docker",
            "CI/CD"
          ]
        }
      ]
    },
    {
      kind: "table",
      eyebrow: "Results",
      title: "Before & After",
      paras: [
        "The implementation of an AI-driven interview and evaluation system resulted in a significant increase in accuracy, speed, and cost-efficiency."
      ],
      columns: [
        "Feature / Metric",
        "Before",
        "After"
      ],
      rows: [
        [
          "Scoring Accuracy",
          "50–60%",
          "85% AI‑standardized accuracy"
        ],
        [
          "Evaluation Time",
          "24–72 hours",
          "Few seconds to minutes"
        ],
        [
          "Training Costs",
          "High (generic training)",
          "30% reduction (targeted upskilling)"
        ],
        [
          "Progress Tracking",
          "Manual reports",
          "Real‑time dashboards (90% precision)"
        ],
        [
          "Scalability",
          "Limited",
          "Thousands of automated assessments for schools & offices"
        ]
      ]
    },
    {
      kind: "quote",
      tone: "soft",
      eyebrow: "Testimonial",
      title: "A Complete Shift in How We Evaluate Skills",
      text: "The platform transformed our evaluation process and gave us the confidence to scale without compromise. What once took days now takes minutes, and accuracy has brought new trust across our academic and corporate teams. Beyond speed, what impressed us most was the transparency in scoring and how easily our staff adapted to the new workflow. The insights have helped us personalize learning, improve hiring decisions, and remove the bias we struggled with for years. It’s become a core part of how we assess performance across the organization.",
      role: "Director of Learning Innovation"
    },
    {
      kind: "links",
      eyebrow: "More Work",
      title: "Similar Case study",
      items: [
        {
          title: "AI-Powered Screen Damage Detection System",
          text: "An automated approach to check screen damage to create accurate quotes for refurbished phones online.",
          tag: "AI/ML",
          meta: "Python · OpenCV · PyTorch · Flask · AWS S3",
          slug: "case-study/ai-powered-screen-damage-detection"
        },
        {
          title: "Facial Recognition Attendance Tracking Solution",
          text: "Automated attendance marking using facial recognition technology that works with variable angles and network strengths to ensure accuracy.",
          tag: "AI/ML",
          meta: "OpenCV · FaceNet · Python · Flask · Raspberry Pi",
          slug: "case-study/ai-facial-recognition-attendance-system"
        }
      ]
    }
  ],
  faq: [],
  insights: false
};

export default page;
