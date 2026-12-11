import { Archivo } from "next/font/google";
import { Capabilities } from "@/components/home/Capabilities";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { Lifecycle } from "@/components/home/Lifecycle";
import { OperatingModel } from "@/components/home/OperatingModel";
import { Platforms } from "@/components/home/Platforms";
import { Talk } from "@/components/home/Talk";
import { Why } from "@/components/home/Why";
import { Work } from "@/components/home/Work";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./home.css";

// Homepage typeface (the inner pages keep the layout's font). Variable: weight and width axes, so
// headings can use a narrower cut of the same family. Preloaded on this route only.
const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
});

export default function HomePage() {
  return (
    <>
      {/* The homepage font reaches the shared header, consent banner and footer too: home.css
          scopes its page-wide overrides to :root:has(#main.home). */}
      <style href="home-font" precedence="default">{`:root:has(#main.home){--f:${archivo.style.fontFamily},"Segoe UI",system-ui,sans-serif}`}</style>
      <main id="main" className="home">
        <Hero />
        <Work />
        <Platforms />
        <Capabilities />
        <Lifecycle />
        <OperatingModel />
        <Why />
        <Faq />
        <Talk />
      </main>
      <SiteFooter />
    </>
  );
}
