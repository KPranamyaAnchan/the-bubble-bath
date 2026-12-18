# SEO Completion Report

Date: 10 December 2026
Site: https://thebubblebath.in

## Summary

The site was already technically sound: HTTPS, redirects, canonicals, sitemap, real 404, alt text, Lighthouse SEO 100. This round fixed what was weak in the code: titles, share tags and structured data, plus the new service pages and llms files. The biggest remaining risks are **outside the code**: the wrong address on the Google Business Profile, a possible host block on search engine bots, and unknown index status. They all need account access.

**Deployment:** committed as 5fc0e99 and deployed to https://thebubblebath.in on 10 Dec 2026 (GitHub Actions run succeeded). All pages, the sitemap (14 URLs) and both llms files were checked live.

**Search Console (18 Dec):** thebubblebath.in is a verified Domain property; the sitemap was submitted on 1 Dec, last read 16 Dec with status Success and 14 pages found; the homepage is indexed (last crawled 7 Dec by Googlebot smartphone, crawl and indexing allowed, canonical https://thebubblebath.in/); a live test says "URL is available to Google" and "Page can be indexed". Google's indexed copy of the homepage dates from 7 Dec, before the SEO changes went live.

## Problems resolved (implemented and checked in the production build)

| Problem | Fix | Verified by |
|---|---|---|
| Inner pages had generic titles | Unique keyword titles and descriptions on all 14 pages | Checked the built HTML of each page |
| Share previews reused the homepage description; no `og:url` | `pageMetadata()` builds full OG/Twitter tags per page | Built HTML |
| Structured data only on Home, hard-coded | PetStore + WebSite on Home; BreadcrumbList on all inner pages; Service on service pages; FAQPage on FAQs; all from `lib/data.ts` | Every JSON-LD block parsed; no prices or ratings |
| No page per service | 8 service pages live, linked from Home and Services, in the sitemap | Build lists all 8; sitemap has 14 URLs; 0 broken links |
| Service hero showed placeholder images | Hero hides the photo until a real one is set | Screenshots (desktop) |
| No llms files | `/llms.txt` and `/llms-full.txt` generated from `lib/data.ts` | Present in `out/` |

## Not changed (tried and reverted)

- Loading the first gallery photos straight away made mobile LCP worse (3.5–4.9 s against 3.1 s), so it was reverted. The real cause is the fade-in animation (see Technical report).

## Files modified

| File | Change |
|---|---|
| `lib/seo.ts` (new) | Per-page metadata helper |
| `lib/schema.ts` (new) | JSON-LD builders |
| `lib/llms.ts` (new) | llms.txt / llms-full.txt text |
| `components/JsonLd.tsx` (new) | Writes JSON-LD into a page |
| `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts` (new) | Static text files at build time |
| `app/services/_service-page/` → `app/services/[slug]/` | Service pages switched on; metadata, breadcrumb, schema, no placeholder photo |
| `app/page.tsx` | Metadata; JSON-LD from `lib/schema.ts`; service cards link to pages |
| `app/about`, `services`, `gallery`, `faqs`, `contact` `/page.tsx` | Metadata + breadcrumb JSON-LD (+ FAQPage on FAQs) |
| `app/layout.tsx` | Default description updated |
| `app/sitemap.ts` | Service pages added |
| `components/ServiceCard.tsx` | Card links to its service page |
| `components/ServiceDetailCard.tsx` | Title + "More details" link to the service page |
| `lib/data.ts` | `seoTitle` per service; structured address, international phone, opening days/times |
| `CLAUDE.md` | Service pages live; SEO conventions; correct address noted |
| `SEO-Reports/*` (new) | These 9 reports |

## Measurements (Lighthouse 12, local production build, mobile)

| Page | Before | After |
|---|---|---|
| Home | Perf 94 · LCP 3.0 s · SEO 100 · A11y 100 | Perf 93 · LCP 3.2 s · SEO 100 · A11y 100 (no change to images; run variation) |
| Gallery | Perf 93 · LCP 3.1 s | Perf 90 · LCP 3.6 s (code unchanged after the revert; run variation) |
| Service page | n/a | Perf 97 · LCP 2.4 s · SEO 100 · A11y 100 |

Live-site lab scores could not be taken: the host returned 403 to headless Chrome and the public PageSpeed API quota was used up. After deploying, run https://pagespeed.web.dev/ on the live URLs.

## Status by area

| Area | Status |
|---|---|
| Google Search Console | COMPLETED: verified, sitemap read (14 pages), homepage indexed and crawlable. PENDING: check the Pages report for the other 13 URLs; request indexing for the homepage and service pages |
| GA4 | REQUIRES ACCOUNT ACCESS + APPROVAL: not installed; needs a Measurement ID and the Privacy Policy |
| Microsoft Clarity | Added 18 Dec (project zv39xzqdw2, in Harshil Gupta's Clarity account): script loads once, live domain only; tags call_click, whatsapp_click, book_open. Privacy Policy switched on and names Clarity. PENDING: IP blocking (needs the salon's and office's IPs), add the client under Team |
| Google Business Profile | REQUIRES ACCOUNT ACCESS: address must be corrected to the website's |
| Schema | COMPLETED (validate live with the Rich Results Test after deploying) |
| Sitemap | COMPLETED: 14 URLs |
| robots.txt | COMPLETED: no change needed |
| llms.txt | COMPLETED: `/llms.txt` (live after deployment) |
| llms-full.txt | COMPLETED: `/llms-full.txt` (live after deployment) |

llms.txt and llms-full.txt are an emerging convention, not a Google ranking factor. They help AI assistants describe the salon correctly. Note that the host currently returns 429 to GPTBot, so OpenAI's crawler may not be able to read them.

## Task checklist

| Task | Status |
|---|---|
| Phase 1: inspection and audit | COMPLETED |
| Phase 2: GBP audit | REQUIRES ACCOUNT ACCESS (public-data findings and checklist in Off-Page report) |
| Phase 3: Search Console | COMPLETED for setup, sitemap and homepage crawl/index checks. PENDING: Pages report, Performance data |
| Phase 4: Clarity | COMPLETED (installed with the Privacy Policy); heatmap review after 1–2 weeks of traffic |
| Phase 5: GA4 | REQUIRES ACCOUNT ACCESS (setup steps in Growth Plan) |
| Phase 6: keyword research | COMPLETED (qualitative; no verified volumes) |
| Phase 7: competitor analysis | COMPLETED (no backlink data) |
| Phase 8: titles, descriptions, internal links | COMPLETED |
| Phase 8: H1 wording, content expansion | REQUIRES APPROVAL |
| Phase 8: image compression / WebP | REQUIRES APPROVAL |
| Phase 9: technical SEO + schema | COMPLETED |
| Phase 9: crawler 403 check | COMPLETED: not a problem (live test passes) |
| Phase 9: image caching header (`immutable`) | PENDING (recommendation) |
| Phase 10: content strategy and calendar | COMPLETED (publishing requires approval) |
| Phase 11: off-page plan | COMPLETED (backlink audit needs Search Console or a paid tool) |
| Phase 12–13: llms.txt, llms-full.txt | COMPLETED |
| Phase 14: final validation (build, lint, links, schema, Lighthouse) | COMPLETED locally; live validation after deployment |
| Salon to check service-page copy and timings | PENDING |
| Commit and deploy | COMPLETED (10 Dec) |
| Privacy Policy | NOT APPLICABLE until tracking is added |
| Hreflang, pagination | NOT APPLICABLE |
