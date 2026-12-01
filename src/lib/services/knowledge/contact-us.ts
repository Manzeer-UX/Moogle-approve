/** Ported verbatim from https://www.mooglelabs.com/contact-us (the live form is replaced by our #talk form). */
import type { ServicePageData } from "@/lib/service-types";

const page: ServicePageData = {
  slug: "contact-us",
  meta: {
    title: "Hire AI ML,Blockchain, Data Science,DevOps Team",
    description:
      "Hire a Team of Artificial Intelligence, Machine Learning, Blockchain, DevOps, and Data Science Experts to Power Your Business Growth. Call Today!",
  },
  group: "Knowledge",
  crumb: "Contact Us",
  hero: {
    title: "Write us a few words",
    accent: "about your project",
  },
  blocks: [
    {
      kind: "steps",
      eyebrow: "Process",
      title: "Have A Project in Mind? Get In Touch With Us",
      items: [
        { title: "Step 1", text: "We’ll have Discovery Call with you" },
        { title: "Step 2", text: "We’ll share the Final Proposal" },
        { title: "Step 3", text: "Together we discuss it" },
      ],
    },
  ],
  faq: [],
  insights: false,
};

export default page;
