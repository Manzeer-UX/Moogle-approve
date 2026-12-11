/** Ported from https://www.mooglelabs.com/infrastructure-audit. Body copy was edited on 2026-12-11 (plain wording), so it no longer matches the live page word for word. */
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "infrastructure-audit",
  meta: {
    // Live title: "Infrastructure Audit Services - MoogleLabs" (the layout appends "| MoogleLabs").
    title: "Infrastructure Audit Services",
    description:
      "Don't let infrastructure issues slow down your business - let MoogleLabs infrastructure audit services uncover hidden problems and vulnerabilities.",
  },
  group: "Testing And Audit",
  crumb: "Infrastructure Audit",
  hero: {
    title: "Infrastructure",
    accent: "Audit Services",
    lede: "Make full use of your IT infrastructure. Achieve Growth by Implementing Insights-Driven Actions!",
    button: "Discover more today",
  },
  flow: {
    title: "Infrastructure audit · insights-driven",
    label: "Infrastructure audit: databases, pipelines, containers and cloud are benchmarked and examined element by element, so you get a report with a budget, a roadmap and clear recommendations",
    input: {
      tag: "INFRA",
      chips: ["Databases", "CI/CD", "Containers", "Cloud"],
      note: "current setup",
    },
    steps: {
      title: "Audit stages",
      note: "segmented approach",
      rows: [
        { tag: "Assess", text: "Objectives and scope set" },
        { tag: "Benchmark", text: "System performance measured" },
        { tag: "Examine", text: "Element-by-element audit" },
      ],
    },
    ends: [
      { tone: "ok", icon: "check", title: "Audit report", text: "Findings and guidance" },
      { tone: "sf", icon: "growth", title: "Budget & roadmap", text: "Insights-driven growth" },
    ],
  },
  blocks: [
    {
      kind: "cards",
      eyebrow: "Services",
      title: "Infrastructure Audit Services",
      paras: [
        "At MoogleLabs, we have the provisions and skill set required to run a thorough audit of your infrastructure and leave no stone unturned during the process. Our Infrastructure technical Audit services include:",
      ],
      items: [
        {
          title: "Complete Infrastructure Inspection",
          text: "We will run a complete inspection of the current infrastructure, element by element, to offer suggestions that truly transform your business.",
        },
        {
          title: "Operability Analysis",
          text: "If you want a more pinpointed approach to IT organization and optimization, we can run an analysis of the specific area or element to check viability and overall operations.",
        },
        {
          title: "Budgeting & Road Mapping",
          text: "We create an analysis report that defines the budget and includes business scaling roadmaps enabling better systems for market success.",
        },
        {
          title: "Post-Audit Optimization",
          text: "If you need our experts to optimize your infrastructure as per the infrastructure audit report after the analysis, we can offer a team of experts for the job.",
        },
      ],
    },
    {
      kind: "steps",
      tone: "soft",
      eyebrow: "Stages",
      title: "Our Infrastructure Audit Stages",
      paras: [
        "At MoogleLabs, we advocate for a segmented approach as it consistently delivers the best results. This is why we execute infrastructure audits through the following sequential stages.",
      ],
      items: [
        {
          title: "Preliminary Assessment",
          text: "Our process commences with a comprehensive conversation, during which we look into your unique requirements & priorities, establish clear auditing objectives, & identify specific areas & facets for scrutiny.",
        },
        {
          title: "Benchmarking and Integration",
          text: "The Infrastructure Audit Stages formally commence with benchmarking to evaluate the overall system performance, followed by the smooth integration of a customized audit framework.",
        },
        {
          title: "Software Examination",
          text: "Subsequently, we initiate a meticulous & comprehensive audit, drawing upon the previously compiled & structured general information.",
        },
        {
          title: "Findings & Guidance",
          text: "The Infrastructure Audit Stages culminate with the delivery of detailed reports & insightful recommendations aimed at simplifying your path to market success.",
        },
      ],
    },
    // A tabbed logo wall on the live page; the names are read from the logos.
    {
      kind: "cards",
      tone: "dark",
      eyebrow: "Tech Stack",
      title: "Our Tech Stack",
      paras: ["We pick tools and technologies that match the requirements of your project."],
      items: [
        { title: "Database", points: ["MySQL", "MongoDB", "PostgreSQL", "ScyllaDB"] },
        {
          title: "Continuous Integration & Continuous Deployment",
          points: ["CircleCI", "Flux", "GitLab", "TeamCity", "Jenkins", "Travis CI"],
        },
        { title: "Service", points: ["RabbitMQ", "Cassandra", "Istio", "Kiali"] },
        { title: "Containers and Orchestration", points: ["Docker", "Kubernetes", "Compose"] },
        {
          title: "Monitoring",
          points: ["Datadog", "TeamCity", "Sentry", "Amazon CloudWatch", "Prometheus", "Azure Monitor"],
        },
        { title: "Configuration Management", points: ["Ansible", "Chef", "Puppet"] },
        { title: "Cloud Provider", points: ["AWS", "Azure"] },
        { title: "Infrastructure Provisions", points: ["Terraform", "AWS CloudFormation"] },
      ],
    },
    { kind: "cases" },
    {
      kind: "steps",
      eyebrow: "Process",
      title: "Infrastructure Audit Stages – Our Process",
      items: [
        {
          title: "Prefatory Audit Infrastructure Inspection",
          text: "The initial phase involves in-depth discussions concerning business auditing goals and establishing project specifics.",
        },
        {
          title: "Benchmarking and Integration",
          text: "In the subsequent stage, the existing system is assessed, followed by the integration of a custom audit infrastructure framework.",
        },
        {
          title: "Thorough Infrastructure Audit",
          text: "A comprehensive Infrastructure Audit is conducted to collect essential information and create an action plan for enhancements.",
        },
        {
          title: "Final Audit Infrastructure Reports & Suggestions",
          text: "Concluding the process, we provide a detailed Infrastructure Audit Report outlining the current infrastructure, along with comprehensive recommendations, to support your path to success.",
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Benefits",
      title: "Infrastructure Audit Benefits",
      button: "Let's Talk",
      items: [
        {
          title: "Technological Improvement",
          text: "Connect with our experts to gain access to revolutionary Infrastructure Audit tools and technologies, fostering technological advancement.",
        },
        {
          title: "Managed Expenses",
          text: "Through a comprehensive Infrastructure Audit, ascertain software-related expenses and upgrade costs for the company, ensuring better cost management.",
        },
        {
          title: "Better Performance",
          text: "Our proven approach guarantees an in-depth Infrastructure Audit, paving the way for improved software performance and efficiency.",
        },
        {
          title: "Improved Personalization",
          text: "A meticulous analysis will pinpoint UX issues and weaknesses, accompanied by effective suggestions for enhanced usability, thanks to the benefits of an Infrastructure Audit.",
        },
      ],
    },
    {
      kind: "intro",
      eyebrow: "Why MoogleLabs",
      title: "Why Choose Us?",
      paras: [
        "At MoogleLabs, our team of DevOps experts specializes in delivering high-quality Infrastructure Audit Services. We ensure smooth collaboration and implement changes that align with your performance objectives. Our comprehensive audit report will be your roadmap to success.",
      ],
      button: "Connect with us today",
    },
    {
      kind: "banner",
      title: "Partner Up!",
      text: "Contact us for bespoke infrastructure audit services curated to meet your specific needs. We will help your business grow faster.",
      button: "Discuss with a Specialist",
    },
  ],
  faq: [
    {
      q: "What advantages does an Infrastructure Audit offer?",
      a: "Conducting an IT infrastructure audit yields a variety of business-enabling advantages by providing you with crucial insights into the performance and overall effectiveness of your operations. These insights are acquired through the execution of comprehensive and intricate audits.",
    },
    {
      q: "Which infrastructure types do you accommodate?",
      a: "At MoogleLabs, our experts collaborate with diverse infrastructures, ranging from fundamental business platforms to extensive ecosystems of significant brand value. We possess a strong command of personalized methodologies, allowing us to customize the audit process to match your unique infrastructure, regardless of its size or complexity.",
    },
    {
      q: "How much Infrastructure Audit Services cost?",
      a: "The cost of Infrastructure Audit Services can vary widely based on factors such as the complexity of your infrastructure, the scope of the audit, and the specific requirements of your organization. Our software experts at MoogleLabs will provide a customized quote for you to get an accurate pricing estimate suited to your needs.",
    },
    {
      q: "How does an infrastructure audit report help build a sustainable business?",
      a: "An infrastructure audit report aids in building a sustainable business by identifying inefficiencies, vulnerabilities, and areas for improvement within the IT infrastructure. By addressing these issues, a company can enhance operational efficiency, reduce risks, optimize costs, and ensure long-term viability in a rapidly changing technological landscape. Consult one of our specialists today to get a customized report.",
    },
  ],
};

export default page;
