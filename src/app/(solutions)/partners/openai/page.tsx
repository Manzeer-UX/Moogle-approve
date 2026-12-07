import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("partners/openai");

export default function Page() {
  return <InnerPage slug="partners/openai" />;
}
