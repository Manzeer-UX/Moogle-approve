import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/NotFoundContent";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist or has moved. Continue to the MoogleLabs homepage, solutions, case studies or blog.",
};

/**
 * The 404 page for unknown URLs. It renders inside the root layout only, so it brings its own
 * <main> (the skip link's target) and the site footer, like every other page. Blog posts and case
 * studies that don't exist use app/(services)/not-found.tsx instead.
 */
export default function NotFound() {
  return (
    <>
      <main id="main" className="inner-page">
        <NotFoundContent />
      </main>
      <SiteFooter />
    </>
  );
}
