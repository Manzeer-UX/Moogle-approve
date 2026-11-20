import type { Metadata } from "next";
import { TopSection, S2Section, S3Section, S4Section, S5Section, S6Section, S7Section, S8Section, S9Section, S10Section, HowSection, S12Section, ResultsSection, EngageSection, QuestionsSection, BandSection, TalkSection } from "@/components/pages/ai-testing-services/Sections";
import PageScripts from "@/components/pages/ai-testing-services/PageScripts";

export const metadata: Metadata = { title: "AI Testing Services" };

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
      <S9Section />
      <S10Section />
      <HowSection />
      <S12Section />
      <ResultsSection />
      <EngageSection />
      <QuestionsSection />
      <BandSection />
      <TalkSection />
      <PageScripts />
    </main>
  );
}
