import type { Metadata } from "next";
import { TopSection, BandSection, WorkSection, BandSection2, KitSection, BandSection3, BandSection4, BandSection5, TalkSection, DivSection } from "@/components/pages/where-to-start/Sections";
import PageScripts from "@/components/pages/where-to-start/PageScripts";

export const metadata: Metadata = { title: "Where Should We Start With AI" };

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
