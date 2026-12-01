// Ported from https://www.mooglelabs.com/case-study/ai-powered-asset-management-platform (copy verbatim).
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "case-study/ai-powered-asset-management-platform",
  meta: {
    title: "AI-Powered Asset Management & Portfolio Tracking Platform",
    description: "AI-powered asset management platform enabling multi-asset portfolio tracking, AI-driven investment intelligence, and cross-asset portfolio management."
  },
  group: "Portfolio",
  crumb: "AI-Powered Multi-Asset Portfolio Platform",
  hero: {
    title: "Unified AI",
    accent: "Portfolio Management",
    lede: "Smarter decisions across every asset",
    button: "Begin Innovating Today"
  },
  glance: false,
  blocks: [
    {
      kind: "cards",
      eyebrow: "Overview",
      title: "About",
      paras: [
        "This AI-powered asset management platform was built for investors managing diversified portfolios across stocks, crypto, real estate, and precious metals. Traditional portfolio management systems often rely on fragmented tools, spreadsheets, and delayed insights, making it difficult to track performance holistically.",
        "The platform solves this by offering a unified dashboard that consolidates all asset classes in real time. With AI-based investment analytics, automated performance tracking, and predictive insights, users gain a clear, actionable view of their entire portfolio. Designed with a mobile-first approach, it enables confident, data-driven investment decisions anytime, anywhere."
      ],
      items: [
        {
          title: "Industry",
          points: [
            "FinTech"
          ]
        },
        {
          title: "Application Type",
          points: [
            "Web and Mobile Application"
          ]
        },
        {
          title: "Core Functionality",
          points: [
            "AI-driven multi-asset portfolio tracking and investment analytics"
          ]
        }
      ]
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Results",
      paras: [
        "AI-powered asset management platform delivering measurable investment intelligence"
      ],
      items: [
        {
          title: "62% Faster Portfolio Monitoring",
          text: "Unified cross-asset views eliminated manual tracking delays"
        },
        {
          title: "3× Forecasting Accuracy",
          text: "AI-driven trend analysis improved predictive confidence"
        },
        {
          title: "45% Fewer Tracking Errors",
          text: "Automated data normalization reduced manual mistakes"
        },
        {
          title: "Higher Engagement",
          text: "Real-time alerts and insights increased daily platform usage"
        },
        {
          title: "Improved ROI Potential",
          text: "Smarter allocation through AI portfolio optimization"
        }
      ]
    },
    {
      kind: "quote",
      tone: "dark",
      text: "They translated scattered requirements into a unified, scalable solution that delivers real-time insights across asset classes.",
      button: "Talk to Experts"
    },
    {
      kind: "cards",
      title: "Challenges",
      label: "Technical Challenges",
      items: [
        {
          title: "Secure Multi-Tenant Architecture",
          text: "Designing a system that securely isolates data across multiple enterprise users and organizations within a shared infrastructure."
        },
        {
          title: "Accurate Financial Computations",
          text: "Ensuring precision in portfolio valuations, returns, asset allocations, and forecasting models without rounding or reconciliation errors."
        },
        {
          title: "Third-Party ERP & Accounting Integrations",
          text: "Seamlessly integrating with external accounting, ERP, and financial systems for synchronized reporting and data consistency."
        },
        {
          title: "Role-Based Access Control (RBAC)",
          text: "Implementing granular permission layers to restrict portfolio visibility, transaction access, and administrative actions."
        },
        {
          title: "Large Dataset Performance Optimization",
          text: "Handling high-volume historical market data and portfolio records while maintaining low-latency analytics."
        },
        {
          title: "Audit Trail & Compliance Logging",
          text: "Maintaining immutable activity logs for transactions, portfolio adjustments, and AI-driven recommendations."
        },
        {
          title: "Data Encryption & Backup Systems",
          text: "Securing sensitive financial data through encryption at rest and in transit, with automated backup and disaster recovery mechanisms."
        }
      ]
    },
    {
      kind: "cards",
      title: "Operational Challenges",
      items: [
        {
          title: "Regulatory & Financial Compliance",
          text: "Aligning with financial reporting standards, regional regulations, and enterprise governance policies."
        },
        {
          title: "Enterprise Onboarding & Customization",
          text: "Adapting the platform to diverse institutional workflows, asset classes, and reporting formats."
        },
        {
          title: "Data Migration from Legacy Systems",
          text: "Transferring historical portfolio and accounting records from spreadsheets and outdated systems without data corruption."
        },
        {
          title: "Subscription & Enterprise Pricing Models",
          text: "Structuring flexible pricing tiers while supporting enterprise contracts and payment workflows."
        },
        {
          title: "Ongoing Security Monitoring",
          text: "Continuously monitoring infrastructure, access logs, and anomaly detection systems to mitigate financial risks."
        },
        {
          title: "Customer Training & Documentation",
          text: "Providing structured onboarding materials and financial education resources to ensure confident platform usage."
        },
        {
          title: "Infrastructure Cost Management",
          text: "Optimizing cloud resource utilization to balance performance demands with operational efficiency."
        }
      ]
    },
    {
      kind: "intro",
      tone: "soft",
      eyebrow: "Impact",
      title: "Why It Mattered?",
      paras: [
        "By unifying fragmented investment data into a single AI-powered portfolio management platform, investors gained faster insights, reduced risk exposure, and improved decision-making across all asset classes."
      ]
    },
    {
      kind: "cards",
      eyebrow: "Approach",
      title: "Our Approach-",
      paras: [
        "We focused on building a scalable, intelligence-first portfolio management system."
      ],
      items: [
        {
          title: "Unified Dashboard",
          text: "Centralized tracking for all asset classes"
        },
        {
          title: "AI Forecasting Models",
          text: "Time-series analysis for predictive insights"
        },
        {
          title: "Real-Time Alerts",
          text: "Proactive risk and volatility notifications"
        },
        {
          title: "Performance Benchmarking",
          text: "Comparative analysis across portfolios"
        },
        {
          title: "Mobile-First Design",
          text: "Seamless tracking on the go"
        },
        {
          title: "Scalable Architecture",
          text: "Built for global users and high data volumes"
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
          title: "Frontend",
          points: [
            "React.js",
            "Next.js"
          ]
        },
        {
          title: "Mobile",
          points: [
            "React Native",
            "Flutter"
          ]
        },
        {
          title: "Backend",
          points: [
            "Node.js (Express)",
            "Python (Django / FastAPI)"
          ]
        },
        {
          title: "API Layer",
          points: [
            "REST",
            "GraphQL"
          ]
        },
        {
          title: "Database",
          points: [
            "PostgreSQL",
            "Redis"
          ]
        },
        {
          title: "Cloud Infrastructure",
          points: [
            "AWS (EC2",
            "S3",
            "RDS)"
          ]
        },
        {
          title: "Authentication & Access Control",
          points: [
            "JWT",
            "OAuth 2.0",
            "Role-Based Access Control (RBAC)"
          ]
        },
        {
          title: "DevOps",
          points: [
            "Docker",
            "CI/CD pipelines"
          ]
        },
        {
          title: "Payments",
          points: [
            "Stripe",
            "Razorpay"
          ]
        },
        {
          title: "Monitoring & Observability",
          points: [
            "AWS CloudWatch",
            "Datadog"
          ]
        }
      ]
    },
    {
      kind: "table",
      eyebrow: "Results",
      title: "Before & After",
      paras: [
        "Replacing manual, disconnected tracking methods with AI-driven portfolio intelligence transformed how investors monitor risk, forecast performance, and optimize returns."
      ],
      columns: [
        "Feature / Metric",
        "Before – Fragmented Tracking",
        "After – Unified AI Platform"
      ],
      rows: [
        [
          "Portfolio Visibility",
          "Scattered across tools",
          "Unified cross-asset dashboard"
        ],
        [
          "Tracking Speed",
          "Slow, manual",
          "62% faster with automation"
        ],
        [
          "Forecast Accuracy",
          "Low accuracy",
          "3× improvement with AI"
        ],
        [
          "Risk Awareness",
          "Reactive insights",
          "Real-time predictive alerts"
        ],
        [
          "User Engagement",
          "Low",
          "High with AI insights"
        ],
        [
          "Decision Quality",
          "Incomplete data",
          "AI-driven recommendations"
        ]
      ]
    },
    {
      kind: "quote",
      tone: "soft",
      eyebrow: "Testimonial",
      title: "An AI Partnership That Felt Truly Collaborative",
      text: "The MoogleLabs team understood both the technical and financial complexities of building an AI-driven investment intelligence platform. They translated scattered requirements into a unified, scalable solution that delivers real-time insights across asset classes. Their expertise in AI asset management and cross-asset portfolio management made them a reliable long-term technology partner.",
      role: "Head of Product"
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
