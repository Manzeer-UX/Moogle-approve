import { Capabilities } from "@/components/home/Capabilities";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { Industries } from "@/components/home/Industries";
import { Lifecycle } from "@/components/home/Lifecycle";
import { OperatingModel } from "@/components/home/OperatingModel";
import { Platforms } from "@/components/home/Platforms";
import { Talk } from "@/components/home/Talk";
import { Trust } from "@/components/home/Trust";
import { Why } from "@/components/home/Why";
import { Work } from "@/components/home/Work";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "@/styles/talk.css";
import "./home.css";

export default function HomePage() {
  return (
    <>
      <main id="main" className="home">
        <Hero />
        <Trust />
        <Capabilities />
        <Industries />
        <Work />
        <Platforms />
        <Lifecycle />
        <Why />
        <OperatingModel />
        <Faq />
        <Talk />
      </main>
      <SiteFooter />
    </>
  );
}
