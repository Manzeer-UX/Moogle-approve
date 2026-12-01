import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("enterprise-ai-solutions");

export default function Page() {
  return <InnerPage slug="enterprise-ai-solutions" />;
}
