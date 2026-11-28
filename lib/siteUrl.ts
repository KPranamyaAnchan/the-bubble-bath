// The site's public web address, used for the sitemap, robots file, share previews and
// Google's business details. Set SITE_URL to override (e.g. for a staging copy).
export const siteUrl = (process.env.SITE_URL ?? "https://thebubblebath.in").replace(/\/$/, "");
