// The site's public web address, used for the sitemap, robots file, share previews and
// Google's business details. Server-only: don't import this into client components.
//
// Set SITE_URL once the domain is known (e.g. SITE_URL=https://www.example.com).
// On Vercel the production domain is picked up automatically.
export const siteUrl = (
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
