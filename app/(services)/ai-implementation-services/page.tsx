import type { Metadata } from "next";
import { TopSection, S2Section, S3Section, S4Section, S5Section, S6Section, S7Section, S8Section, HowSection, S10Section, S11Section, ResultsSection, EngageSection, QuestionsSection, BandSection, TalkSection } from "@/components/pages/ai-implementation-services/Sections";
import PageScripts from "@/components/pages/ai-implementation-services/PageScripts";

export const metadata: Metadata = { title: "AI Implementation Services" };

export default function Page() {
  return (
    <main>
      <TopSection />
      <S2Section />
      <S3Section />
      <S4Section />
      <S5Section />
      <S6Section />
      <S7Section />
      <S8Section />
      <HowSection />
      <S10Section />
      <S11Section />
      <ResultsSection />
      <EngageSection />
      <QuestionsSection />
      <BandSection />
      <TalkSection />
      <PageScripts />
    </main>
  );
}
