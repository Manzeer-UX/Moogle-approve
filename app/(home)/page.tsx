import type { Metadata } from "next";
import {
  TopSection, SolutionsSection, IndustriesSection, WorkSection, PlatformsSection, TechSection,
  LifecycleSection, WhySection, TestimonialsSection, TalkSection, FaqSection,
} from "@/components/pages/index/Sections";
import PageScripts from "@/components/pages/index/PageScripts";

export const metadata: Metadata = { title: "MoogleLabs Enterprise AI" };

// Section order follows the "Moogle Home Page" content brief.
export default function Page() {
  return (
    <main>
      <TopSection />
      <SolutionsSection />
      <IndustriesSection />
      <WorkSection />
      <PlatformsSection />
      <TechSection />
      <LifecycleSection />
      <WhySection />
      <TestimonialsSection />
      <TalkSection />
      <FaqSection />
      <PageScripts />
    </main>
  );
}
