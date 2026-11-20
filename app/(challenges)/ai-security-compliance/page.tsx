import type { Metadata } from "next";
import { TopSection, BandSection, WorkSection, BandSection2, KitSection, BandSection3, BandSection4, BandSection5, TalkSection, DivSection } from "@/components/pages/ai-security-compliance/Sections";
import PageScripts from "@/components/pages/ai-security-compliance/PageScripts";

export const metadata: Metadata = { title: "Make AI Secure, Compliant and Controllable" };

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
