import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML/CSS/JS to /out,
// which runs on any host, including ordinary cPanel hosting.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Bangla (/) and English (/en) each have their own root layout, so the 404 page is global.
  experimental: { globalNotFound: true },
};

export default nextConfig;
