import type { Metadata } from "next";
import { TopSection, S2Section, S3Section, S4Section, S5Section, S6Section, S7Section, S8Section, HowSection, S10Section, S11Section, ResultsSection, S13Section, EngageSection, QuestionsSection, BandSection, TalkSection } from "@/components/pages/agentic-ai/Sections";
import PageScripts from "@/components/pages/agentic-ai/PageScripts";

export const metadata: Metadata = { title: "AI Agent Development Services" };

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
      <S13Section />
      <EngageSection />
      <QuestionsSection />
      <BandSection />
      <TalkSection />
      <PageScripts />
    </main>
  );
}
