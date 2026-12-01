// Ported from https://www.mooglelabs.com/case-study/android-devops-automation (copy verbatim).
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "case-study/android-devops-automation",
  meta: {
    title: "Android DevOps Automation for CI/CD Build & Deployment",
    description: "DevOps-driven Android CI/CD automation enabling faster builds, error-free APK generation, and reliable app deployment to Play Store and App Center."
  },
  group: "Portfolio",
  crumb: "Streamlining Android Update DevOps Services",
  hero: {
    title: "Android",
    accent: "DevOps Automation",
    lede: "Streamlining build and release workflows for mobile apps",
    button: "Talk to DevOps Experts"
  },
  glance: false,
  blocks: [
    {
      kind: "cards",
      eyebrow: "Overview",
      title: "About",
      paras: [
        "The client operates in the mobile application space and manages two Android applications. As the applications evolved, manual build and deployment workflows began to slow releases and increase the risk of errors.",
        "The project focused on automating Android application build and deployment through a DevOps-driven CI/CD pipeline. The solution automated code fetching, build execution, APK generation, and deployment, replacing manual steps with a reliable, repeatable process. This ensured faster releases, reduced operational effort, and consistent deployment outcomes across application updates."
      ],
      items: [
        {
          title: "Industry",
          points: [
            "Mobile Application Development"
          ]
        },
        {
          title: "Application Type",
          points: [
            "CI/CD Automation Pipeline for Android Applications"
          ]
        },
        {
          title: "Core Functionality",
          points: [
            "Automated Android build and deployment using CI/CD pipelines"
          ]
        }
      ]
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Results",
      paras: [
        "DevOps automation delivering measurable gains in Android build and release efficiency"
      ],
      items: [
        {
          title: "Build & Deployment Speed",
          text: "80–85% reduction in build and deployment time after implementing Jenkins-based CI/CD automation"
        },
        {
          title: "Manual Effort Reduction",
          text: "90% decrease in manual intervention by eliminating repetitive and error-prone build steps"
        },
        {
          title: "Error Rate Improvement",
          text: "60–70% reduction in build and deployment errors caused by manual APK generation"
        },
        {
          title: "Build Consistency",
          text: "100% consistency achieved across environments through automated code fetching and APK generation"
        }
      ]
    },
    {
      kind: "quote",
      tone: "dark",
      text: "Their solution helped us ship updates faster with greater confidence.",
      button: "Talk to DevOps Experts"
    },
    {
      kind: "cards",
      title: "Challenges",
      label: "Technical Challenges",
      items: [
        {
          title: "Manual Build Dependency",
          text: "Reliance on manual Android builds and APK generation"
        },
        {
          title: "Build Error Risk",
          text: "High likelihood of mistakes during manual deployment steps"
        },
        {
          title: "Version Consistency",
          text: "Difficulty testing and deploying updated app versions reliably"
        },
        {
          title: "Pipeline Absence",
          text: "No automated mechanism for code fetching, building, and deployment"
        }
      ]
    },
    {
      kind: "cards",
      title: "Operational Challenges",
      items: [
        {
          title: "Release Delays",
          text: "Manual processes slowing down deployment timelines"
        },
        {
          title: "Repeated Effort Overhead",
          text: "Increased time spent on recurring builds and releases"
        },
        {
          title: "Cost & Reliability Pressure",
          text: "Need for a faster, cost-effective, and dependable deployment solution"
        }
      ]
    },
    {
      kind: "intro",
      tone: "soft",
      eyebrow: "Impact",
      title: "Why It Mattered",
      paras: [
        "Manual Android build and deployment workflows introduce delays and risk. Automating the release pipeline enabled faster, more reliable, and cost-effective application delivery while reducing dependency on human intervention."
      ]
    },
    {
      kind: "cards",
      eyebrow: "Approach",
      title: "Our Approach-",
      paras: [
        "We implemented a DevOps-led CI/CD automation strategy for Android applications."
      ],
      items: [
        {
          title: "CI/CD Pipeline Design",
          text: "Built Jenkins pipelines to automate end-to-end workflows"
        },
        {
          title: "Automated Code Fetching",
          text: "Integrated GitHub and GitLab repositories"
        },
        {
          title: "APK Generation",
          text: "Automated build execution using Android SDK tools"
        },
        {
          title: "Deployment Automation",
          text: "Enabled seamless APK deployment to App Center and Google Play Store"
        },
        {
          title: "Process Standardization",
          text: "Eliminated manual build and release steps"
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
          title: "CI/CD",
          points: [
            "Jenkins"
          ]
        },
        {
          title: "Mobile Build Tools",
          points: [
            "Android Studio SDK"
          ]
        },
        {
          title: "Version Control",
          points: [
            "GitHub",
            "GitLab"
          ]
        },
        {
          title: "Build Environment",
          points: [
            "Java 7.3.3"
          ]
        },
        {
          title: "Deployment Platforms",
          points: [
            "Google Play Store",
            "App Center"
          ]
        }
      ]
    },
    {
      kind: "table",
      eyebrow: "Results",
      title: "Before & After",
      paras: [
        "The transition from manual processes to a fully automated CI/CD pipeline created measurable improvements across speed, accuracy, and deployment consistency."
      ],
      columns: [
        "Feature / Metric",
        "Before (Pre-Implementation",
        "After (Post-Implementation)"
      ],
      rows: [
        [
          "Build Process",
          "Manual build process",
          "Automated build via Jenkins"
        ],
        [
          "Code Fetching",
          "Manual code handling",
          "Automatic fetch from GitHub/GitLab"
        ],
        [
          "Deployment",
          "Manual APK deployment",
          "Automated deployment to App Center / Play Store"
        ],
        [
          "Error Handling",
          "Higher chances of human error",
          "Reduced errors due to automation"
        ],
        [
          "Release Speed",
          "Slower releases",
          "Faster and consistent releases"
        ]
      ]
    },
    {
      kind: "quote",
      tone: "soft",
      eyebrow: "Testimonial",
      title: "Bringing Speed, Stability, and Confidence to Our Android Releases",
      text: "MoogleLabs implemented a DevOps-driven Android CI/CD pipeline that simplified our release process. Automation eliminated manual errors and significantly improved our deployment consistency. Their solution helped us ship updates faster with greater confidence.",
      role: "Product Owner, Mobile Application Company"
    },
    {
      kind: "links",
      eyebrow: "More Work",
      title: "Similar Case study",
      items: [
        {
          title: "Created Production-Grade Scalable Deployments",
          text: "Automated scalable deployment solution delivering secure, resilient infrastructure with zero-downtime and accelerated software release workflows.",
          tag: "DevOps",
          meta: "AWS · Docker · Kubernetes · Terraform · Nginx",
          slug: "case-study/aws-devops-infrastructure-automation"
        },
        {
          title: "Enterprise DevOps for Sustainability Platforms",
          text: "Cloud-native DevOps implementation enables secure multi-tenant architecture, faster deployments, and scalable emissions monitoring.",
          tag: "DevOps",
          meta: "Azure · Terraform · Node.js · Docker · React · Azure DevOps"
        }
      ]
    }
  ],
  faq: [],
  insights: false
};

export default page;
