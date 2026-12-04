import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("our-partners");

export default function Page() {
  return <InnerPage slug="our-partners" />;
}
