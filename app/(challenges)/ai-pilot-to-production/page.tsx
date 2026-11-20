import type { Metadata } from "next";
import { TopSection, BandSection, WorkSection, BandSection2, KitSection, BandSection3, BandSection4, BandSection5, TalkSection, DivSection } from "@/components/pages/ai-pilot-to-production/Sections";
import PageScripts from "@/components/pages/ai-pilot-to-production/PageScripts";

export const metadata: Metadata = { title: "Take Your AI Pilot to Production" };

export default function Page() {
  return (
    <main>
      <TopSection />
      <BandSection />
      <WorkSection />
      <BandSection2 />
      <KitSection />
      <BandSection3 />
      <BandSection4 />
      <BandSection5 />
      <TalkSection />
      <DivSection />
      <PageScripts />
    </main>
  );
}
