import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("ai-testing-services");

export default function Page() {
  return <InnerPage slug="ai-testing-services" />;
}
