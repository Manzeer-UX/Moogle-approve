import { SiteFooter } from "@/components/layout/SiteFooter";
import "@/styles/talk.css";
import "@/styles/flow-graphic.css";
import "./service.css";

/** Service pages ported from mooglelabs.com (Smart App Development); one shared template. */
export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="main" className="inner-page">{children}</main>
      <SiteFooter />
    </>
  );
}
