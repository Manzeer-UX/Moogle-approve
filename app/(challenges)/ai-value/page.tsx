import type { Metadata } from "next";
import { TopSection, BandSection, WorkSection, BandSection2, KitSection, BandSection3, BandSection4, BandSection5, TalkSection, DivSection } from "@/components/pages/ai-value/Sections";
import PageScripts from "@/components/pages/ai-value/PageScripts";

export const metadata: Metadata = { title: "Show the Value of Your AI Spend" };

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
