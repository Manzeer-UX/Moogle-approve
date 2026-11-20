import type { Metadata } from "next";
import { TopSection, S2Section, S3Section, S4Section, HowSection, S6Section, S7Section, S8Section, S9Section, S10Section, S11Section, S12Section, ResultsSection, EngageSection, QuestionsSection, BandSection, TalkSection } from "@/components/pages/enterprise-ai-solutions/Sections";
import PageScripts from "@/components/pages/enterprise-ai-solutions/PageScripts";

export const metadata: Metadata = { title: "Enterprise AI Solutions" };

export default function Page() {
  return (
    <main>
      <TopSection />
      <S2Section />
      <S3Section />
      <S4Section />
      <HowSection />
      <S6Section />
      <S7Section />
      <S8Section />
      <S9Section />
      <S10Section />
      <S11Section />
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
