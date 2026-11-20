import type { Metadata } from "next";
import { TopSection, BandSection, WorkSection, BandSection2, KitSection, BandSection3, BandSection4, BandSection5, TalkSection, DivSection } from "@/components/pages/ai-ready-data/Sections";
import PageScripts from "@/components/pages/ai-ready-data/PageScripts";

export const metadata: Metadata = { title: "Make Sense of Complex Data for AI" };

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
