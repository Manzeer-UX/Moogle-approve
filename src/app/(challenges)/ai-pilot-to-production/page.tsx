import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("ai-pilot-to-production");

export default function Page() {
  return <InnerPage slug="ai-pilot-to-production" />;
}
