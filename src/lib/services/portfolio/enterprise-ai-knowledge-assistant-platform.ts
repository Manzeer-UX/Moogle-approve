// Ported from https://www.mooglelabs.com/case-study/enterprise-ai-knowledge-assistant-platform (copy verbatim).
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "case-study/enterprise-ai-knowledge-assistant-platform",
  meta: {
    title: "Enterprise AI Search & AI Knowledge Assistant Platform",
    description: "Enterprise AI search platform and AI-powered knowledge management solution enabling secure knowledge discovery, AI assistants, and contextual enterprise search."
  },
  group: "Portfolio",
  crumb: "Enterprise AI Search & Knowledge Assistant",
  hero: {
    title: "Enterprise AI",
    accent: "Search Platform",
    lede: "Smarter access to enterprise knowledge",
    button: "Innovation Journey Begins Here"
  },
  glance: false,
  blocks: [
    {
      kind: "cards",
      eyebrow: "Overview",
      title: "About",
      paras: [
        "This enterprise AI search platform was designed to address the growing challenge of fragmented organizational knowledge. In large enterprises, information is distributed across dozens of tools, making it difficult for employees to find accurate documents, conversations, tickets, or code when they need it.",
        "The solution acts as an AI knowledge assistant and enterprise AI assistant, connecting with over 40 internal systems to create a unified AI-powered knowledge base. Through natural-language queries and contextual retrieval, employees gain instant access to trusted internal data while organizations maintain full control through secure, self-hosted deployment."
      ],
      items: [
        {
          title: "Industry",
          points: [
            "Enterprise Software"
          ]
        },
        {
          title: "Application Type",
          points: [
            "Web-Based Enterprise AI Platform"
          ]
        },
        {
          title: "Core Functionality",
          points: [
            "Enterprise AI search, AI knowledge assistant, and AI-powered knowledge management"
          ]
        }
      ]
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Results",
      paras: [
        "Enterprise AI search and AI-powered knowledge management delivering measurable productivity gains"
      ],
      items: [
        {
          title: "Information Discovery Speed",
          text: "75% reduction in time spent searching for internal knowledge"
        },
        {
          title: "Workflow Efficiency",
          text: "2× improvement through enterprise AI assistant automation"
        },
        {
          title: "Work Duplication Reduction",
          text: "40% fewer repeated tasks due to better visibility"
        },
        {
          title: "Decision Accuracy",
          text: "Improved outcomes using a centralized AI-powered knowledge base"
        },
        {
          title: "Security & Compliance",
          text: "Enterprise-grade protection via fully self-hosted AI search platform"
        }
      ]
    },
    {
      kind: "quote",
      tone: "dark",
      text: "Their deep understanding of AI knowledge management, security, and enterprise workflows resulted in faster decision-making and measurable productivity gains.",
      button: "Talk to MoogleLabs"
    },
    {
      kind: "cards",
      title: "Challenges",
      label: "Technical Challenges",
      items: [
        {
          title: "Semantic Understanding Across Formats",
          text: "Accurately interpreting PDFs, tickets, chats, code repositories, and structured records using embedding models and LLM-based semantic parsing."
        },
        {
          title: "Relevance Ranking Across Heterogeneous Sources",
          text: "Delivering context-aware results when identical concepts exist across Slack, Jira, GitHub, Confluence, and CRM systems."
        },
        {
          title: "Ambiguous Query Handling",
          text: "Interpreting incomplete or conversational natural-language questions while reducing hallucination risks in generated answers."
        },
        {
          title: "Real-Time Indexing & Sync",
          text: "Continuously ingesting and updating data from 40+ integrated systems without lag or stale results."
        },
        {
          title: "Low-Latency Retrieval at Scale",
          text: "Ensuring fast vector search and RAG-based responses across large enterprise knowledge bases."
        },
        {
          title: "Embedding Freshness & Data Drift",
          text: "Updating embeddings when documents are modified, deleted, or versioned across connected platforms."
        },
        {
          title: "Permission-Aware Search",
          text: "Enforcing identity-aware retrieval so users only see data aligned with their RBAC and SSO permissions."
        },
        {
          title: "Hybrid Deployment Architecture",
          text: "Supporting cloud-native, multi-cloud, and fully self-hosted Kubernetes deployments across diverse enterprise environments."
        },
        {
          title: "Domain Adaptation & Model Tuning",
          text: "Customizing LLM behavior to understand organization-specific terminology, acronyms, and workflows."
        },
        {
          title: "Deduplication & Conflict Resolution",
          text: "Reconciling duplicate or conflicting information across multiple enterprise tools."
        }
      ]
    },
    {
      kind: "cards",
      title: "Operational Challenges",
      items: [
        {
          title: "Connector Development & Maintenance",
          text: "Building and maintaining 40+ API connectors while adapting to evolving third-party APIs and deprecations."
        },
        {
          title: "Data Governance Enforcement",
          text: "Ensuring search results strictly adhere to enterprise role-based access policies and compliance standards."
        },
        {
          title: "Enterprise Procurement & Compliance Cycles",
          text: "Navigating long sales cycles, security reviews, and internal procurement processes."
        },
        {
          title: "Accuracy & Hallucination Management",
          text: "Setting realistic expectations around AI answer precision while minimizing misinformation risks."
        },
        {
          title: "Regulatory Compliance",
          text: "Supporting GDPR, SOC 2, HIPAA, and regional data residency requirements across deployments."
        },
        {
          title: "Legacy System Integration",
          text: "Connecting modern AI search pipelines with outdated internal document management systems."
        },
        {
          title: "User Adoption & Behavior Shift",
          text: "Encouraging employees to transition from manual search habits to AI-assisted workflows."
        },
        {
          title: "SLA & Uptime Guarantees",
          text: "Delivering reliable availability for business-critical knowledge retrieval systems."
        },
        {
          title: "Multi-Region & Multi-Language Support",
          text: "Supporting global enterprises with distributed teams and multilingual content."
        },
        {
          title: "Ongoing Integration Monitoring",
          text: "Proactively detecting connector failures, permission changes, or data sync interruptions."
        }
      ]
    },
    {
      kind: "intro",
      tone: "soft",
      eyebrow: "Impact",
      title: "Why It Mattered",
      paras: [
        "Inefficient enterprise search leads to lost productivity and repeated work. Implementing an AI-powered knowledge management layer enabled faster access to trusted information while preserving security, compliance, and organizational context."
      ]
    },
    {
      kind: "cards",
      eyebrow: "Approach",
      title: "Our Approach-",
      paras: [
        "We designed an intelligence-first enterprise AI search and knowledge management system."
      ],
      items: [
        {
          title: "Unified Enterprise AI Search Hub",
          text: "Centralized access across all enterprise tools"
        },
        {
          title: "Context-Aware Retrieval",
          text: "RAG-based intelligence for accurate knowledge discovery"
        },
        {
          title: "AI Knowledge Assistants",
          text: "Department-level assistants for task automation"
        },
        {
          title: "Comprehensive Connectors",
          text: "Documents, tickets, chats, and code repositories"
        },
        {
          title: "Control Dashboards",
          text: "Centralized management of assistants and data sources"
        },
        {
          title: "Secure Self-Hosting",
          text: "Full ownership of data within the AI search platform"
        },
        {
          title: "Granular Permissions",
          text: "Role-based access and audit-ready governance"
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
            "UI React / Next.js (Web)",
            "Electron"
          ]
        },
        {
          title: "AI / Search",
          points: [
            "LLM APIs (OpenAI / Anthropic / open-source)",
            "Vector Search (Pinecone / Weaviate / Qdrant)",
            "RAG pipeline",
            "Embedding models (OpenAI Ada / Cohere)"
          ]
        },
        {
          title: "Backend API",
          points: [
            "REST APIs / GraphQL"
          ]
        },
        {
          title: "Backend Language",
          points: [
            "Python / Node.js"
          ]
        },
        {
          title: "Database",
          points: [
            "PostgreSQL",
            "Elasticsearch",
            "Vector DB"
          ]
        },
        {
          title: "Cloud Infrastructure",
          points: [
            "AWS / Google Cloud / Azure (or self-hosted Kubernetes for enterprise on-prem)"
          ]
        },
        {
          title: "Authentication",
          points: [
            "OAuth 2.0",
            "SAML / SSO (Okta",
            "Azure AD",
            "Google Workspace)"
          ]
        },
        {
          title: "Integrations",
          points: [
            "Slack",
            "Confluence",
            "Jira",
            "GitHub",
            "Notion",
            "Salesforce",
            "Zendesk",
            "Google Drive",
            "SharePoint",
            "and 30+ others via API connectors"
          ]
        },
        {
          title: "Data Ingestion",
          points: [
            "Apache Kafka / Celery for async document processing pipelines"
          ]
        },
        {
          title: "Security & Compliance",
          points: [
            "Role-based access control (RBAC)",
            "end-to-end encryption",
            "audit logging"
          ]
        }
      ]
    },
    {
      kind: "table",
      eyebrow: "Results",
      title: "Before & After",
      paras: [
        "The unified enterprise AI search platform dramatically improved speed, accuracy, security, and operational efficiency."
      ],
      columns: [
        "Feature / Metric",
        "Before – Traditional Systems",
        "After – Enterprise AI Search Platform"
      ],
      rows: [
        [
          "Knowledge Search",
          "Manual and scattered",
          "Instant enterprise AI search"
        ],
        [
          "Information Accuracy",
          "Context-poor results",
          "Context-aware AI-powered retrieval"
        ],
        [
          "Duplicate Work",
          "Very common",
          "40% reduction"
        ],
        [
          "Productivity",
          "High time wastage",
          "75% time saved"
        ],
        [
          "Data Security",
          "External AI risk",
          "Secure self-hosted AI search solution"
        ],
        [
          "Automation",
          "Minimal",
          "Enterprise AI assistant workflows"
        ]
      ]
    },
    {
      kind: "quote",
      tone: "soft",
      eyebrow: "Testimonial",
      title: "An Enterprise AI Assistant Built for Real-World Governance",
      text: "MoogleLabs built a scalable enterprise search solution that unified our internal tools into a single AI-powered knowledge management layer. Their deep understanding of AI knowledge management, security, and enterprise workflows resulted in faster decision-making and measurable productivity gains. The team delivered not just technology, but a reliable enterprise AI assistant aligned with our governance requirements",
      role: "Chief Technology Officer, Enterprise Software Company"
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
