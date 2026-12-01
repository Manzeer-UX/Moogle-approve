// Ported from https://www.mooglelabs.com/case-study/aws-devops-infrastructure-automation (copy verbatim).
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "case-study/aws-devops-infrastructure-automation",
  meta: {
    title: "AWS DevOps Services & Infrastructure Automation",
    description: "AWS DevOps services enabling cloud automation, Infrastructure as Code, CI/CD pipeline automation, and scalable multi-environment deployments."
  },
  group: "Portfolio",
  crumb: "Created Production-Grade Scalable Deployments",
  hero: {
    title: "AWS DevOps &",
    accent: "Infrastructure Automation",
    lede: "Production-grade cloud deployments built to scale",
    button: "Talk to DevOps Experts"
  },
  glance: false,
  blocks: [
    {
      kind: "cards",
      eyebrow: "Overview",
      title: "About",
      paras: [
        "The client required a production-grade, scalable deployment foundation built using DevOps services and cloud automation best practices. The objective was to design secure, resilient AWS infrastructure capable of supporting multiple environments while enabling fast, repeatable deployments.",
        "The solution leveraged AWS DevOps services, Terraform AWS services, Docker-based containerization, and CI/CD pipeline automation. By implementing Infrastructure as Code, the platform enabled standardized provisioning of AWS resources across Dev, Stage, and Production environments, ensuring reliability, scalability, and operational consistency."
      ],
      items: [
        {
          title: "Industry",
          points: [
            "Cloud & DevOps"
          ]
        },
        {
          title: "Application Type",
          points: [
            "Cloud Infrastructure Automation"
          ]
        },
        {
          title: "Core Functionality",
          points: [
            "AWS infrastructure automation using Infrastructure as Code"
          ]
        }
      ]
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Results",
      paras: [
        "AWS DevOps services delivering speed, scalability, and operational control"
      ],
      items: [
        {
          title: "Infrastructure Provisioning Speed",
          text: "Time to build application infrastructure reduced by approximately 99% through AWS infrastructure automation"
        },
        {
          title: "Environment Scalability",
          text: "Enabled secure, resilient deployments across Dev, Stage, and Production"
        },
        {
          title: "Operational Consistency",
          text: "Standardized infrastructure using Terraform-based Infrastructure as Code"
        },
        {
          title: "Deployment Reliability",
          text: "Automated CI/CD pipelines eliminated manual provisioning risks"
        },
        {
          title: "Cloud Readiness",
          text: "Production-grade architecture designed for long-term scale"
        }
      ]
    },
    {
      kind: "quote",
      tone: "dark",
      text: "Their expertise in AWS DevOps services and Infrastructure as Code helped us move away from manual processes and adopt a scalable, repeatable deployment model.”",
      button: "Talk to Experts"
    },
    {
      kind: "cards",
      title: "Challenges",
      label: "Technical Challenges",
      items: [
        {
          title: "Production-Grade Infrastructure Design",
          text: "Building scalable AWS infrastructure using DevOps automation"
        },
        {
          title: "Multi-Environment Support",
          text: "Managing consistent deployments across Dev, Stage, and Production"
        },
        {
          title: "Infrastructure as Code Adoption",
          text: "Creating reusable Terraform templates for ECS, ECR, VPC, and CI/CD services"
        },
        {
          title: "Deployment Automation",
          text: "Orchestrating CI/CD pipeline automation across AWS services"
        }
      ]
    },
    {
      kind: "cards",
      title: "Operational Challenges",
      items: [
        {
          title: "Manual Provisioning Risk",
          text: "High complexity and error-prone infrastructure setup without automation"
        },
        {
          title: "Operational Governance",
          text: "Need for structured workflows and professional AWS infrastructure management"
        },
        {
          title: "Environment Drift Control",
          text: "Preventing configuration inconsistencies between Dev, Stage, and Production over time"
        },
        {
          title: "Access & Responsibility Management",
          text: "Defining clear ownership, permissions, and access controls across teams managing AWS infrastructure"
        }
      ]
    },
    {
      kind: "intro",
      tone: "soft",
      eyebrow: "Impact",
      title: "Why It Mattered",
      paras: [
        "Manual infrastructure provisioning was slow, error-prone, and difficult to scale across environments. Implementing AWS infrastructure automation with Infrastructure as Code enabled faster, repeatable deployments while significantly reducing operational overhead and risk."
      ]
    },
    {
      kind: "cards",
      eyebrow: "Approach",
      title: "Our Approach-",
      paras: [
        "We implemented a DevOps-driven cloud automation strategy using AWS services and Terraform."
      ],
      items: [
        {
          title: "GitLab CI/CD Automation",
          text: "Automated build and deployment workflows"
        },
        {
          title: "Terraform Infrastructure as Code",
          text: "Standardized AWS resource provisioning"
        },
        {
          title: "Multi-Environment Architecture",
          text: "Isolated Dev, Stage, and Production environments"
        },
        {
          title: "AWS Service Integration",
          text: "ECS, ECR, ALB, VPC, S3, CodeBuild, and CodePipeline"
        },
        {
          title: "Containerized Deployments",
          text: "Docker-based workloads for consistency and scalability"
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
          title: "CI/CD & Repositories",
          points: [
            "GitLab"
          ]
        },
        {
          title: "Cloud Platform",
          points: [
            "AWS (ECS",
            "ECR",
            "ALB",
            "VPC",
            "S3",
            "CodeBuild",
            "CodePipeline)"
          ]
        },
        {
          title: "Infrastructure as Code",
          points: [
            "Terraform"
          ]
        },
        {
          title: "Containerization",
          points: [
            "Docker"
          ]
        }
      ]
    },
    {
      kind: "table",
      eyebrow: "Results",
      title: "Before & After",
      paras: [
        "The transition from manual provisioning to automated AWS infrastructure transformed deployment speed, scalability, and operational consistency across all environments."
      ],
      columns: [
        "Feature / Metric",
        "Before – Pre-Implementation",
        "After – Post-Implementation"
      ],
      rows: [
        [
          "Infrastructure Provisioning",
          "Manual or ad-hoc",
          "Automated via Terraform"
        ],
        [
          "Time to Build Infrastructure",
          "Significantly high",
          "Reduced by ~99%"
        ],
        [
          "Scalability",
          "Limited",
          "Production-grade scalable architecture"
        ],
        [
          "Environment Setup",
          "Complex and inconsistent",
          "Standardized Dev/Stage/Prod"
        ],
        [
          "Deployment Automation",
          "Partial or manual",
          "CI/CD pipeline automation"
        ]
      ]
    },
    {
      kind: "quote",
      tone: "soft",
      eyebrow: "Testimonial",
      title: "They Delivered a DevOps Structure That Changed How We Deploy",
      text: "MoogleLabs designed and implemented a robust cloud automation framework that transformed how we provision and manage AWS infrastructure. Their expertise in AWS DevOps services and Infrastructure as Code helped us move away from manual processes and adopt a scalable, repeatable deployment model. The solution significantly reduced setup time and operational risk across all environments.",
      role: "Engineering Lead, Cloud-Based Platform"
    },
    {
      kind: "links",
      eyebrow: "More Work",
      title: "Similar Case study",
      items: [
        {
          title: "Streamlining Android Update DevOps Services",
          text: "Automated Android app build and deployment pipeline using Jenkins, integrating GitHub/GitLab for error-free, faster releases.",
          tag: "DevOps",
          meta: "Jenkins · Gradle · GitHub · Docker · Firebase",
          slug: "case-study/android-devops-automation"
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
