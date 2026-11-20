/** @type {import('next').NextConfig} */
const nextConfig = {
  // The ported page scripts attach global listeners once; StrictMode's double-mount would duplicate them in dev.
  reactStrictMode: false,
  // Keep the original static URLs (e.g. /agentic-ai.html) working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:slug.html", destination: "/:slug", permanent: true },
    ];
  },
};
export default nextConfig;
