import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("ai-security-compliance");

export default function Page() {
  return <InnerPage slug="ai-security-compliance" />;
}
