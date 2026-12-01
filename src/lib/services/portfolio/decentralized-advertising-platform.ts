// Ported verbatim from https://www.mooglelabs.com/case-study/decentralized-advertising-platform
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "case-study/decentralized-advertising-platform",
  meta: {
    title: "Decentralized Advertising Platform | Web3 Ad Rewards",
    description:
      "Build a decentralized advertising platform with blockchain-based ad rewards, fraud prevention, and transparent engagement tracking for higher ROI.",
  },
  group: "Portfolio",
  crumb: "Blockchain Browser: Earn Crypto Effortlessly",
  hero: {
    title: "Decentralized Advertising Platform with",
    accent: "Proof-of-Attention",
    lede: "Earn crypto automatically through real user ad engagement",
    button: "Explore Web3 Solutions",
  },
  glance: false,
  blocks: [
    {
      kind: "cards",
      eyebrow: "Overview",
      title: "About",
      paras: [
        "The client operates is a decentralized advertising platform powered by the ASIMI token on the Waves blockchain. The objective was to create scalable, verifiable, tokenized attention economy where users earn cryptocurrency for ad engagement, learning, surveys, and affiliate participation.",
        "The platform combines hybrid on-chain and off-chain architecture, zero-knowledge proof validation, batched settlement mechanisms, NFT-based ad registry, and a multi-layer fraud prevention system. It enables permissionless participation while maintaining compliance, scalability, and economic stability across 197 countries.",
      ],
      items: [
        {
          title: "Industry",
          points: ["AdTech"],
        },
        {
          title: "Application Type",
          points: ["Blockchain-Based Web Platform"],
        },
        {
          title: "Core Functionality",
          points: ["Proof-of-Attention minting, on-chain commissions, and decentralized ad rewards"],
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Results",
      paras: [
        "Here is the measurable impact of introducing a blockchain-based earning platform that offers ad rewards and decentralized engagement tracking.",
      ],
      items: [
        {
          title: "Platform Scale",
          text: "500,100+ registered members across 197 countries",
        },
        {
          title: "Engagement Volume",
          text: "957.2M+ ad views delivered",
        },
        {
          title: "Token Distribution",
          text: "22.1M+ ASIMI tokens earned by users",
        },
        {
          title: "User Growth Acceleration",
          text: "Daily active users scaled from hundreds to 25,000+ within three months of rollout",
        },
        {
          title: "Fraud Mitigation",
          text: "95–98% reduction in on-chain transaction load via hybrid settlement architecture",
        },
        {
          title: "Verified Transparency",
          text: "100% on-chain auditability of reward distribution and commission flows",
        },
      ],
    },
    {
      kind: "quote",
      tone: "dark",
      text: "MoogleLabs turned our Web3 advertising vision into a production-ready, revenue-generating platform.",
      button: "Contact Our Team",
    },
    {
      kind: "cards",
      title: "Challenges",
      label: "Technical Challenges",
      items: [
        {
          title: "Non-Turing Smart Contract Constraints",
          text: "Designing complex incentive logic within Waves’ RIDE functional scripting environment",
        },
        {
          title: "Blockchain Throughput Limits",
          text: "Managing high-volume micro-transactions beyond 100 TPS capacity",
        },
        {
          title: "Proof-of-Attention Integrity",
          text: "Preventing bot traffic, quiz manipulation, and reward farming",
        },
        {
          title: "On-Chain Commission Graph",
          text: "Supporting lifetime multi-level affiliate rewards without recursive contract logic",
        },
        {
          title: "Token Economics Stability",
          text: "Balancing minting rates with advertising revenue to prevent inflation",
        },
        {
          title: "Privacy & Compliance",
          text: "Ensuring GDPR/CCPA compatibility while anchoring verifiable engagement data on-chain",
        },
      ],
    },
    {
      kind: "cards",
      title: "Operational Challenges",
      items: [
        {
          title: "Global User Onboarding",
          text: "Managing wallet abstraction for 500K+ users across 197 countries",
        },
        {
          title: "Creator & Advertiser Adoption",
          text: "Abstracting blockchain complexity for non-crypto-native participants",
        },
        {
          title: "KYC & Jurisdictional Compliance",
          text: "Routing users through region-aware regulatory flows",
        },
        {
          title: "Fraud & Sybil Resistance",
          text: "Detecting fake referrals, multi-account abuse, and commission manipulation",
        },
        {
          title: "Marketplace Governance",
          text: "Moderating content quality without centralized censorship",
        },
        {
          title: "Revenue Predictability",
          text: "Managing ASIMI token volatility while ensuring stable creator incentives",
        },
      ],
    },
    {
      kind: "intro",
      tone: "soft",
      title: "Why It Mattered",
      paras: [
        "Traditional advertising platforms centralize value and lack transparency. This solution introduced a verifiable, blockchain-powered attention economy where engagement, commissions, and rewards are cryptographically enforced, scalable, and auditable, without sacrificing decentralization principles.",
      ],
    },
    {
      kind: "cards",
      eyebrow: "Approach",
      title: "Our Approach-",
      paras: [
        "We engineered a hybrid on-chain/off-chain decentralized architecture optimized for scale, verification, and economic governance.",
      ],
      items: [
        {
          title: "Oracle-Bridge Architecture",
          text: "Batched off-chain engagement metrics anchored on-chain with Merkle proof validation",
        },
        {
          title: "Lazy Settlement Model",
          text: "Voucher-based commission and reward batching, reducing on-chain load by up to 98%",
        },
        {
          title: "Layered Proof-of-Attention (LPoA)",
          text: "Behavioral biometrics, session integrity checks, ZK proofs, and rate limiting",
        },
        {
          title: "Upgradeable Proxy Contracts",
          text: "DAO-governed minting and commission parameters",
        },
        {
          title: "NFT-Based Ad Registry",
          text: "Campaigns minted as NFTs with atomic revenue split enforcement",
        },
        {
          title: "Progressive Wallet Abstraction",
          text: "MPC custodial onboarding with migration to self-custody",
        },
        {
          title: "Reputation-Weighted Affiliate Graph",
          text: "ML-driven sybil resistance and on-chain reputation scoring",
        },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      title: "Our Tools:",
      items: [
        {
          title: "Blockchain Layer",
          points: ["Waves Protocol", "RIDE Smart Contracts", "Waves NFT Standard"],
        },
        {
          title: "Zero-Knowledge Stack",
          points: ["SnarkJS", "Groth16 circuits"],
        },
        {
          title: "Backend & APIs",
          points: ["Node.js", "Express", "GraphQL", "Go microservices"],
        },
        {
          title: "Frontend",
          points: ["React", "Next.js", "WavesJS"],
        },
        {
          title: "Oracle & Analytics",
          points: ["Custom Chainlink-compatible Oracle", "Apache Kafka", "ClickHouse"],
        },
        {
          title: "Storage",
          points: ["IPFS", "Filecoin"],
        },
        {
          title: "Fraud Detection",
          points: ["Python", "Scikit-learn", "Neo4j"],
        },
        {
          title: "Database",
          points: ["PostgreSQL", "Redis"],
        },
        {
          title: "DevOps & Infrastructure",
          points: ["Docker", "Kubernetes", "AWS", "Prometheus", "Grafana", "PagerDuty"],
        },
        {
          title: "Wallet & Payments",
          points: ["Fireblocks MPC", "WalletConnect", "Waves DEX", "MoonPay"],
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Results",
      title: "Before & After",
      paras: [
        "Transitioning from centralized ad models to a decentralized Proof-of-Attention protocol redefined transparency, scale, and revenue distribution.",
      ],
      columns: ["Metric", "Before — Traditional Advertising", "After — Hashing Ad Space Model"],
      rows: [
        ["User Earnings", "$0 for engagement", "Users earn crypto while browsing"],
        ["Reward Distribution", "Platform-controlled", "On-chain, verifiable, automated"],
        ["Transparency", "Limited visibility", "100% blockchain auditability"],
        ["Commission Tracking", "Centralized ledger", "NFT-enforced atomic revenue splits"],
        ["Fraud Resistance", "IP-based filtering", "Multi-layer LPoA + ZK proofs"],
        ["Scalability", "Centralized scaling", "Hybrid batching beyond base TPS limits"],
        ["Governance", "Platform-controlled", "DAO-upgradeable parameters"],
      ],
    },
    {
      kind: "quote",
      tone: "soft",
      eyebrow: "Testimonial",
      title: "A Decentralized Architecture Built for Scale and Integrity",
      text: "MoogleLabs engineered a complex blockchain system that balances decentralization with real-world scalability. From Proof-of-Attention minting to on-chain commission enforcement, the architecture reflects deep understanding of blockchain constraints and economic design. The result is a transparent, fraud-resistant advertising ecosystem that continues to scale globally.",
      role: "Founder & CEO, Web3 Advertising Platform",
    },
    {
      kind: "links",
      title: "Similar Case study",
      items: [
        {
          title: "Tokenized Education Commerce Platform",
          text: "Blockchain-powered marketplace connecting learners and educators with NFT purchase rights and token incentives.",
          tag: "Blockchain",
          meta: "Polygon · Solidity · Next.js · React · IPFS · Chainlink",
        },
      ],
    },
  ],
  faq: [],
  insights: false,
};

export default page;
