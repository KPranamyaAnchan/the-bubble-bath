import type { MetadataRoute } from "next";
import { services } from "@/lib/data";
import { siteUrl } from "@/lib/siteUrl";

// Lists every public page for search engines (served at /sitemap.xml).
export default function sitemap(): MetadataRoute.Sitemap {
  // Add "/privacy" (and "/blogs") back when those pages are switched on.
  const pages = ["", "/about", "/services", "/gallery", "/faqs", "/contact"];
  return [
    ...pages.map((path) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...services.map((s) => ({
      url: `${siteUrl}/services/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
