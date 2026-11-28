import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/siteUrl";

// Generated once at build time (required for the static export).
export const dynamic = "force-static";
// import { services } from "@/lib/data";

// Lists every public page for search engines (served at /sitemap.xml).
export default function sitemap(): MetadataRoute.Sitemap {
  // Add "/privacy" (and "/blogs") back when those pages are switched on.
  const pages = ["", "/about", "/services", "/gallery", "/faqs", "/contact"];
  return [
    ...pages.map((path) => ({
      url: `${siteUrl}${path}/`, // trailing slash matches the exported page URLs
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    // Service pages are switched off (app/services/_service-page). Uncomment with the import above
    // when they go live.
    // ...services.map((s) => ({
    //   url: `${siteUrl}/services/${s.slug}/`,
    //   changeFrequency: "monthly" as const,
    //   priority: 0.6,
    // })),
  ];
}
