@AGENTS.md

# The Bubble Bath website

Marketing site for The Bubble Bath (TBB), a dog grooming salon and pet store in Whitefield, Bengaluru.
Design references live in `design/` (one PNG per page; `-mobile` files are the mobile version of the page with the same name). Source photos are in `design/assets/` and copied to `public/images/`.

## Rules

- **Stack:** Next.js App Router + Tailwind CSS (v4, theme tokens in `@theme` in `app/globals.css`). Keep the code simple.
- **Match the designs closely.** Check the PNG in `design/` before changing a page.
- **Fully responsive:** every page must work on mobile, tablet and desktop.
- **Reusable components:** shared pieces live in `components/` (Header, Footer, Button, SectionHeading, cards, etc.). Reuse them instead of duplicating markup. Site content (services, posts, gallery items, contact details) lives in `lib/data.ts`.
- **Theme tokens only:** use the colours, fonts, font sizes, radii and shadows defined in `app/globals.css` (e.g. `bg-butter`, `text-berry`, `font-display`, `text-h2`, `rounded-card`). Do not hard-code new hex values in components.
- **Section padding:** use the `Section` component — 80px on desktop (`lg:p-20`), 48px on tablet (`md:p-12`), 24px sides on mobile.
- Use `next/font` for fonts, `next/image` for images, `next/link` for internal navigation.
- Semantic HTML and meaningful `alt` text on every image (`alt=""` only for purely decorative images).
- **Commit after each page** with a clear message.
- **Booking is by phone or WhatsApp only (no online form).** Every "Book" button uses `components/booking/BookButton` to open the site-wide booking popup (`BookingProvider` in the layout) with "Call us" and "WhatsApp us" options. `lib/booking.ts` builds the pre-filled WhatsApp message.
- **Hosting: static export for Hostinger shared hosting (no Node.js).** `next.config.ts` uses `output: "export"`, `images.unoptimized` and `trailingSlash`. Nothing may need a server: no API routes, server actions, middleware, request-time data or runtime image generation. `npm run build` writes `out/`. GitHub Actions (`.github/workflows/deploy.yml`) builds on every push to main and copies `out/` over SSH (rsync --delete) into `domains/thebubblebath.in/public_html`, using the SSH_HOST, SSH_PORT, SSH_USER and SSH_PRIVATE_KEY secrets. The private deploy key lives only in GitHub secrets (local copy in the git-ignored `deploy-keys/`). `public/.htaccess` handles HTTPS, www → non-www, the 404 page and caching. The domain is set in `lib/siteUrl.ts` (https://thebubblebath.in).
- **Never show prices** anywhere on the site (pages, structured data, share images). Visitors book or call for pricing.
- **Privacy Policy is live** (`app/privacy`, footer link, sitemap). Update it (and its "Last updated" date) whenever what we collect or who we share it with changes.
- **Analytics: Microsoft Clarity + Google Analytics 4** (`components/Analytics.tsx`, loaded once in the layout; IDs `site.clarityId` and `site.ga4Id`). They run only on the live domain and both get the `call_click`, `whatsapp_click` and `book_open` events. The Privacy Policy names both; adding any other tracker needs a policy update first. Never give an element the id `clarity` (it would become `window.clarity` and break Clarity).
- **Service pages are live** (`app/services/[slug]`, switched on Dec 2026 for SEO): service cards on Home and Services link to them and they are in the sitemap. Their content is in `services` (incl. `seoTitle`) and `serviceDetails` in `lib/data.ts`. The hero hides its photo while `image` is still a placeholder.
- **SEO:** every page builds its metadata with `pageMetadata()` (`lib/seo.ts`) and its structured data with `lib/schema.ts` + `components/JsonLd`. `/llms.txt` and `/llms-full.txt` are generated from `lib/data.ts` (`app/llms.txt`, `app/llms-full.txt`). Audit and plans are in `SEO-Reports/`.
- **Address:** the address in `site.address` / `site.postalAddress` is the correct one. The Google Business Profile still shows an older address (`site.mapQuery`) and needs correcting by the owner.
- **Service order** (as set by the salon): Regular bath, Medicated bath, Basic grooming, Shaping of extra hair, Full grooming, Deshedding, Customised services, Relaxing oil massage.
- **Blogs are switched off** (`app/_blogs`, link commented out in `lib/data.ts`) until the posts are finalised.
