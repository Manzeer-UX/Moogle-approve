/** Ported from https://www.mooglelabs.com/devsecops-services. Body copy was edited on 2026-12-11 (plain wording), so it no longer matches the live page word for word. */
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "devsecops-services",
  meta: {
    title: "DevSecOps Services | Devsecops Services Company",
    description:
      "Adopt our DevSecOps services, while always staying secure! Integrate ‘Security as Code’ and deliver innovative apps with our DevSecOps company services!",
  },
  group: "DevOps And Other Services",
  crumb: "DevSecOps Services",
  hero: {
    title: "Operational Security",
    accent: "Redefined!",
    lede: "DevSecOps as a Service emphasizes collective responsibility for app security, blending developers with IT operations. Accelerates secure software delivery with MoogleLabs prioritizing efficiency and safety.",
    button: "Let’s Thrive Together",
  },
  flow: {
    title: "DevSecOps · secure delivery",
    label: "DevSecOps: every commit, container and dependency is scanned with SAST, tested with DAST and monitored with alerts and logs, so software ships faster and secure by default",
    input: {
      tag: "CODE",
      chips: [
        "Commits",
        "Containers",
        "Dependencies"
      ],
      note: "every change"
    },
    steps: {
      title: "Secure pipeline",
      note: "SAST · DAST · SBOM",
      rows: [
        {
          tag: "Scan",
          text: "SAST and dependency checks"
        },
        {
          tag: "Test",
          text: "DAST on running apps"
        },
        {
          tag: "Monitor",
          text: "Alerts, logs and threats"
        }
      ]
    },
    ends: [
      {
        tone: "ok",
        icon: "shield",
        title: "Secure by default",
        text: "Fixed before release"
      },
      {
        tone: "sf",
        icon: "up",
        title: "Faster delivery",
        text: "Security without slowdowns"
      }
    ]
  },
  blocks: [
    {
      kind: "intro",
      title: "A DevSecOps Services Company You Need",
      paras: [
        "Accelerate Your Digital Journey With MoogleLabs",
        "Maximize the potential of the DevSecOps services across diverse cloud platforms to enhance agility and efficiency, along with comprehensive end-to-end security. Since the imperative of digital transformation is now fundamental for enterprises worldwide, shifting to Azure DevSecOps services entails the integration of DevOps methodologies and advanced cloud technologies.",
        "Our DevSecOps services encompass a suite of tools & security best practices that smoothly meld software development (Dev) with IT operations (Ops). It significantly enables organizations to expedite app deployment & deliver services with greater speed. Overall, DevSecOps as a service is swiftly becoming standard practice in app development, with a growing number of organizations embracing the approach. The evolution of IT, including the advent of cloud computing, has rendered a performance-oriented and consistently practical approach to DevSecOps adaptation.",
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Essential Tools For The DevSecOps Process",
      button: "Let’s Connect",
      items: [
        {
          title: "Alerting Tools",
          text: "Alerting tools serve as a crucial early warning system, notifying developers of potential security weaknesses. We help you in timely examination and resolution before a project advances too far through active as well as passive alerts.",
        },
        {
          title: "Log Management Tools",
          text: "Efficiently handle a large volume of logs generated in day-to-day operations using log management tools. These tools ensure the smooth functioning of your company and its environment by enabling the discovery and analysis of machine-generated data.",
        },
        {
          title: "Monitoring Tools",
          text: "Maximize the benefits of DevSecOps monitoring tools to promptly access essential information. These tools keep a vigilant eye on applications, deployments, infrastructure, and users while enabling you to smoothly scale software for evolving requirements.",
        },
        {
          title: "Threat Modeling Tools",
          text: "Use threat modeling tools with our DevSecOps as a service solutions that help you effectively manage security vulnerabilities throughout the software development life cycle, employed in progressive DevOps stages to pinpoint and mitigate potential threats.",
        },
      ],
    },
    // The live section is a single infographic image with no text; only its heading is kept.
    { kind: "intro", title: "DevSecOps Services To Reform Your Security Objectives", paras: [] },
    // "Learn What Technologies Empower Our DevSecOps Services" is a tabbed logo wall on the live
    // page; the logos carry no tool names (alt text is the file name), so the tab labels are chips.
    {
      kind: "chips",
      tone: "soft",
      title: "Learn What Technologies Empower Our DevSecOps Services",
      chips: [
        "CI/CD",
        "Infrastructure As Code",
        "Containerization",
        "Security Testing",
        "Version Control",
        "Logging & Monitoring",
      ],
    },
    { kind: "banner", title: "Take The Benefit of Industry Leading DevSecOps Tech Stack", button: "Call Us" },
    {
      kind: "cards",
      eyebrow: "Dive Through Our Expertise",
      title: "In DevSecOps Services",
      paras: [
        "We specialize in integrating your development and security teams, fostering a collaborative DevSecOps culture, and implementing top-tier DevSecOps services. Whether you're a dynamic enterprise or an ambitious startup, we'll adapt a DevSecOps model to meet your unique needs.",
      ],
      items: [
        {
          title: "Advisory Services For DevSecOps",
          text: "Collaborate with us as a DevSecOps services company to gain valuable insights into your DevSecOps strategy. Embed advanced security measures to detect vulnerabilities early and proactively take steps to resolve them.",
        },
        {
          title: "Assessment Services in DevSecOps",
          text: "Build dependable software products by proactively addressing security concerns throughout the development cycle. Mitigate the risk of data breaches, safeguard user privacy, and uphold the integrity of your applications.",
        },
        {
          title: "CI/CD Pipelines In DevSecOps",
          text: "From vulnerability scanning and code analysis to automated security testing and compliance checks, our DevSecOps CI/CD pipelines establish a proactive security framework that prevents and detects vulnerabilities before they can cause harm.",
        },
        {
          title: "CloudOps Security Management",
          text: "Use the DevSecOps SDLC to assess data security policies and application infrastructure in the cloud. Implement the right security practices for managing delivery, optimization, and workload performance, resulting in simplified cloud-based processes.",
        },
        {
          title: "Dynamic Application Security Testing (DAST)",
          text: "The DevSecOps maturity model includes DAST, which actively interacts with software functionalities to uncover any possible issues that could jeopardize the confidentiality, integrity, or availability of critical business processes and data.",
        },
        {
          title: "Security Automation In DevSecOps",
          text: "Instill uniformity and standardization in your security protocols across all environments and deployments through our Azure DevSecOps Services. This minimizes the risk of oversights and enhances the overall security stance of your software.",
        },
        {
          title: "Static Application Security Testing (SAST)",
          text: "Our DevSecOps services excel in SAST, which identifies critical security flaws like SQL injection and buffer overflow. This significantly reduces the potential for vulnerabilities and leads to cleaner, more maintainable code.",
        },
        {
          title: "SBOM Adoption and Generation",
          text: "Develop a comprehensive software bill of materials that traces the origins of each component, verifies their security status, and promptly addresses any known vulnerabilities or risks. This enables you to make informed decisions and construct reliable cybersecurity defenses.",
        },
      ],
    },
    { kind: "cases", tone: "soft" },
    {
      kind: "steps",
      title: "Cloud 4C DevSecOps Approach",
      items: [
        {
          title: "Code Analysis",
          text: "The code analysis stage accelerates the identification of weaknesses and vulnerabilities by analyzing code in smaller increments to ensure no security gaps are left.",
        },
        {
          title: "Change Management",
          text: "It enables users to propose changes that enhance efficiency and speed. Additionally, it plays a crucial role in helping security teams assess the impact of these changes.",
        },
        {
          title: "Threat Investigation",
          text: "Each code update brings potential emerging threats. Our azure DevSecOps services help you in identifying these threats early on and providing an immediate response.",
        },
        {
          title: "Vulnerability Assessment",
          text: "Our vulnerability assessment process entails a thorough evaluation and analysis of unidentified threats through the intelligent implementation of DevSecOps in Azure.",
        },
        {
          title: "Compliance Monitoring",
          text: "We ensure compliance with regulations like the General Data Protection Regulation (GDPR) and Payment Card Industry Digital Security Standard (PCI DSS), etc.",
        },
        {
          title: "Training",
          text: "Enterprises must bridge the gap between security teams and IT software developers. We achieve the same through comprehensive security-related training and a set of guidelines.",
        },
      ],
    },
    { kind: "banner", title: "Progress towards a secure digital future!", button: "Get a free consultation" },
    // An accordion on the live page.
    {
      kind: "cards",
      tone: "dark",
      title: "Why Choose Our MoogleLabs For DevSecOps Services?",
      items: [
        {
          title: "End-to-end Compliance",
          text: "Adhering to compliance standards, our DevSecOps services help you with full regulatory compliance at every stage, including industry and region-specific ISO Certifications.",
        },
        {
          title: "Enhanced Collaboration",
          text: "Foster increased collaboration among the development, security, and operations teams for added productivity and simplified development, security, and operations.",
        },
        {
          title: "Innovation in Experience",
          text: "We bring you the most secure and managed DevSecOps services, backed by top-tier disaster recovery and advanced threat management strategies to help you transform your business.",
        },
        {
          title: "Quality, Agility, & Consistency",
          text: "Provide a complete user experience with an accelerated time-to-market while maintaining the highest quality consistently through reporting of bugs and security incidents.",
        },
        {
          title: "Zero Security Threats",
          text: "Continuous security reinforcement and vulnerability assessment, bolstered by 40+ security tools and advanced technologies, to eradicate security threats and vulnerabilities.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How does DevSecOps differ from traditional security practices?",
      a: "Traditional security practices often involve manual, post-development security checks. DevSecOps, on the other hand, integrates security from the outset and automates security measures throughout development.",
    },
    {
      q: "What services do you offer in DevSecOps?",
      a: "Our DevSecOps services encompass a range of offerings including advisory services, security automation, vulnerability assessments, compliance monitoring, and more. Each service is designed to strengthen your security posture.",
    },
    {
      q: "How do you ensure compliance with industry standards and regulations?",
      a: "We have expertise in ensuring compliance with various industry standards such as GDPR, PCI DSS, and ISO Certifications. Our services are designed to meet specific regulatory requirements.",
    },
    {
      q: "What tools and technologies do you use for DevSecOps?",
      a: "We utilize a comprehensive suite of over 40 security tools and advanced technologies to provide continuous security enablement and vulnerability assessment.",
    },
    {
      q: "How can DevSecOps help in addressing emerging threats?",
      a: "DevSecOps involves continuous monitoring and assessment, allowing for the early identification and response to potential emerging threats before they can impact your software.",
    },
    {
      q: "What is included in your Static Application Security Testing (SAST) service?",
      a: "Our SAST service involves in-depth analysis to identify critical security flaws in your code, such as SQL injection and buffer overflow, leading to more secure and maintainable code.",
    },
    {
      q: "Can you provide case studies or examples of successful DevSecOps implementations?",
      a: "Yes, we have case studies and examples showcasing successful DevSecOps implementations for various clients. Please feel free to request specific examples for your industry or use case by writing us at info@mooglelabs.com",
    },
  ],
};

export default page;
