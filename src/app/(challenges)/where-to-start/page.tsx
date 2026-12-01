import { InnerPage, innerMetadata } from "@/components/inner/InnerPage";

export const generateMetadata = () => innerMetadata("where-to-start");

export default function Page() {
  return <InnerPage slug="where-to-start" />;
}
