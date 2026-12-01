import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("ai-ready-data");

export default function Page() {
  return <InnerPage slug="ai-ready-data" />;
}
