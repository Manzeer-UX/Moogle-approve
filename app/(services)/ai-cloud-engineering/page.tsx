import type { Metadata } from "next";
import { TopSection, S2Section, S3Section, S4Section, S5Section, S6Section, S7Section, S8Section, S9Section, HowSection, S11Section, S12Section, S13Section, ResultsSection, EngageSection, QuestionsSection, BandSection, TalkSection } from "@/components/pages/ai-cloud-engineering/Sections";
import PageScripts from "@/components/pages/ai-cloud-engineering/PageScripts";

export const metadata: Metadata = { title: "AI Cloud Engineering" };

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
      <HowSection />
      <S11Section />
      <S12Section />
      <S13Section />
      <ResultsSection />
      <EngageSection />
      <QuestionsSection />
      <BandSection />
      <TalkSection />
      <PageScripts />
    </main>
  );
}
