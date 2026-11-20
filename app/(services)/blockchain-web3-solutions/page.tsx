import type { Metadata } from "next";
import { TopSection, S2Section, S3Section, S4Section, HowSection, S6Section, S7Section, S8Section, S9Section, S10Section, S11Section, S12Section, ResultsSection, EngageSection, QuestionsSection, BandSection, TalkSection } from "@/components/pages/blockchain-web3-solutions/Sections";
import PageScripts from "@/components/pages/blockchain-web3-solutions/PageScripts";

export const metadata: Metadata = { title: "Blockchain, Web3 & Decentralized AI Solutions" };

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
