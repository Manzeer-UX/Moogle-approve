import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("enterprise-workflow-automation");

export default function Page() {
  return <InnerPage slug="enterprise-workflow-automation" />;
}
