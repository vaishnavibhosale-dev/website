import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML/JS site to out/, which
// GitHub Pages serves at vaishnavibhosale.com.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
