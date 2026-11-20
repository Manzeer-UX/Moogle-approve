import type { Metadata } from "next";
import { TopSection, S2Section, S3Section, S4Section, S5Section, S6Section, PromiseSection, S7Section, S8Section, S9Section, S10Section, HowSection, S12Section, ResultsSection, EngageSection, QuestionsSection, BandSection, TalkSection } from "@/components/pages/data-engineering-services/Sections";
import PageScripts from "@/components/pages/data-engineering-services/PageScripts";

export const metadata: Metadata = { title: "Data Engineering Services" };

export default function Page() {
  return (
    <main>
      <TopSection />
      <S2Section />
      <S3Section />
      <S4Section />
      <S5Section />
      <S6Section />
      <PromiseSection />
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
