# On-Page SEO Report

Date: 10 December 2026

## Titles and descriptions (implemented)

All titles end with " | The Bubble Bath" (added by the layout template), except Home, which already includes the brand.

| Page | Title (before) | Title (after) | Description (after) |
|---|---|---|---|
| Home `/` | The Bubble Bath \| Dog Grooming Salon in Whitefield, Bengaluru | Dog Grooming Salon in Whitefield, Bengaluru \| The Bubble Bath | Dog grooming salon and pet store in Whitefield, Bengaluru. Baths, haircuts, deshedding and medicated baths for every breed. Call or WhatsApp to book. |
| About | About \| The Bubble Bath | About Our Dog Grooming Salon in Whitefield | …clean, calm dog grooming salon and pet store in Whitefield, Bengaluru, open since 2022. One groomer, one dog, and no rushing a nervous pup. |
| Services | Services \| The Bubble Bath | Dog Grooming Services in Whitefield, Bengaluru | Regular and medicated baths, basic and full grooming, deshedding and oil massages for small, large and giant breeds… |
| Gallery | Gallery \| The Bubble Bath | Dog Grooming Gallery: Before and After Photos | Before and after grooming photos, fresh cuts and fluffy coats… |
| FAQs | FAQs \| The Bubble Bath | Dog Grooming FAQs: Booking, Breeds and Hygiene | How long a groom takes, which breeds we groom, what products we use and how to book… |
| Contact | Contact Us \| The Bubble Bath | Book Dog Grooming in Whitefield: Call or WhatsApp | Book a dog grooming appointment… Call or WhatsApp us on 099725 00708. Open Tuesday to Sunday. |
| Regular bath | (page was off) | Dog Bath in Whitefield, Bengaluru | Service description + "Book by call or WhatsApp at The Bubble Bath, Whitefield, Bengaluru." |
| Medicated bath | (off) | Medicated Bath for Dogs in Whitefield, Bengaluru | 〃 |
| Basic grooming | (off) | Basic Dog Grooming in Whitefield, Bengaluru | 〃 |
| Shaping of extra hair | (off) | Dog Hair Trim and Shaping in Whitefield, Bengaluru | 〃 |
| Full grooming | (off) | Full Dog Grooming and Haircut in Whitefield, Bengaluru | 〃 |
| Deshedding | (off) | Dog Deshedding in Whitefield, Bengaluru | 〃 |
| Customised services | (off) | Customised Dog Grooming in Whitefield, Bengaluru | 〃 |
| Relaxing oil massage | (off) | Oil Massage for Dogs in Whitefield, Bengaluru | 〃 |

Service titles live in `lib/data.ts` (`seoTitle`). Each page also sets matching `og:`/`twitter:` title, description and URL.

## Headings

One H1 per page, logical H2/H3 below. **Not changed:** the H1s are brand copy ("Fresh, fluffy & happy pups start here", "A little salon with a lot of love"…) and contain no search terms. The titles now carry the keywords. **Recommendation (needs approval):** add the keyword to the eyebrow or subtitle near each H1, e.g. Home subtitle "Premium dog grooming and a pet store in Whitefield, Bengaluru…". The current subtitle already says "in Whitefield", which helps.

Service page H1s are just the service name (e.g. "Deshedding"). Fine for users; the title tag adds "Dog … in Whitefield, Bengaluru".

## Images

- Every image has alt text; decorative images use `alt=""`. Alt text describes the photo (breed, accessory, setting) without keyword stuffing. No change needed.
- File names are already descriptive (`olive-bandana.webp`, `groomers-at-work.webp`).
- Width/height set on all images; lazy loading below the fold.
- Oversized files: see the Technical report (needs approval).

## URLs

Short and readable (`/services/deshedding/`). Two service slugs differ from their names: `shape-out` (Shaping of extra hair) and `customised` (Customised services). These URLs are new and not yet indexed, so they could still be renamed for free (e.g. `/services/dog-hair-trim/`). Changing them later would need 301 redirects. Left as they are; tell me if you want them renamed before launch.

## Internal linking (implemented)

- Homepage service cards now link to each service page.
- Services page cards: the title and a new "More details" link go to the service page; "Book this service" still opens the booking popup.
- Each service page links to Home, Services (breadcrumb) and all other services.
- Header and footer link to all main pages.

## Content review (recommendations, not implemented; content changes need approval)

| Page | Gap | Suggestion |
|---|---|---|
| Home | Good length and CTAs | Mention nearby areas once, naturally (ITPL, Hope Farm, Kadugodi, Brookefield) |
| About | ~150 words | Add the team (Raj and Sanchari are named in reviews), groomer experience, how the salon handles anxious or senior dogs |
| Services | Short card copy | Add who each service suits and how often to book; link to FAQs |
| Service pages | Copy was written from the service list and marked draft | Salon to check timings ("1.5 to 2 hours", "2 to 3 hours") and details; add a photo per service |
| Pet store | Not described anywhere | A short section on what the store stocks (food, treats, shampoos, accessories); real items only |
| FAQs | 7 questions | Add: grooming for puppies (minimum age, vaccinations), matted coats, ticks/fleas, aggressive or anxious dogs, payment methods, parking |
| Contact | Good | Add a landmark sentence ("near Hope Farm Signal on ITPL Road") above the map |
