import type { Metadata } from "next";
import { TopSection, S2Section, S3Section, S4Section, S5Section, S6Section, S7Section, PrismSection, S8Section, S9Section, S10Section, HowSection, S12Section, S13Section, ResultsSection, EngageSection, QuestionsSection, BandSection, TalkSection } from "@/components/pages/ai-security-governance/Sections";
import PageScripts from "@/components/pages/ai-security-governance/PageScripts";

export const metadata: Metadata = { title: "AI Security & Governance Services" };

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
      <PrismSection />
      <S8Section />
      <S9Section />
      <S10Section />
      <HowSection />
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
