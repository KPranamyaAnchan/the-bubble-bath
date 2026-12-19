// Plain-text summaries of the site for AI assistants (served at /llms.txt and /llms-full.txt).
// Built from lib/data.ts so they stay in step with the website. No prices, by design.
import { faqs, navLinks, serviceDetails, services, site } from "./data";
import { siteUrl } from "./siteUrl";

const pageNotes: Record<string, string> = {
  "/": "Overview of the salon, services, hygiene promise and customer reviews",
  "/about": "Our story, how a grooming visit works, step by step",
  "/services": "All grooming services in one place",
  "/gallery": "Photos of groomed dogs, before and after grooms, and the salon",
  "/faqs": "Answers to common questions about booking, breeds, products and hygiene",
  "/contact": "How to book (call or WhatsApp), opening hours, address and map",
};

// Build date, so readers can tell how current the file is.
const generated = new Date().toISOString().slice(0, 10);

const url = (path: string) => `${siteUrl}${path === "/" ? "/" : `${path}/`}`;

function header() {
  return `# ${site.name}

> ${site.name} (${site.short}) is a dog grooming salon and pet store in Whitefield, Bengaluru, Karnataka, India. It grooms small, large and giant breeds one dog at a time, with pet-safe products and tools sterilised after every groom.

- Address: ${site.address}
- Phone: ${site.phone} (${site.phoneIntl})
- WhatsApp: ${site.whatsapp}
- Opening hours: ${site.hours.join("; ")}
- Booking: by phone call or WhatsApp only (there is no online booking form). Call or message for pricing; prices are not published on the website.
- Instagram: ${site.instagram}
- Facebook: ${site.facebook}

## Identity

- Official name: ${site.name} (short form: ${site.short})
- Category: dog grooming salon (pet groomer) with a pet store
- Location: Whitefield, Bengaluru, Karnataka, India. Grooming is done at the salon.
- Official website: ${siteUrl}/ (the only website of this business)
- Opened: 2022
- Not to be confused with bubble bath products or brands, or with businesses of a similar name in other cities or countries.`;
}

function quickAnswers() {
  const basic = services.find((s) => s.slug === "basic-grooming");
  const full = services.find((s) => s.slug === "full-grooming");
  return `## Quick answers

- **Where can I get my dog groomed in Whitefield, Bengaluru?** ${site.name} is a dog grooming salon at ${site.address}. See [Contact](${url("/contact")}).
- **What services does ${site.name} offer?** ${services.map((s) => s.title).join(", ")}. See [Services](${url("/services")}).
- **How do I book?** Call or WhatsApp ${site.phone}. Share your dog's name, breed and size, the service and a preferred time.
- **What are the opening hours?** ${site.hours.join("; ")}.
- **How much does grooming cost?** Prices are not published online. Call or WhatsApp for a quote.
- **What is the difference between basic and full grooming?** Basic grooming: ${basic?.short} Full grooming: ${full?.short}
- **Which dogs do you groom?** Small, large and giant breeds, one dog at a time.`;
}

function pages() {
  return `## Pages

${navLinks.map((l) => `- [${l.label}](${url(l.href)}): ${pageNotes[l.href] ?? ""}`).join("\n")}
- [Privacy Policy](${url("/privacy")}): what data the salon and website collect, and your rights`;
}

export function llmsTxt() {
  return `${header()}

${quickAnswers()}

${pages()}

## Services

${services.map((s) => `- [${s.title}](${url(`/services/${s.slug}`)}): ${s.short}`).join("\n")}

## Optional

- [Full text version](${siteUrl}/llms-full.txt): services in detail, FAQs and visit information

Generated from the website on ${generated}.
`;
}

export function llmsFullTxt() {
  const serviceSections = services
    .map((s) => {
      const d = serviceDetails[s.slug];
      const parts = [`### ${s.title}`, "", `Page: ${url(`/services/${s.slug}`)}`, "", s.description];
      if (d) {
        parts.push(
          "",
          "What's included:",
          ...d.steps.map((step, i) => `${i + 1}. ${step.title}: ${step.text}`),
          "",
          "Best for:",
          ...d.bestFor.map((b) => `- ${b}`),
          "",
          "Before your visit:",
          ...d.prep.map((p) => `- ${p}`),
        );
      }
      return parts.join("\n");
    })
    .join("\n\n");

  return `${header()}

${quickAnswers()}

## About

${site.name} opened in Whitefield in 2022 and has groomed more than 3,000 dogs. It was started by pet lovers who wanted Whitefield to have a grooming space that is clean, calm and caring, and it has a pet store so everything a dog needs is in one place. The salon believes grooming is healthcare, not just looks: a clean coat, trimmed nails and clean ears keep dogs comfortable, and nervous dogs are never rushed.

### How a visit works

1. Meet and settle: we say hello, check the coat and skin, and let the dog sniff around before we start.
2. Bath and groom: one groomer, one dog, with pet-safe products, sterilised tools and as many breaks as needed.
3. Check and finish: a look for ticks, skin irritation or matting, then the final fluff and brush.
4. Happy pick-up: we share how it went and anything we noticed.

### Hygiene promise

- Tools sterilised after every groom
- Grooming tables sanitised between dogs
- Fresh, clean towels for each dog
- Gentle, pet-safe products only
- Clean, well-ventilated salon

## Services

${serviceSections}

## Frequently asked questions

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## How to book

1. Call or WhatsApp ${site.phone}.
2. Share your dog's name, breed and size, and the service you'd like.
3. We confirm a time that works. The salon is closed on Mondays.

${pages()}

Generated from the website on ${generated}.
`;
}
