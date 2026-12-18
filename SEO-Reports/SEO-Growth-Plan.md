# SEO Growth Plan: next 3 months

Date: 10 December 2026
No ranking position or traffic number can be promised. This plan puts the most likely wins first. Search Console has no data yet, so "positions 5–20" and "high impressions, low CTR" work starts in month 2.

## Month 1 (December–early January): foundation

| Task | Owner | Status |
|---|---|---|
| Deploy this round's SEO changes | Dev | Completed 10 Dec |
| Verify the domain in Google Search Console | Account owner | Already done (Domain property) |
| URL Inspection → "Test live URL" on `/` | Account owner | Completed 18 Dec: available to Google, can be indexed |
| Submit `https://thebubblebath.in/sitemap.xml` | Account owner | Done 1 Dec; read 16 Dec, 14 pages found |
| Pages report: list any of the 14 URLs that aren't indexed, and why | Account owner | Pending |
| Request indexing for Home (last crawled 7 Dec, before the SEO changes) and the 8 service pages | Account owner | Pending |
| Correct the Google Business Profile address; set the website link and categories | GBP owner | Requires account access |
| Bing Webmaster Tools: import from Search Console | Account owner | Requires account access |
| Convert the 4 large PNGs to WebP | Dev | Requires approval |
| Salon checks service-page copy | Salon | Pending |
| GA4 + Clarity, together with the Privacy Policy | Dev + salon | Requires IDs and approval |

## Month 2 (January–February): content and authority

- Turn the blog on with the finished article, then add one post a week (see Content Strategy).
- Expand About and FAQs with salon facts.
- Correct the NAP on directories; add Bing Places and Apple Business Connect.
- Start partnerships (vets, boarding, trainers) and one community activity.
- Review request routine at the counter (QR code to the Google review form).
- First Search Console review: which queries show impressions, and which pages are indexed.

## Month 3 (February–March): measure and improve

- Search Console Performance report, last 28 days:
  - Queries at positions 5–20: improve the page that ranks (title, a short section answering the query, internal links).
  - Pages with many impressions and CTR below ~2%: rewrite the title and description.
- Check Core Web Vitals in Search Console (needs enough traffic for field data).
- GA4 (if set up): which pages lead to WhatsApp/phone clicks; improve the ones that don't.
- Clarity (if set up): rage clicks and dead clicks on mobile, e.g. people tapping service cards or photos expecting something.
- Plan the next quarter from real query data.

## How to set up tracking later

**GA4:** create a GA4 property for `https://thebubblebath.in` → Data stream → copy the Measurement ID (`G-XXXXXXX`). Send it to the developer. Conversions worth tracking: clicks on `tel:` links, WhatsApp links and the booking popup's buttons.
**Clarity:** https://clarity.microsoft.com → New project → copy the Project ID. Mask sensitive content (on by default).
**Both:** switch on the Privacy Policy (`app/_privacy`) first and update it to name GA4 and Clarity, in line with India's DPDP Act.
**Search Console:** verify by DNS (Domain property) in Hostinger's DNS zone editor, so no code change is needed.
