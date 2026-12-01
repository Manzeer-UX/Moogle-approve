import type { NextConfig } from "next";

/**
 * `npm run build`        -> regular Next.js build (Vercel, `next start`, any Node host).
 * `npm run build:static` -> fully static HTML in ./out for plain file hosting (Apache, IIS, S3...).
 *    Set NEXT_BASE_PATH (e.g. "/BEL/mooglelabs_next") when the site lives in a sub-folder.
 *
 * Backend: see .env.example. BACKEND_URL is read on the server only.
 */
const isStaticExport = process.env.NEXT_OUTPUT === "export";
const basePath = process.env.NEXT_BASE_PATH || undefined;
const backend = process.env.BACKEND_URL?.replace(/\/+$/, "");

/**
 * Backend paths the browser calls on this site's own origin, forwarded to BACKEND_URL with the
 * /moogleadmin prefix intact. They are `fallback` rewrites, so the site's own route handlers
 * (/api/all-slugs, /api/revalidate) always win.
 */
const BACKEND_PATHS = [
  "/api/blogs/:path*",
  "/api/categories",
  "/api/faqs/blog/:slug",
  "/api/authors/:name",
  "/api/case-studies/:path*",
  "/api/testimonials",
  "/api/service-meta/:path*",
  "/api/page-images",
  "/api/crawlable-links",
  "/api/interlinking",
  "/api/redirects/:path*",
  "/api/contact",
  "/api/consultation",
  "/api/subscribe",
  "/api/cookie-consent",
  "/api/visitor-events",
  "/api/location/country",
  "/uploads/:path*",
  "/logo/testimonial-platforms/:path*",
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: isStaticExport ? "export" : undefined,
  basePath,
  trailingSlash: isStaticExport,
  /**
   * Files named `*.server.ts` (proxy.server.ts, route.server.ts) need a Node server: redirects
   * and POST handlers. A static export can't run them, so it leaves that extension out and
   * Next.js ignores those files.
   */
  pageExtensions: isStaticExport ? ["tsx", "ts"] : ["tsx", "ts", "server.ts"],
  // Client code builds links and API URLs with the base path too.
  env: { NEXT_PUBLIC_BASE_PATH: basePath ?? "", NEXT_PUBLIC_STATIC_EXPORT: isStaticExport ? "1" : "" },
  experimental: {
    // Inline the (small) stylesheet into the HTML: removes the only render-blocking request.
    inlineCss: true,
  },
  // A static export has no server to proxy through (see NEXT_PUBLIC_API_BASE_URL instead).
  ...(isStaticExport || !backend
    ? {}
    : {
        async rewrites() {
          return {
            beforeFiles: [],
            afterFiles: [],
            fallback: BACKEND_PATHS.map((source) => ({ source, destination: backend + source })),
          };
        },
      }),
};

export default nextConfig;
