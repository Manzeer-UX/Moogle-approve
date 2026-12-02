import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ConsentManager } from "@/components/consent/ConsentManager";
import { LogoSprite } from "@/components/layout/Logo";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { TawkChat } from "@/components/layout/TawkChat";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SITE_URL } from "@/lib/api/config";
import "./globals.css";

// Self-hosted at build time, preloaded, with metric-matched fallbacks (no layout shift on swap).
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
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
    <html lang="en" className={`${jakarta.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before React loads; ignore those. */}
      <body suppressHydrationWarning>
        <LogoSprite />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {/* Each page renders its own <main id="main"> and <SiteFooter> (the same footer everywhere). */}
        {children}
        <WhatsAppButton />
        <TawkChat />
        <ScrollReveal />
        <ConsentManager />
      </body>
    </html>
  );
}
