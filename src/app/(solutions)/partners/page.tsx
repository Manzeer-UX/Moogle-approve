import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("partners");

export default function Page() {
  return <InnerPage slug="partners" />;
}
