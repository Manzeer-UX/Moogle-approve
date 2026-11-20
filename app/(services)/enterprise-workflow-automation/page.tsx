import type { Metadata } from "next";
import { TopSection, S2Section, S3Section, S4Section, S5Section, S6Section, S7Section, S8Section, S9Section, HowSection, S11Section, S12Section, ResultsSection, EngageSection, QuestionsSection, BandSection, TalkSection } from "@/components/pages/enterprise-workflow-automation/Sections";
import PageScripts from "@/components/pages/enterprise-workflow-automation/PageScripts";

export const metadata: Metadata = { title: "Enterprise Workflow Automation" };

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
      <ResultsSection />
      <EngageSection />
      <QuestionsSection />
      <BandSection />
      <TalkSection />
      <PageScripts />
    </main>
  );
}
