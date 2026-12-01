import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("ai-security-governance");

export default function Page() {
  return <InnerPage slug="ai-security-governance" />;
}
