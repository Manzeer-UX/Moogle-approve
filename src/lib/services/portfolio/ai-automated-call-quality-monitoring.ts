// Ported verbatim from https://www.mooglelabs.com/case-study/ai-automated-call-quality-monitoring
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "case-study/ai-automated-call-quality-monitoring",
  meta: {
    title: "AI Automated Call Quality Monitoring System",
    description:
      "AI-powered call quality monitoring system with real-time scoring, sentiment analysis, compliance tracking, and automated coaching for contact centers.",
  },
  group: "Portfolio",
  crumb: "Automated Call Quality Check",
  hero: {
    title: "AI-Powered Automated",
    accent: "Call Quality Assessment",
    lede: "Real-time scoring, compliance checks and coaching for contact centers",
    button: "Explore AI Solutions",
  },
  glance: false,
  blocks: [
    {
      kind: "cards",
      eyebrow: "Overview",
      title: "About",
      paras: [
        "The client operates large-scale contact centers where thousands of conversations take place every day. Traditional QA teams could manually review only a small portion of calls, typically 2–5 percent. This created inconsistent scoring, delayed feedback, and frequent compliance misses.",
        "They needed an automated system capable of reviewing every call, understanding tone and sentiment, detecting violations, and giving agents real-time guidance. The solution required advanced speech recognition, LLM-based evaluation, acoustic analysis, and a QA-scoring engine aligned with their internal frameworks.",
      ],
      items: [
        {
          title: "Industry",
          points: ["Customer Support"],
        },
        {
          title: "Application Type",
          points: ["Intelligent call monitoring and coaching platform"],
        },
        {
          title: "Core Functionality",
          points: ["Automated call scoring, sentiment analysis, compliance tracking, coaching recommendations"],
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Results",
      paras: ["These improvements highlight how automated QA streamlines operations and lift overall call quality."],
      items: [
        {
          title: "Reduced Work",
          text: "98% reduction in manual QA workload",
        },
        {
          title: "Complete Coverage",
          text: "100 percent call coverage, up from 5 percent sampled manually",
        },
        {
          title: "Precision",
          text: "92% scoring accuracy compared to human QA",
        },
        {
          title: "Faster Feedback",
          text: "3x faster feedback cycles for agents",
        },
        {
          title: "Better Quality",
          text: "40% improvement in agent performance due to timely coaching",
        },
        {
          title: "Fewer Errors",
          text: "60% reduction in compliance violations thanks to real-time alerts",
        },
      ],
    },
    {
      kind: "quote",
      tone: "dark",
      text: "The automated call quality system transformed our QA operations and gave us visibility we never had before.",
      button: "Connect With Team Today",
    },
    {
      kind: "cards",
      title: "Challenges",
      label: "Technical Challenges",
      items: [
        {
          title: "Transcription",
          text: "Turning noisy audio into clean, accurate call transcripts.",
        },
        {
          title: "Sentiment",
          text: "Detecting stress, impatience, and emotional tone in conversations.",
        },
        {
          title: "Scoring",
          text: "Mapping QA rules into reliable machine-based scoring logic.",
        },
        {
          title: "Detection",
          text: "Identifying silence blocks, overlaps, interruptions, and dead air.",
        },
        {
          title: "Multilingual",
          text: "Supporting diverse accents and multiple regional languages.",
        },
        {
          title: "Dashboards",
          text: "Building real-time supervisor panels with deep call insights.",
        },
      ],
    },
    {
      kind: "cards",
      title: "Operational Challenges",
      items: [
        {
          title: "Alignment",
          text: "Matching AI scoring patterns with human QA expectations.",
        },
        {
          title: "Adoption",
          text: "Helping teams trust and rely on automated evaluations.",
        },
        {
          title: "Variability",
          text: "Managing accents, pacing differences, and speaking styles.",
        },
        {
          title: "Integration",
          text: "Connecting with CRMs, dialers and recording systems smoothly.",
        },
        {
          title: "Scalability",
          text: "Handling high call volumes across multiple campaigns and regions.",
        },
        {
          title: "Updates",
          text: "Keeping scoring models current with changing scripts and rules.",
        },
      ],
    },
    {
      kind: "intro",
      tone: "soft",
      title: "Why It Mattered",
      paras: [
        "Call quality directly influences customer satisfaction, retention, and brand perception. Automating QA ensures consistent scoring at scale while reducing costs and giving agents the coaching they need to improve quickly.",
      ],
    },
    {
      kind: "cards",
      eyebrow: "Approach",
      title: "Our Approach-",
      paras: [
        "We built an end-to-end AI-driven QA platform that evaluates every call for quality, compliance, and coaching insights in real time.",
      ],
      items: [
        {
          title: "Speech Analytics Pipeline",
          text: "Built a complete processing flow combining ASR, acoustic analysis, and LLM-based evaluation.",
        },
        {
          title: "Agent Scorecards",
          text: "Designed structured scorecards covering communication, compliance, empathy, and accuracy.",
        },
        {
          title: "Call Event Detection",
          text: "Implemented models to detect silence blocks, interruptions, dead air, and escalations.",
        },
        {
          title: "Supervisor Dashboards",
          text: "Created dashboards with trends, comparisons, QA summaries, and compliance alerts.",
        },
        {
          title: "Coaching Engine",
          text: "Developed an automated coaching system that generates insights after every call.",
        },
        {
          title: "Multilingual Support",
          text: "Added scalable microservices to handle multiple languages and regional variations.",
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Our Tools:",
      items: [
        {
          title: "Speech-to-Text",
          points: ["Whisper", "DeepSpeech", "Google STT"],
        },
        {
          title: "NLP & LLM",
          points: ["GPT-4", "LLaMA", "BERT models", "sentiment classifiers"],
        },
        {
          title: "Acoustic Analysis",
          points: ["Praat", "PyDub", "audio feature extraction tools"],
        },
        {
          title: "Backend",
          points: ["Python", "FastAPI", "Node.js"],
        },
        {
          title: "Frontend",
          points: ["React.js", "Next.js"],
        },
        {
          title: "Databases",
          points: ["PostgreSQL", "ElasticSearch", "Redis"],
        },
        {
          title: "DevOps",
          points: ["Docker", "AWS Lambda", "ECS", "CloudWatch"],
        },
        {
          title: "Integrations",
          points: ["CRM platforms", "dialers", "call recording APIs"],
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Results",
      title: "Before & After",
      paras: [
        "This comparison shows how AI-driven QA delivers consistent accuracy, faster feedback, and stronger agent performance across every campaign.",
      ],
      columns: ["Feature / Metric", "Before — Manual QA", "After — AI-Powered QA"],
      rows: [
        ["Call Coverage", "5% sampled", "100% analyzed"],
        ["QA Workload", "High, repetitive", "98% automated"],
        ["Feedback Speed", "3–7 days", "Instant recommendations"],
        ["Scoring Accuracy", "Inconsistent", "92% consistent scoring"],
        ["Compliance Detection", "Often missed", "60% fewer violations"],
        ["Agent Improvement", "Slow due to delayed coaching", "40% improvement via real-time coaching"],
      ],
    },
    {
      kind: "quote",
      tone: "soft",
      eyebrow: "Testimonial",
      title: "A Partner That Took Our QA to the Next Level",
      text: "The automated call quality system transformed our QA operations and gave us visibility we never had before.” Their technical expertise and understanding of contact-center workflows made the transition seamless. We now deliver faster feedback, maintain consistent scoring, and catch compliance issues before they escalate.",
      role: "Director of Quality and Training",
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
