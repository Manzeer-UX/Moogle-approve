import type { Metadata } from "next";
import { TopSection, BandSection, BandSection2, HowSection, BandSection3, BandSection4, BandSection5, BandSection6, TalkSection } from "@/components/pages/ai-quality-engineering/Sections";
import PageScripts from "@/components/pages/ai-quality-engineering/PageScripts";

export const metadata: Metadata = { title: "AI Quality Engineering" };

export default function Page() {
  return (
    <main>
      <TopSection />
      <BandSection />
      <BandSection2 />
      <HowSection />
      <BandSection3 />
      <BandSection4 />
      <BandSection5 />
      <BandSection6 />
      <TalkSection />
      <PageScripts />
    </main>
  );
}
