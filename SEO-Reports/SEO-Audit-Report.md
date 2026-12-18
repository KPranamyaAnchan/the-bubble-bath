# SEO Audit Report: The Bubble Bath (thebubblebath.in)

Audit date: 10 December 2026
Site: https://thebubblebath.in, a dog grooming salon and pet store in Whitefield, Bengaluru
Stack: Next.js 16 (App Router) static export, Tailwind CSS v4, hosted on Hostinger shared hosting (Apache)

## How this audit was done

- Read the whole codebase (pages, components, `lib/data.ts`, sitemap, robots, `.htaccess`).
- Built the site (`npm run build`) and inspected the HTML of every page.
- Checked the live site with `curl`: status codes, redirects, robots.txt, sitemap.
- Ran Lighthouse 12 on the local production build. The live host returned 403 to headless Chrome and the public PageSpeed Insights quota was used up, so live lab scores could not be taken.
- Web searches for the brand, competitors and Google documentation.

Not available: Google Search Console, Google Analytics, Microsoft Clarity, Google Business Profile, or any paid keyword/backlink tool. Nothing in these reports is presented as data from those tools.

## Initial condition (before changes)

| Area | Finding |
|---|---|
| Pages | 6 live: Home, About, Services, Gallery, FAQs, Contact. Blogs, Privacy and 8 service pages switched off |
| HTTPS / redirects | Correct: http → https, www → non-www, `/about` → `/about/` (all 301) |
| Canonicals | Correct on every page |
| robots.txt / sitemap | Present and valid; sitemap lists 6 pages, no service pages |
| 404 | Real 404 status, `noindex` |
| Headings | One H1 per page |
| Image alt text | On every image; decorative images use `alt=""` |
| Titles | Only Home had a keyword title; others were "About \| The Bubble Bath" etc. |
| Share tags | Every inner page reused the homepage description; no `og:url` |
| Structured data | Homepage only (WebSite + PetStore), address hard-coded |
| Analytics | None (no GA4, Clarity or Search Console tag) |
| Lighthouse (local, mobile, Home) | Performance 94, Accessibility 100, Best practices 96, SEO 100; LCP 3.0 s; CLS 0 |

## Findings by priority

### Critical
1. **Address mismatch (NAP).** Website: "Max Sunflower, B 004, Ground Floor, 1235 ITPL Road, near Hope Farm Signal". Google Business Profile and directories: "002, Max Sunflower, Balaji Eternal Bliss Block-A, 1235, Whitefield Main Rd, near Hope Forum Circle". **Confirmed: the website address is correct.** The Google Business Profile and directory listings must be corrected. *Requires account access.*
2. ~~**Possible crawler blocking by the host.**~~ **Resolved, not a problem (18 Dec):** Search Console's live test says the homepage is available to Google and can be indexed. The 403 only affects fake bots. Original finding: Requests with a Googlebot or Bingbot user agent get HTTP 403; GPTBot gets 429; normal browsers get 200. This is probably Hostinger's bot protection rejecting *spoofed* bots (from non-Google IPs), but it must be confirmed with Search Console → URL Inspection → "Test live URL". *Requires account access.*
3. **Indexing unknown.** A web search for the domain returned no pages from thebubblebath.in, while a third-party directory page ranks for the brand name. **Update (18 Dec):** the homepage is indexed. Index status of the other 13 pages still needs checking in the Search Console Pages report.

Search Console results (checked by the account owner, 18 Dec 2026): thebubblebath.in is a verified Domain property; the sitemap was submitted on 1 Dec, last read 16 Dec with status Success and 14 pages found; the homepage is indexed (last crawled 7 Dec by Googlebot smartphone, crawl and indexing allowed, canonical https://thebubblebath.in/); a live test says "URL is available to Google" and "Page can be indexed".

### High
4. Inner page titles had no search terms. **Fixed.**
5. Heavy images: hero PNG 821 KB, banner dog PNG 821 KB, two more PNGs at 377–407 KB. Lighthouse estimates ~770 KB savings on the mobile homepage. **Not approved this round.**
6. No dedicated pages for individual services. **Fixed: 8 service pages switched on.**
7. No analytics or Search Console verification. **Pending IDs and Privacy Policy approval.**

### Medium
8. Duplicate share descriptions and missing `og:url`. **Fixed.**
9. Structured data only on Home, hard-coded. **Fixed.**
10. Thin content (About ~150 words; nothing about the pet store's products or nearby areas). **Recommendation; content work not approved this round.**
11. Gallery mobile LCP (3.1 s) is caused by the fade-in reveal animation on the first photo, not by image loading (tested; see Technical report).
12. `.htaccess` caches `/images/*` for a year as "immutable", but these file names are not fingerprinted: a replaced photo with the same name stays stale for returning visitors. **Recommendation.**

### Low
13. Sitemap has no `lastmod` dates (left out on purpose; see Technical report).
14. Footer column titles are H2s on every page (harmless).
15. No `llms.txt` / `llms-full.txt`. **Fixed.**
16. `npm audit` reports 1 critical and 1 low warning in dependencies (not SEO-related; review separately).

### Already correct
HTTPS, redirects, canonicals, robots.txt, sitemap, real 404, one H1 per page, alt text, CLS 0, self-hosted fonts, reviews in server HTML, no prices anywhere, Lighthouse SEO 100 and Accessibility 100.
