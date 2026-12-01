import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("agentic-ai");

export default function Page() {
  return <InnerPage slug="agentic-ai" />;
}
