import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("ai-quality-engineering");

export default function Page() {
  return <InnerPage slug="ai-quality-engineering" />;
}
