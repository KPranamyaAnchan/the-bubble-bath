import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/siteUrl";

// Generated once at build time (required for the static export).
export const dynamic = "force-static";

// Lets search engines crawl the whole site and points them to the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
