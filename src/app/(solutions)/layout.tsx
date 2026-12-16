import { SiteFooter } from "@/components/layout/SiteFooter";
import "@/styles/flow-graphic.css";
import "./solution.css";

/** The ten solution pages share one template; its stylesheet is inlined only into these pages. */
export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="main" className="inner-page">{children}</main>
      <SiteFooter />
    </>
  );
}
