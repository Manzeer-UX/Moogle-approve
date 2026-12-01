// Ported verbatim from https://www.mooglelabs.com/case-study/ai-powered-personal-yoga-instructor-app
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "case-study/ai-powered-personal-yoga-instructor-app",
  meta: {
    title: "AI Yoga Instructor App | AI-Powered Yoga Trainer",
    description:
      "MoogleLabs’ personalized yoga app with AI-powered yoga trainer and pose detection delivers real-time posture checks, customized routines, and a smart yoga coach experience.",
  },
  group: "Portfolio",
  crumb: "AI-Guided Yoga Sessions",
  hero: {
    title: "AI-Powered",
    accent: "Yoga Instructor App",
    lede: "Smart guidance for safer, deeper practice anywhere",
    button: "Start Your Project",
  },
  glance: false,
  blocks: [
    {
      kind: "cards",
      eyebrow: "Overview",
      title: "About",
      paras: [
        "This wellness platform wanted to move beyond static video classes and offer an experience that feels closer to practicing with a studio instructor. Users needed guidance tailored to their flexibility, mobility and health goals, along with corrections that adapt to their movements in real time. The solution was an AI-guided yoga system that reads the body through computer vision, adjusts difficulty based on performance and tracks progress over time. The result is a personalized yoga app that feels supportive, intuitive and responsive to every user’s practice.",
      ],
      items: [
        {
          title: "Industry",
          points: ["Health & Wellness"],
        },
        {
          title: "Application Type",
          points: ["Cross-platform mobile and web app"],
        },
        {
          title: "Core Functionality",
          points: ["Personalized sessions powered by yoga posture detection AI and real-time posture correction"],
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Results",
      paras: [
        "The AI-guided yoga sessions helped users build safer, more consistent routines with measurable improvement.",
      ],
      items: [
        {
          title: "Better Precision",
          text: "92% accuracy in yoga posture detection AI",
        },
        {
          title: "Higher Participation",
          text: "3 times higher engagement than traditional video sessions",
        },
        {
          title: "Stronger Consistency",
          text: "70% improvement in daily practice adherence",
        },
        {
          title: "Fewer Errors",
          text: "55 percent reduction in posture-related mistakes",
        },
        {
          title: "Improved Mobility",
          text: "40% improvement in flexibility and mobility scores",
        },
      ],
    },
    {
      kind: "quote",
      tone: "dark",
      text: "This AI-powered yoga instructor app development transformed our user experience and helped us deliver truly personalized practice",
      button: "Start Your Project",
    },
    {
      kind: "cards",
      title: "Challenges",
      label: "Technical Challenges",
      items: [
        {
          title: "Real-Time Human Pose Estimation",
          text: "Developing a computer vision system capable of accurately tracking body joints and movements in real time during yoga sessions.",
        },
        {
          title: "Complex Yoga Pose Detection",
          text: "Recognizing advanced yoga postures with high precision while distinguishing subtle variations in limb positioning and balance.",
        },
        {
          title: "Body-Type & Flexibility Variability",
          text: "Ensuring the pose detection models perform consistently across diverse body types, mobility ranges, and experience levels.",
        },
        {
          title: "Mobile Performance Optimization",
          text: "Running pose detection and inference efficiently on mobile devices without excessive battery consumption or latency.",
        },
        {
          title: "Angle & Joint Alignment Accuracy",
          text: "Calculating joint angles and posture alignment precisely to deliver reliable corrective feedback.",
        },
        {
          title: "Low-Light & Background Noise Handling",
          text: "Maintaining pose detection accuracy in environments with cluttered backgrounds or poor lighting conditions.",
        },
        {
          title: "Real-Time Feedback Latency",
          text: "Minimizing delays between posture detection and corrective feedback to maintain natural practice flow.",
        },
        {
          title: "Multi-Person Detection Filtering",
          text: "Ensuring the system focuses on the active user while ignoring other people in the camera frame.",
        },
        {
          title: "Camera Angle Generalization",
          text: "Training models to detect poses accurately across different camera placements, heights, and user orientations.",
        },
        {
          title: "On-Device vs Cloud Inference Optimization",
          text: "Balancing real-time performance with computational efficiency by deciding when to process pose inference locally versus on the cloud.",
        },
      ],
    },
    {
      kind: "cards",
      title: "Operational Challenges",
      items: [
        {
          title: "High-Quality Dataset Collection",
          text: "Building and curating large, labeled datasets of yoga poses captured across diverse body types and environments.",
        },
        {
          title: "Continuous Model Training",
          text: "Updating AI models as new yoga poses and movement variations are introduced to the platform.",
        },
        {
          title: "User Privacy Protection",
          text: "Ensuring that camera-based pose detection processes user data securely and respects privacy expectations.",
        },
        {
          title: "Cross-Device Compatibility",
          text: "Supporting consistent functionality across different Android and iOS devices with varying camera capabilities.",
        },
        {
          title: "Subscription Model Design",
          text: "Structuring premium features, subscriptions, and monetization strategies for the digital wellness platform.",
        },
        {
          title: "Reducing Misclassification Friction",
          text: "Minimizing incorrect posture detection that could frustrate users and reduce trust in the AI trainer.",
        },
        {
          title: "Instructor Content Integration",
          text: "Incorporating expert-designed yoga sessions and instructor guidance alongside AI-based corrections.",
        },
        {
          title: "Scalable Infrastructure",
          text: "Ensuring backend infrastructure can handle increasing user traffic and real-time processing workloads.",
        },
        {
          title: "App Store Compliance",
          text: "Meeting Apple and Google app store privacy and camera usage guidelines.",
        },
        {
          title: "User Engagement & Retention",
          text: "Encouraging long-term usage through personalized sessions, progress tracking, and adaptive routines.",
        },
      ],
    },
    {
      kind: "intro",
      tone: "soft",
      title: "Why It Mattered",
      paras: [
        "Yoga practitioners need personalized guidance that matches their body’s capabilities. AI-powered posture detection and adaptive programs help users practice safely, progress faster, and sustain long-term wellbeing.",
      ],
    },
    {
      kind: "cards",
      eyebrow: "Approach",
      title: "Our Approach-",
      paras: [
        "The project began with building a computer-vision spine capable of reading the body accurately and responding in real time.",
      ],
      items: [
        {
          title: "Real-Time Body Intelligence",
          text: "Built a yoga pose estimation app using pose-estimation models trained on diverse datasets.",
        },
        {
          title: "Pose Dataset Engineering",
          text: "Curated and labeled a diverse dataset of yoga poses across body types, experience levels, and camera angles to improve model generalization and accuracy.",
        },
        {
          title: "On-Device AI Inference",
          text: "Optimized model inference for mobile environments so posture detection and feedback could occur locally with minimal latency and improved privacy.",
        },
        {
          title: "Instant Posture Feedback",
          text: "Added instant voice and visual cues for posture correction and alignment fixes.",
        },
        {
          title: "Adaptive Session Design",
          text: "Designed adaptive session generators that respond to skill level and performance.",
        },
        {
          title: "Progress Visibility",
          text: "Integrated progress dashboards for flexibility, breath control and balance.",
        },
        {
          title: "Cross-Platform Access",
          text: "Enabled seamless access across web and mobile for a studio-like experience anywhere.",
        },
        {
          title: "Diverse Model Training",
          text: "Trained pose models on thousands of varied yoga images.",
        },
        {
          title: "Privacy-First Camera Processing",
          text: "Designed the system to process pose data securely while minimizing storage of raw camera footage, protecting user privacy.",
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Our Tools:",
      items: [
        {
          title: "Frontend (Mobile)",
          points: ["Flutter", "React Native", "Native iOS (Swift)", "Native Android (Kotlin)"],
        },
        {
          title: "Backend",
          points: ["Python (FastAPI", "Django)"],
        },
        {
          title: "AI / ML Framework",
          points: ["TensorFlow", "PyTorch"],
        },
        {
          title: "Pose Estimation",
          points: ["MediaPipe", "OpenPose"],
        },
        {
          title: "Computer Vision",
          points: ["OpenCV"],
        },
        {
          title: "Angle & Motion Analysis",
          points: ["NumPy", "Custom Python Modules"],
        },
        {
          title: "Database",
          points: ["PostgreSQL", "Firebase"],
        },
        {
          title: "Cloud Infrastructure",
          points: ["AWS", "Google Cloud"],
        },
        {
          title: "Authentication",
          points: ["OAuth 2.0", "JWT"],
        },
        {
          title: "Notifications",
          points: ["Firebase Cloud Messaging"],
        },
        {
          title: "Payments",
          points: ["Apple In-App Purchases", "Google Play Billing"],
        },
        {
          title: "DevOps",
          points: ["Docker", "CI/CD (GitHub Actions)"],
        },
        {
          title: "Monitoring & Observability",
          points: ["CloudWatch", "Prometheus"],
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Results",
      title: "Before & After",
      paras: [
        "Replacing one-size-fits-all video sessions with AI-powered posture detection transformed how users practice, progress, and stay consistent.",
      ],
      columns: ["Feature / Metric", "Before – Traditional Video Sessions", "After – AI-Guided Yoga"],
      rows: [
        ["Posture Accuracy", "Low / No corrections", "92% accuracy with real-time corrections"],
        ["User Engagement", "Moderate", "3× higher with interactive sessions"],
        ["Daily Session Adherence", "20–30%", "70% + consistent practice"],
        ["Safety", "No injury detection", "Preventive alerts for risky poses"],
        ["Personalization", "One-size-fits-all", "Adaptive routines for each user"],
      ],
    },
    {
      kind: "quote",
      tone: "soft",
      eyebrow: "Testimonial",
      title: "A Partner That Helped Us Reimagine Our Entire Yoga Experience",
      text: "Working with this team reshaped what we believed was possible for our platform. They created an AI yoga app that understands how our users move, corrects postures in real time and delivers guidance that feels personal instead of pre-recorded. This AI-powered yoga instructor app transformed our user experience and helped us deliver truly personalized practice, something our community had been asking for but we could never achieve with traditional video sessions. Engagement climbed, sessions became safer and users finally felt supported at every level. It’s rare to find a partner who elevates both technology and user experience so effortlessly.",
      role: "Founder, Digital Wellness Platform",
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
