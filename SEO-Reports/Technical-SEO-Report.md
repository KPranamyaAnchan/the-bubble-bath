# Technical SEO Report

Date: 10 December 2026

## Checklist

| # | Item | Status | Notes |
|---|---|---|---|
| 1 | XML sitemap | ✅ Updated | `/sitemap.xml`, now 14 URLs (6 pages + 8 service pages) |
| 2 | robots.txt | ✅ Correct | Allows all, points to the sitemap |
| 3 | Canonical tags | ✅ Correct | Absolute, trailing slash, on every page incl. service pages |
| 4 | Indexability | ✅ Homepage indexed | Other 13 pages: check the Search Console Pages report |
| 5 | Crawlability | ✅ | Search Console live test: "URL is available to Google". The 403 only affects spoofed bots |
| 6 | Status codes | ✅ | Pages 200, missing pages 404 |
| 7 | Broken links | ✅ None | 21 internal links checked in the build |
| 8 | Redirect chains | ✅ None | http→https and www→non-www are single 301s |
| 9 | Duplicate URLs | ✅ | `/about` 301s to `/about/`; canonicals point to the slash version |
| 10 | HTTPS | ✅ | Forced in `.htaccess` |
| 11 | Mobile | ✅ | Responsive; Lighthouse mobile Accessibility 100 |
| 12 | JS rendering | ✅ | All content is in the static HTML (no client-only content); the reveal animation only starts once JavaScript runs |
| 13 | Performance | ⚠️ | See measurements below; images are the main cost |
| 14 | Core Web Vitals | ⚠️ Lab only | No field data yet (needs traffic + Search Console/CrUX) |
| 15 | Structured data | ✅ Added | See below |
| 16 | Open Graph | ✅ Fixed | Per-page title, description, url; image from `app/opengraph-image.png` |
| 17 | Twitter cards | ✅ Fixed | `summary_large_image` with per-page text |
| 18 | Favicon | ✅ | `app/icon.png`, `app/apple-icon.png` |
| 19 | Image loading | ✅ | Lazy below the fold, `priority` on hero images, width/height set |
| 20 | Pagination | N/A | No paginated lists |
| 21 | Hreflang | N/A | English-only site for India (`lang="en"`, `og:locale en_IN`) |
| 22 | 404 page | ✅ | Real 404 status, `noindex`, link home |

## Crawler blocking: resolved, not a problem

Search Console results (checked by the account owner, 18 Dec 2026): thebubblebath.in is a verified Domain property; the sitemap was submitted on 1 Dec, last read 16 Dec with status Success and 14 pages found; the homepage is indexed (last crawled 7 Dec by Googlebot smartphone, crawl and indexing allowed, canonical https://thebubblebath.in/); a live test says "URL is available to Google" and "Page can be indexed".

The original check is kept below for reference.

```
Normal Chrome user agent           → 200
HeadlessChrome / Chrome-Lighthouse → 200 (but full headless Chrome got 403)
Googlebot user agent (spoofed)     → 403
Bingbot user agent (spoofed)       → 403
GPTBot user agent                  → 429
```

Hosts often block *fake* Googlebots while letting real ones through (they check the IP), so this is not proof of a problem. **To verify:** Search Console → URL Inspection → enter `https://thebubblebath.in/` → "Test live URL". If it fails with a 403, turn off or allow-list search engines in Hostinger hPanel's security / bot-protection settings (or ask Hostinger support).

## Structured data (JSON-LD) implemented

| Page | Types |
|---|---|
| Home | `WebSite`, `PetStore` (address, phone, hours, map link, socials, area served, offer catalogue of the 8 services; no prices) |
| About, Services, Gallery, FAQs, Contact | `BreadcrumbList` |
| FAQs | `BreadcrumbList`, `FAQPage` |
| Each service page | `BreadcrumbList`, `Service` (provider → the PetStore) |

Notes:
- All data comes from `lib/data.ts` via `lib/schema.ts`, so the address and hours live in one place.
- **No ratings or reviews in structured data.** Google does not show star ratings for reviews a business publishes about itself on its own site, and the site rule forbids prices.
- **FAQPage:** since August 2023 Google shows FAQ rich results only for well-known government and health sites, so this markup won't produce FAQ snippets for the salon. It is still valid, describes the page accurately, and helps other search engines and AI assistants.
- Validated locally: every block parses as JSON. **Still to do:** run the live URLs through Google's Rich Results Test (https://search.google.com/test/rich-results) and the Schema Markup Validator (https://validator.schema.org) after deployment.

## Performance measurements (Lighthouse 12, local production build, simulated mobile)

These are lab numbers from this computer without Hostinger's network delay, so real-world LCP will be higher.

| Page | When | Perf | LCP | TBT | CLS | SEO | A11y |
|---|---|---|---|---|---|---|---|
| Home | Before | 94 | 3.0 s | 70 ms | 0 | 100 | 100 |
| Home | After | 93 | 3.2 s | 60 ms | 0 | 100 | 100 |
| Gallery | Before | 93 | 3.1 s | 80 ms | 0 | 100 | 100 |
| Gallery | After | 90 | 3.6 s | 90 ms | 0 | 100 | 100 |
| Service page (Deshedding) | After (new) | 97 | 2.4 s | 70 ms | 0 | 100 | 100 |

Desktop (before): Home and Gallery both 100 performance, LCP 0.7 s.

The code changes in this round don't touch image loading on Home or Gallery. The final code leaves the Gallery components unchanged (the loading experiments below were reverted), so the small differences above are normal run-to-run variation.

**Gallery LCP experiment (reverted):** loading the first gallery photos straight away made mobile LCP *worse* (3.5 s, then 4.9 s with high fetch priority, against 3.1 s before), consistently over 3 runs each. The delay comes from the fade-in "reveal" animation on the first photo, not from loading. The change was reverted. A future fix is to skip the reveal animation for the first row of gallery photos.

## Biggest remaining performance wins (need approval)

1. Convert the transparent PNGs to WebP with transparency: `bubble-bath-puppy-transparent.png` (821 KB, homepage hero), `bubble-bath-dog-transparent.png` (821 KB, banner), `golden-peek-transparent.png` (407 KB), `bubble-bath-dog-leash-shadow-transparent.png` (377 KB). Expected to cut 70–80% of their size with no visible change. `shih-tzu-duck-hat.jpg` (379 KB) can also go to WebP.
2. Resize the gallery photos (most are around 1,100–1,250 px wide but displayed at about 300–400 px). The site has no image optimiser (static hosting), so smaller copies must be made at build time or by hand.
3. Skip the reveal animation for above-the-fold items.
4. In `.htaccess`, drop `immutable` for `/images/` (or use a shorter max-age) so replaced photos show up.

## Sitemap `lastmod`

Left out on purpose. Google only uses `lastmod` when it is reliably accurate. A build date would mark every page as changed on every deploy, and the CI checkout is shallow, so git dates aren't available. Google ignores `changefreq` and `priority`.
