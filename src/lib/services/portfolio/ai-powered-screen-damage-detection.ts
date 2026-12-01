// Ported verbatim from https://www.mooglelabs.com/case-study/ai-powered-screen-damage-detection
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "case-study/ai-powered-screen-damage-detection",
  meta: {
    title: "AI-Powered Screen Damage Detection System",
    description:
      "An AI-driven screen damage detection platform that automates crack and scratch assessment for mobile manufacturers, service centers, and insurers with high accuracy.",
  },
  group: "Portfolio",
  crumb: "AI-Powered Screen Damage Detection System",
  hero: {
    title: "AI-Powered Screen Damage",
    accent: "Detection System",
    lede: "Automated crack and damage assessment at scale",
    button: "Build Your AI Vision Solution",
  },
  glance: false,
  blocks: [
    {
      kind: "cards",
      eyebrow: "Overview",
      title: "About",
      paras: [
        "It is an AI-powered computer vision platform built to assess mobile phone screen damage with speed and precision. Designed for manufacturers, service centers, and insurance providers, the system automates inspection by analyzing device images for cracks, scratches, and glass imperfections.",
        "Traditional manual inspection methods were slow, inconsistent, and prone to subjective judgment. The mobile screen damage detection system replaces this with a scalable, cloud-deployed solution that leverages deep learning models to classify damage severity accurately.",
        "The system leverages computer vision and deep learning models (VGG + YOLO architectures) to detect cracks, scratches, and glass imperfections from device images.",
        "The platform integrates seamlessly with existing enterprise systems, enabling real-time or batch-based evaluations while maintaining strict data privacy and auditability.",
      ],
      items: [
        {
          title: "Industry",
          points: ["Mobile Insurance"],
        },
        {
          title: "Application Type",
          points: ["Cloud-Based AI Image Analysis Platform"],
        },
        {
          title: "Core Functionality",
          points: ["Screen crack detection, damage classification, fraud validation"],
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Results",
      paras: [
        "The deployment of phone screen damage detection using AI delivered immediate operational and financial impact.",
      ],
      items: [
        {
          title: "Speed",
          text: "82% reduction in inspection time per device compared to manual assessment.",
        },
        {
          title: "Accuracy",
          text: "97.8% precision in damage classification, including crack depth, surface scratch, and glass shatter.",
        },
        {
          title: "Fraud Control",
          text: "46 percent reduction in fraudulent insurance claims using automated image validation.",
        },
        {
          title: "Scale",
          text: "Enabled parallel processing for batch analysis for 10,000 plus images daily",
        },
        {
          title: "Efficiency",
          text: "Parallel inspection without human bottlenecks",
        },
      ],
    },
    {
      kind: "quote",
      tone: "dark",
      text: "The collaboration felt less like vendor engagement and more like a true product partnership.",
      button: "Contact Our Team",
    },
    {
      kind: "cards",
      title: "Challenges",
      label: "Technical Challenges",
      items: [
        {
          title: "Crack vs Reflection Detection",
          text: "Differentiating real cracks from glare, reflections, and lighting artifacts in images.",
        },
        {
          title: "Model Integration at Scale",
          text: "Combining VGG and YOLO architectures without impacting inference speed.",
        },
        {
          title: "Real-Time Cloud Performance",
          text: "Ensuring low-latency analysis during peak demand using GPU-based deployments.",
        },
        {
          title: "Data Privacy Assurance",
          text: "Preventing Personally Identifiable Information (PII) exposure while processing user-uploaded device images.",
        },
      ],
    },
    {
      kind: "cards",
      title: "Operational Challenges",
      items: [
        {
          title: "Limited Training Data",
          text: "Scarcity of labeled images across diverse screen damage scenarios.",
        },
        {
          title: "Enterprise System Integration",
          text: "Connecting the AI engine with ERP systems and insurance claim platforms.",
        },
        {
          title: "Camera and Lighting Variance",
          text: "Calibrating accuracy across different device cameras, angles, and lighting conditions.",
        },
      ],
    },
    {
      kind: "intro",
      tone: "soft",
      title: "Why It Mattered",
      paras: [
        "Manual screen inspections were slow, inconsistent, and costly. Automated screen damage detection system reduced human dependency and introduced transparency and accuracy into repair and insurance decision-making. It revolutionized how mobile insurers and repair vendors evaluate claims and repair needs with precision and transparency.",
      ],
    },
    {
      kind: "cards",
      eyebrow: "Approach",
      title: "Our Approach-",
      paras: [
        "We built a scalable AI vision system that detects, classifies, and validates mobile screen damage in real time.",
      ],
      items: [
        {
          title: "Dataset Engineering",
          text: "Curated a diverse image dataset across lighting conditions and damage types.",
        },
        {
          title: "Model Architecture",
          text: "Used VGG16 for feature extraction and YOLOv5 for real-time localization",
        },
        {
          title: "Cloud Inference Pipeline",
          text: "Deployed scalable inference using AWS EC2 and Lambda",
        },
        {
          title: "API Integration",
          text: "Integrated an API layer to serve manufacturers and insurance systems for instant evaluation results.",
        },
        {
          title: "Continuous Learning",
          text: "Implemented retraining loops to improve accuracy with new image uploads.",
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Our Tools:",
      items: [
        {
          title: "AI/ML",
          points: ["TensorFlow", "Keras", "PyTorch"],
        },
        {
          title: "Model Architecture",
          points: ["VGG16", "YOLOv5"],
        },
        {
          title: "Data Handling",
          points: ["OpenCV", "NumPy", "Pandas"],
        },
        {
          title: "Deployment",
          points: ["AWS Lambda", "EC2", "S3"],
        },
        {
          title: "Integration",
          points: ["RESTful APIs", "JSON-based data exchange"],
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Results",
      title: "Before & After",
      paras: [
        "The introduction of screen damage detection system contributed positively across accuracy, speed, and processing capacity.",
      ],
      columns: ["Feature / Metric", "Before (Manual Process)", "After (AI-Powered)"],
      rows: [
        ["Average Inspection Time", "5–6 minutes per device", "40–50 seconds per device"],
        ["Damage Detection Accuracy", "70–75% human variability", "97.8 percent consistent"],
        ["Fraudulent Claim Detection", "Less than 10 percent", "46 percent reduction"],
        ["Processing Capacity", "100 devices per day", "10,000 plus devices per day"],
        ["Traceability & Audit Logs", "Manual spreadsheets", "Automated cloud-based logs"],
      ],
    },
    {
      kind: "quote",
      tone: "soft",
      eyebrow: "Testimonial",
      title: "A Development Team That Turned a Complex Vision into a Reliable AI Product",
      text: "This team didn’t just build a mobile screen damage detection system, they helped shape it from the ground up. From early consultation to deployment, they showed strong expertise in computer vision, cloud architecture, and scalability. The collaboration felt less like vendor engagement and more like a true product partnership, delivering a solution that is accurate, reliable, and ready for real-world use.",
      role: "Product Lead, Mobile Insurance & Services Company",
    },
    {
      kind: "links",
      title: "Similar Case study",
      items: [
        {
          title: "Facial Recognition Attendance Tracking Solution",
          text: "Automated attendance marking using facial recognition technology that works with variable angles and network strengths to ensure accuracy.",
          tag: "AI/ML",
          meta: "OpenCV · FaceNet · Python · Flask · Raspberry Pi",
          slug: "case-study/ai-facial-recognition-attendance-system",
        },
        {
          title: "AI-Powered Skill Evaluation Platform for Schools & Offices",
          text: "AI-powered software fully automating interview and assessment processes from question delivery to answer evaluation for streamlined hiring.",
          tag: "AI/ML",
          meta: "Python · NLP · Speech-to-Text (Whisper) · React · FastAPI",
          slug: "case-study/ai-skill-evaluation-schools-offices",
        },
      ],
    },
  ],
  faq: [],
  insights: false,
};

export default page;
