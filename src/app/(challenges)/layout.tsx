import { SiteFooter } from "@/components/layout/SiteFooter";
import "./challenge.css";

/** The five challenge pages share one template; its stylesheet is inlined only into these pages. */
export default function ChallengesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="main" className="inner-page">{children}</main>
      <SiteFooter />
    </>
  );
}
