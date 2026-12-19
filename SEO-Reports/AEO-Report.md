# AEO Report: thebubblebath.in

Date: 19 December 2026
Goal: make The Bubble Bath easy for answer engines (Google AI Overviews / AI Mode, Gemini, ChatGPT search, Perplexity, Copilot) to identify, understand and cite as a dog grooming salon in Whitefield, Bengaluru. No ranking, citation or recommendation can be guaranteed.

## A. Audit (starting point)

Most of the groundwork came from the SEO round on 10 Dec (see `SEO-Completion-Report.md`).

**Business, as verified from the website and `lib/data.ts`:** The Bubble Bath (TBB), dog grooming salon and pet store, Max Sunflower, B 004, Ground Floor, 1235 ITPL Road, near Hope Farm Signal, Whitefield, Bengaluru 560066. Phone/WhatsApp 099725 00708. Tue–Sun 9 AM–8:30 PM, closed Monday. Dogs of all sizes, one at a time. Booking by phone or WhatsApp only; prices not published. Opened 2022. 8 services. Instagram and Facebook profiles.

**Strengths:**
- All content is in the server HTML (no JavaScript needed to read it).
- One URL per service, each with a keyword title.
- Business, breadcrumb, service and FAQ structured data; llms.txt and llms-full.txt.
- Accurate, specific service descriptions (steps, "best for", preparation).
- 19 real Google reviews shown as text.
- Search Console: homepage indexed, sitemap read.

**Gaps found:**

| Area | Finding |
|---|---|
| Entity | Structured data lacked founding year, real salon photos, a booking contact, topics, and page-level entities linking each page to the business |
| Disambiguation | A web search for the domain returned bubble bath *product* shops; llms files didn't say what the business is *not* |
| Language | Pages declared `lang="en"` rather than `en-IN` |
| Images | No image sitemap; gallery photos not listed for image search |
| llms files | No direct question → answer section; Privacy page missing |
| Crawlers | Host returns 403 to spoofed Googlebot, Bingbot and Applebot and 429 to GPTBot (see section C) |
| Content | FAQs cover 7 questions; common pre-booking questions (prep, basic vs full, puppies, matting, parking, payment) not answered on the FAQ page |
| Location | No verified map coordinates; Google Business Profile still shows an old address |
| Indexing | 9 of 15 pages "Discovered – currently not indexed" (new; requests queued) |

## B. Completed work (no visible change)

| File | Change |
|---|---|
| `lib/schema.ts` | PetStore gains `foundingDate` 2022, 4 real salon `image`s, `slogan`, reservations `contactPoint`, `areaServed` Whitefield + Bengaluru, `knowsAbout`. New `webPageSchema()`; Service gets an `@id`; FAQPage gets url/isPartOf/about |
| `app/page.tsx` | + WebPage |
| `app/about/page.tsx` | + AboutPage |
| `app/services/page.tsx`, `app/gallery/page.tsx` | + CollectionPage |
| `app/contact/page.tsx` | + ContactPage |
| `app/privacy/page.tsx` | + WebPage |
| `app/services/[slug]/page.tsx` | + WebPage whose `mainEntity` is the Service |
| `app/sitemap.ts` | Image sitemap: 36 real photos on Home, About and Gallery |
| `lib/llms.ts` | llms.txt and llms-full.txt gain an **Identity** section (category, official site, opened 2022, "not to be confused with bubble bath products…"), a **Quick answers** section (where, what services, how to book, hours, prices, basic vs full, which dogs), the Privacy page, and the generation date |
| `app/layout.tsx` | `<html lang="en-IN">` |

Every page's structured data now connects: Page → isPartOf WebSite → publisher PetStore; Page → about PetStore; service page → mainEntity Service → provider PetStore.

Not changed, on purpose: `priceRange` (site rule: no prices), ratings/reviews in schema (Google ignores self-published reviews for local businesses), `geo` coordinates (not verified), robots.txt (decision needed, see D).

## C. Validation

| Check | Result |
|---|---|
| `npm run build`, ESLint | Pass |
| JSON-LD on all 15 pages | All blocks parse; no duplicate `@id`s; no price, rating or review fields |
| Image sitemap | 15 URLs, 36 images, image namespace present, every image file exists |
| Internal links | 19 checked, 0 broken |
| Visible content | Text **and** CSS classes identical to the live site on Home, About, Services, a service page, Gallery, FAQs and Contact (built HTML compared with live HTML). Privacy differs only by the pending Google Analytics wording |
| Canonicals, robots.txt, llms files | Unchanged URLs; files generated |
| Google Rich Results Test / Schema Markup Validator | **Not run by me**: they need the changes deployed. Run on `/`, `/services/deshedding/` and `/faqs/` after deploying |

**Crawler access (spoofed user agents from this computer, 19 Dec):**

| Crawler | Homepage | llms.txt |
|---|---|---|
| Googlebot | 403 | 403 |
| Bingbot | 403 | 403 |
| Applebot | 403 | 200 |
| GPTBot (training) | 429 | 200 |
| OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, ClaudeBot | 200 | 200 |
| Normal browser | 200 | 200 |

Hostinger's bot protection probably blocks bots whose IP doesn't match their name, so spoofed tests can't prove real bots are blocked. Real Googlebot is confirmed fine (Search Console live test). **Bingbot matters for AEO** (Bing's index feeds Copilot and parts of ChatGPT search) and needs checking in Bing Webmaster Tools.

## D. Pending: needs approval or account access

### 1. FAQ additions (visible change: needs approval)

Answers marked ✅ use only what the site already says. Answers marked ❓ need the salon's facts.

| # | Question | Draft answer |
|---|---|---|
| 1 | What's the difference between basic and full grooming? ✅ | Basic grooming is a bath and blow dry plus nail clip and file, ear cleaning, teeth brushing, paw care and hygiene trims. Full grooming is all of that plus a complete body and face haircut, styled to your dog's breed or your preference. |
| 2 | What's included in a regular bath? ✅ | A gentle bath and conditioning with pet-safe products, a full blow dry and a coat brush-out. |
| 3 | How should I prepare my dog for grooming? ✅ | Take them for a short walk before the visit, tell us about any skin allergies or sensitivities, and bring a favourite treat. For a haircut, a photo of the style you like helps. |
| 4 | How much does grooming cost? ✅ | We don't publish prices online. Call or WhatsApp us on 099725 00708 with your dog's breed and size and the service you'd like, and we'll tell you. |
| 5 | Do you check for ticks and skin problems? ✅ | Yes. We check for ticks, skin irritation and matting during every groom and tell you what we find. Grooming is not a substitute for a vet: see your vet for skin conditions. |
| 6 | How often should my dog be groomed? ❓ | Salon's own guidance by coat type |
| 7 | Do you groom puppies? Minimum age and vaccinations? ❓ | |
| 8 | What if my dog's coat is badly matted? ❓ | |
| 9 | Do you groom cats? ❓ | |
| 10 | Is there parking? Which payment methods? ❓ | Parking and card/UPI lines were removed from the Contact page earlier, so these need confirming |

FAQPage structured data updates automatically from `lib/data.ts`. Google only shows FAQ rich results for government and health sites, but answer engines do read FAQs.

### 2. Internal links (visible change: needs approval)
- On each service page, add a small "Questions? Read our FAQs" link under "Before your visit".
- In FAQ answers, link service names to their pages (e.g. "full grooming" → `/services/full-grooming/`).

### 3. AI crawler policy (decision)
robots.txt currently allows every crawler. Options:
- **Keep allowing all (recommended for a local business):** answer engines can both cite and learn about the salon.
- **Block training-only crawlers** (`GPTBot`, `Google-Extended`, `CCBot`, `Applebot-Extended`) while keeping search crawlers (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Googlebot`, `Bingbot`). Content then isn't used for model training but can still be cited in search answers.

### 4. External accounts
| Task | Why |
|---|---|
| Google Business Profile: correct address, category "Pet groomer", website link, services, photos | AI Overviews and Gemini rely heavily on it for local answers |
| Map coordinates: after fixing the GBP pin, send latitude/longitude | Adds `geo` to the business data |
| **Bing Webmaster Tools**: import from Search Console, submit sitemap, URL Inspection → "Live URL" | Confirms real Bingbot isn't blocked (the 403 above); Bing feeds Copilot and ChatGPT search |
| Bing Places for Business | Copilot local answers |
| Apple Business Connect | Siri/Apple Maps; Applebot also got 403 in the spoofed test |
| Hostinger: if Bing Webmaster Tools shows blocking, allow-list Bingbot/Applebot in bot protection | |
| Directories (yourpetgroomer.in has the old address; Justdial, Sulekha) | Consistent name, address and phone everywhere |
| Request indexing for the 8 service pages in Search Console | Queued for after the daily quota resets |

### 5. Deployment
Committed locally, not deployed. `main` also has the unpushed Google Analytics commit, whose Privacy Policy wording names Google Analytics. Deploy both together once the GA4 Measurement ID and wording are approved, or ask to deploy the AEO work on its own first.

## E. Website protection

- **Frontend design:** not changed. Visible text and every CSS class match the live site on 7 pages; the only markup change is `lang="en-IN"`.
- **Backend / architecture:** not changed (static site; added only build-time structured data, sitemap images and text files).
- **Booking and contact:** not changed (BookButton, booking popup, call/WhatsApp links untouched; the link checks pass).
- **Navigation:** not changed.
- **Dependencies:** none added to the project. Test tooling (Lighthouse, Puppeteer) ran from a temporary folder outside the project.
- **Not verified in a browser this round:** the visual appearance itself. Text and classes are identical, so no visual change is expected.
