// Ported verbatim from https://www.mooglelabs.com/case-study/ai-powered-drowsy-driving-detection-system
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "case-study/ai-powered-drowsy-driving-detection-system",
  meta: {
    title: "AI-Powered Drowsy Driving Detection & Driver Safety App",
    description:
      "AI-powered drowsy driving detection system enabling real-time driver drowsiness monitoring and AI-based driver safety alerts.",
  },
  group: "Portfolio",
  crumb: "SleepBleep: Drowsy Driving Detection System",
  hero: {
    title: "AI-Powered Drowsy Driving",
    accent: "Detection System",
    lede: "Preventing fatigue before it’s fatal",
    button: "Expand Your Business",
  },
  glance: false,
  blocks: [
    {
      kind: "cards",
      eyebrow: "Overview",
      title: "About",
      paras: [
        "This AI-powered drowsy driving detection system was built to address the growing risk of fatigue-related road accidents. Many drivers experience drowsiness without realizing it, especially during long routes, night driving, or extended work hours, making manual self-assessment unreliable.",
        "The mobile application uses computer vision and machine learning to monitor facial cues such as eyelid movement, head position, gaze deviation, and micro-expressions. Acting as an AI driver fatigue detection assistant, it delivers real-time alerts with sub-second latency, transforming any smartphone into a proactive AI-based driver safety solution.",
      ],
      items: [
        {
          title: "Industry",
          points: ["Automotive Safety"],
        },
        {
          title: "Application Type",
          points: ["Mobile Application (iOS & Android)"],
        },
        {
          title: "Core Functionality",
          points: ["Real-time driver drowsiness monitoring using AI-based fatigue detection"],
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Results",
      paras: ["AI-based driver safety solution delivering real-world accident prevention"],
      items: [
        {
          title: "Detection Accuracy",
          text: "85% accuracy in identifying early drowsiness indicators",
        },
        {
          title: "Risk Reduction",
          text: "60% decrease in fatigue-related risky driving behavior",
        },
        {
          title: "Driver Alertness",
          text: "40% improvement through smart reminders and alerts",
        },
        {
          title: "Response Latency",
          text: "Real-time detection with under 1-second alert delivery",
        },
        {
          title: "Safety Outcomes",
          text: "Reduced accident risk through proactive fatigue detection",
        },
      ],
    },
    {
      kind: "quote",
      tone: "dark",
      text: "The team focused equally on accuracy, usability, and safety, resulting in a solution that drivers can trust during long and demanding journeys.",
      button: "Talk to MoogleLabs",
    },
    {
      kind: "cards",
      title: "Challenges",
      label: "Technical Challenges",
      items: [
        {
          title: "Low-Light Facial Detection",
          text: "Accurately identifying facial features in varying lighting conditions",
        },
        {
          title: "Motion Stabilization",
          text: "Maintaining reliable detection while vehicles are in motion",
        },
        {
          title: "Real-Time Processing",
          text: "Delivering instant alerts without performance lag",
        },
        {
          title: "Fatigue Pattern Recognition",
          text: "Differentiating normal movements from fatigue-induced behavior",
        },
        {
          title: "Battery Optimization",
          text: "Ensuring battery-efficient real-time tracking on mobile devices",
        },
        {
          title: "Privacy Protection",
          text: "Processing facial data securely without storing sensitive information",
        },
      ],
    },
    {
      kind: "cards",
      title: "Operational Challenges",
      items: [
        {
          title: "Phone Positioning Accuracy",
          text: "Ensuring correct camera alignment for reliable detection",
        },
        {
          title: "Long-Duration Reliability",
          text: "Maintaining consistent performance during extended drives",
        },
        {
          title: "Global User Adaptability",
          text: "Supporting diverse facial features and driving behaviors",
        },
        {
          title: "Alert Effectiveness",
          text: "Avoiding distraction while ensuring timely warnings",
        },
        {
          title: "Sensitivity Customization",
          text: "Allowing drivers to adjust detection thresholds",
        },
        {
          title: "User Adoption",
          text: "Encouraging consistent usage without adding driving friction",
        },
      ],
    },
    {
      kind: "intro",
      tone: "soft",
      title: "Why It Mattered",
      paras: [
        "Drowsy driving causes thousands of preventable accidents each year. A real-time drowsiness detection system enables early intervention, turning smartphones into life-saving tools that help drivers stay alert and avoid fatigue-related incidents.",
      ],
    },
    {
      kind: "cards",
      eyebrow: "Approach",
      title: "Our Approach-",
      paras: ["We engineered a safety-first, real-time AI fatigue detection system."],
      items: [
        {
          title: "Computer Vision Engine",
          text: "Designed an engine that tracks facial and eye-movement continuously",
        },
        {
          title: "AI Fatigue Scoring",
          text: "Integrated ML models for predictive drowsiness assessment",
        },
        {
          title: "Instant Alert System",
          text: "Sub-second warnings for early intervention through customizable alert tones and break reminders",
        },
        {
          title: "Contextual Monitoring",
          text: "GPS-based insights for long-route fatigue risks",
        },
        {
          title: "Driver-Centric UX",
          text: "Quick setup with minimal distraction for safe driving",
        },
        {
          title: "Emergency Automation",
          text: "Optional auto-messaging to emergency contacts",
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Our Tools:",
      items: [
        {
          title: "Computer Vision",
          points: ["OpenCV", "MediaPipe", "Dlib"],
        },
        {
          title: "Machine Learning",
          points: ["CNN-Based Classifiers", "Fatigue Recognition Models"],
        },
        {
          title: "Mobile Development",
          points: ["Kotlin/Java (Android)", "Swift (iOS)"],
        },
        {
          title: "Backend (Optional)",
          points: ["FastAPI", "Node.js"],
        },
        {
          title: "Services",
          points: ["Native GPS APIs", "custom alert and notification engine"],
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Results",
      title: "Before & After",
      paras: [
        "The shift from no fatigue monitoring to a real-time AI-based driver safety solution significantly improved detection accuracy, responsiveness, and overall road safety outcomes.",
      ],
      columns: ["Feature / Metric", "Before – No Detection System", "After – AI Drowsiness Detection"],
      rows: [
        ["Fatigue Detection", "Manual and unreliable", "Automated AI-driven detection"],
        ["Responsiveness", "Slow reaction", "Instant real-time alerts"],
        ["Driver Safety", "High accident risk", "Significant risk reduction"],
        ["Monitoring", "No facial/eye tracking", "Continuous smart monitoring"],
        ["Emergency Support", "No automated response", "Auto-messaging to contacts"],
        ["User Experience", "No guidance", "Break reminders and alerts"],
      ],
    },
    {
      kind: "quote",
      tone: "soft",
      eyebrow: "Testimonial",
      title: "A Real-World AI Safety System Drivers Can Rely On",
      text: "MoogleLabs demonstrated deep expertise in computer vision and real-time AI systems. They built a highly responsive drowsy driving detection app that performs reliably in real-world conditions. The team focused equally on accuracy, usability, and safety, resulting in a solution that drivers can trust during long and demanding journeys.",
      role: "Product Manager, Mobility Safety Platform",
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
