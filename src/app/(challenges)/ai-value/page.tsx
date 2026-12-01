import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("ai-value");

export default function Page() {
  return <InnerPage slug="ai-value" />;
}
