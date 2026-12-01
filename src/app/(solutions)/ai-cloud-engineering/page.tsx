import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("ai-cloud-engineering");

export default function Page() {
  return <InnerPage slug="ai-cloud-engineering" />;
}
