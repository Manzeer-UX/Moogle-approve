import { notFound } from "next/navigation";
import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { SERVICE_SLUGS, type ServiceSlug } from "@/lib/service-slugs";

type Props = { params: Promise<{ slug: string }> };

// Only the listed slugs exist; anything else is a 404 (static routes always win over this one).
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

const isService = (slug: string): slug is ServiceSlug => (SERVICE_SLUGS as readonly string[]).includes(slug);

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return isService(slug) ? serviceMetadata(slug) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!isService(slug)) notFound();
  return <ServicePage data={SERVICE_PAGES[slug]} />;
}
