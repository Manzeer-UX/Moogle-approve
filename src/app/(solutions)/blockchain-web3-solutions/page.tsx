import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("blockchain-web3-solutions");

export default function Page() {
  return <InnerPage slug="blockchain-web3-solutions" />;
}
