import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { ConsentManager } from "@/components/consent/ConsentManager";
import { LogoSprite } from "@/components/layout/Logo";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { TawkChat } from "@/components/layout/TawkChat";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SITE_URL } from "@/lib/api/config";
import "./globals.css";

// Self-hosted at build time, preloaded, with metric-matched fallbacks (no layout shift on swap).
// Archivo: variable weight and width, so headings use a narrower cut of the same family.
const sans = Archivo({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["500", "700"],
});

const description =
  "From enterprise challenge to production-scale intelligence. MoogleLabs finds high-value AI opportunities, defines the technology and data strategy, engineers production-grade solutions and runs them at scale.";

export const metadata: Metadata = {
  // Resolves relative Open Graph / canonical URLs (NEXT_PUBLIC_SITE_URL, see .env.example).
  metadataBase: new URL(SITE_URL),
  title: { default: "MoogleLabs Enterprise AI", template: "%s | MoogleLabs" },
  description,
  applicationName: "MoogleLabs",
  openGraph: {
    type: "website",
    siteName: "MoogleLabs",
    title: "MoogleLabs Enterprise AI",
    description,
  },
  twitter: { card: "summary", title: "MoogleLabs Enterprise AI", description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before React loads; ignore those. */}
      <body suppressHydrationWarning>
        <LogoSprite />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {/* First in the page: keyboard and screen-reader users meet the cookie banner (fixed to the
            corner, so its place here doesn't move it) before the content it sits on top of. */}
        <ConsentManager />
        <SiteHeader />
        {/* Each page renders its own <main id="main"> and <SiteFooter> (the same footer everywhere). */}
        {children}
        {/* A landmark of their own: the buttons are fixed to the corner, outside <main> and the footer. */}
        <aside aria-label="Quick contact">
          <WhatsAppButton />
          <TawkChat />
        </aside>
        <ScrollReveal />
      </body>
    </html>
  );
}
