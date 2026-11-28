import type { NextConfig } from "next";

// Static export for Hostinger shared hosting (no Node.js): `npm run build` writes plain
// HTML/CSS/JS/images to `out/`, which is uploaded to public_html.
const nextConfig: NextConfig = {
  output: "export",
  // No image optimizer on static hosting: images are served as-is from /public.
  images: { unoptimized: true },
  // Every page becomes a folder with index.html (e.g. /about/ -> out/about/index.html).
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
