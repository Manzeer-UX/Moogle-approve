import { SiteFooter } from "@/components/layout/SiteFooter";

export default function SitemapLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="main" className="inner-page">{children}</main>
      <SiteFooter />
    </>
  );
}
