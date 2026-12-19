import type { MetadataRoute } from "next";
import { galleryItems, hallOfFame, services } from "@/lib/data";
import { siteUrl } from "@/lib/siteUrl";

// Generated once at build time (required for the static export).
export const dynamic = "force-static";

const abs = (path: string) => `${siteUrl}${path}`;

// Real photos shown on each page, listed so image search can find them (image sitemap).
const pageImages: Record<string, string[]> = {
  "": [
    "/images/groomers-at-work.webp",
    "/images/shih-tzu-grooming-tools.webp",
    ...hallOfFame.map((d) => d.image),
  ],
  "/about": ["/images/salon-dog-painting.webp"],
  "/gallery": galleryItems.flatMap((g) => (g.before ? [g.before.image, g.image] : [g.image])),
};

// Lists every public page for search engines (served at /sitemap.xml).
export default function sitemap(): MetadataRoute.Sitemap {
  // Add "/blogs" back when it is switched on.
  const pages = ["", "/about", "/services", "/gallery", "/faqs", "/contact", "/privacy"];
  return [
    ...pages.map((path) => ({
      url: `${siteUrl}${path}/`, // trailing slash matches the exported page URLs
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      ...(pageImages[path] ? { images: [...new Set(pageImages[path])].map(abs) } : {}),
    })),
    ...services.map((s) => ({
      url: `${siteUrl}/services/${s.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
