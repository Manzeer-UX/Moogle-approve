import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("blockchain-services");

export default function Page() {
  return <InnerPage slug="blockchain-services" />;
}
