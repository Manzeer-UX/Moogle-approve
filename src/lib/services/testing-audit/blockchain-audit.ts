/** Ported from https://www.mooglelabs.com/blockchain-audit. Body copy was edited on 2026-12-11 (plain wording), so it no longer matches the live page word for word. */
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "blockchain-audit",
  meta: {
    title: "Blockchain Audit Services | Blockchain Audit Company",
    description:
      "MoogleLabs is a trusted Blockchain Audit Company. Our Blockchain Audit Services ensure secure and reliable audits for your blockchain solutions.",
  },
  group: "Testing And Audit",
  crumb: "Blockchain And Smart Contract Audit",
  hero: {
    title: "Protecting Blockchain Ecosystems with",
    accent: "Expert Smart Contract Audits",
    lede: "Prevent exploits, ensure compliance, and enhance trust with MoogleLabs, comprehensive blockchain auditing services.",
    button: "Request an Audit",
  },
  flow: {
    title: "Smart contract audit · pre-deploy",
    label: "Blockchain audit: smart contracts, dApps and protocols go through manual code review, automated testing and threat modeling, so exploits are fixed before deployment and users can trust the code",
    input: {
      tag: "CODE",
      chips: ["Smart contracts", "dApps", "Protocols"],
      note: "before deployment",
    },
    steps: {
      title: "Audit process",
      note: "manual + automated",
      rows: [
        { tag: "Review", text: "Line-by-line manual code review" },
        { tag: "Test", text: "Slither, MythX and Manticore" },
        { tag: "Model", text: "Real-world attack vectors" },
      ],
    },
    ends: [
      { tone: "ok", icon: "shield", title: "Exploits fixed", text: "Before deployment" },
      { tone: "sf", icon: "check", title: "Public audit report", text: "Trust for your community" },
    ],
  },
  blocks: [
    {
      kind: "intro",
      eyebrow: "Secure Your Smart Contracts. Protect Your Protocol. Build User Trust.",
      title: "What are Blockchain Audits and Why Are They Critical?",
      paras: [
        "In the decentralized world, even a single line of vulnerable code can cost millions. Using the services of blockchain audit companies are not just optional—they are essential for ensuring the security, functionality, and credibility of your blockchain project.",
        "At MoogleLabs, our blockchain audit services help identify vulnerabilities, ensure protocol compliance, and validate performance across ecosystems.",
        "From smart contracts to entire decentralized applications, our audits are designed to safeguard your innovation.",
      ],
    },
    {
      kind: "checklist",
      title: "Blockchain audits are critical for:",
      items: [
        { title: "Unverified code can cost you Millions" },
        { title: "Meeting regulatory and compliance standards" },
        { title: "Building investor and user confidence" },
        { title: "Enhancing transaction efficiency and reducing gas fees" },
        { title: "Supporting long-term scalability and security" },
      ],
    },
    {
      kind: "cards",
      tone: "soft",
      eyebrow: "Services",
      title: "Our Core Blockchain Audit Services",
      paras: [
        "From smart contracts to full-scale blockchain infrastructures, we provide specialized audits to secure every layer of your Web3 stack.",
      ],
      items: [
        {
          title: "Smart Contract Audit",
          text: "Identify vulnerabilities, gas inefficiencies, and logic flaws in your Solidity or Vyper smart contracts before deployment.",
        },
        {
          title: "dApp Audit",
          text: "Audit the entire decentralized application stack—front-end, wallet integration, API calls, and back-end logic—for secure and smooth user interaction.",
        },
        {
          title: "Penetration Testing",
          text: "For blockchain security audit, we simulate real-world attacks to uncover hidden exploits in your blockchain environment, smart contracts, or off-chain components.",
        },
        {
          title: "Blockchain Protocol Audit",
          text: "Deep technical review of your Layer 1 or Layer 2 blockchain protocols to verify consensus mechanisms, governance logic, and tokenomics.",
        },
      ],
    },
    { kind: "banner", title: "Choose the Best Blockchain Audit Company for You!", button: "Consult Us Today" },
    // The live section is an infographic; its six steps are transcribed from the image.
    {
      kind: "steps",
      eyebrow: "Process",
      title: "Our Audit Process",
      items: [
        { title: "Requirement Gathering", text: "Understanding Your Project Goals And Smart Contract Scope." },
        { title: "Manual Code Review", text: "In-Depth Line-By-Line Review By Blockchain Security Experts." },
        { title: "Automated Testing", text: "Tools Like Slither, MythX, And Manticore Catch Common Vulnerabilities Fast." },
        { title: "Threat Modeling", text: "Simulating Real-World Attack Vectors To Identify Weak Points." },
        {
          title: "Reporting & Fix Recommendations",
          text: "Actionable Feedback With Issue Severity Ratings And Remediation Guidelines.",
        },
        {
          title: "Final Verification & Public Audit Report",
          text: "Post-Fix Verification And A Transparent Audit Report For Community Trust.",
        },
      ],
    },
    // A tabbed logo wall on the live page; the names are read from the logos.
    {
      kind: "cards",
      tone: "dark",
      eyebrow: "Tech Stack",
      title: "We Audit Across Chains and Standards",
      items: [
        {
          title: "Chains & Frameworks",
          points: ["Ethereum", "BNB Chain", "Polygon", "Solana", "Fantom", "Arbitrum", "Avalanche"],
        },
        {
          title: "Smart Contract Libraries",
          points: ["OpenZeppelin", "Chainlink", "Uniswap", "Compound", "Aave"],
        },
        {
          title: "Protocols & Standards",
          points: ["Open DAO", "DEX", "DeFi", "NFT Marketplace", "Bridge", "Layer2 Scaling Solutions"],
        },
      ],
    },
    {
      kind: "checklist",
      eyebrow: "Why MoogleLabs",
      title: "Why Top Web3 Projects Choose MoogleLabs for Blockchain Audit Services",
      paras: [
        "Partner with a team trusted by innovators—our audits combine precision, privacy, and performance to help you build with confidence.",
      ],
      items: [
        {
          title: "100% Manual & Automated Review",
          text: "Comprehensive auditing with both human expertise and advanced tools.",
        },
        { title: "Post-deployment Monitoring", text: "Ongoing support to ensure long-term security." },
        { title: "NDA-backed Confidentiality", text: "Your project’s privacy is our priority." },
        { title: "Expert Auditors", text: "Web3 and AI experienced auditors for advanced insights." },
        { title: "Actionable Reports", text: "Developer-friendly reports with clear fix recommendations." },
      ],
    },
    { kind: "cases" },
  ],
  faq: [
    {
      q: "What is a blockchain audit?",
      a: "A blockchain audit involves a thorough review of smart contracts and blockchain protocols to identify vulnerabilities, ensure compliance, and optimize performance.",
    },
    {
      q: "How long does an audit take?",
      a: "Depending on the complexity, an audit typically takes 1-4 weeks, including initial review, testing, and final reporting.",
    },
    {
      q: "What if issues are found?",
      a: "We provide detailed reports with actionable recommendations to fix issues, followed by retesting to ensure resolution.",
    },
    {
      q: "Do you support post-audit retesting?",
      a: "Yes, we offer post-audit retesting and ongoing monitoring to ensure your project remains secure.",
    },
    {
      q: "Can u audit private or in-progress projects?",
      a: "Absolutely. All work is protected under strict NDA terms to ensure complete confidentiality.",
    },
  ],
  cta: {
    title: "Get your code reviewed by blockchain security experts. 100% transparent. 100% confidential.",
    button: "Get a Quote",
  },
};

export default page;
