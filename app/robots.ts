import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/siteUrl";

// Lets search engines crawl the site (except the booking API) and points them to the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
