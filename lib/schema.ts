// Structured data (JSON-LD) that tells Google what each page is about.
// Built from lib/data.ts so the business details only live in one place.
// Never add prices, ratings or reviews here: the reviews on the site are shown as text only.
import { faqs, services, site, type Service } from "./data";
import { siteUrl } from "./siteUrl";

const businessId = `${siteUrl}/#business`;
const websiteId = `${siteUrl}/#website`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

const description =
  "Dog grooming salon and pet store in Whitefield, Bengaluru. Baths, haircuts, deshedding and medicated baths for every breed, with pet-safe products and sterilised tools.";

// The salon itself. schema.org has no "dog groomer" type, so it is a PetStore (a kind of
// LocalBusiness) whose services are listed in an offer catalogue (no prices).
export function businessSchema() {
  return {
    "@type": "PetStore",
    "@id": businessId,
    name: site.name,
    alternateName: site.short,
    description,
    url: `${siteUrl}/`,
    logo: `${siteUrl}${site.logo}`,
    image: `${siteUrl}/opengraph-image.png`,
    telephone: site.phoneIntl,
    address: { "@type": "PostalAddress", ...site.postalAddress },
    hasMap: mapLink,
    areaServed: { "@type": "Place", name: "Whitefield, Bengaluru" },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.openDays,
        opens: site.opens,
        closes: site.closes,
      },
    ],
    sameAs: [site.instagram, site.facebook],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Dog grooming services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${siteUrl}/services/${s.slug}/` },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    url: `${siteUrl}/`,
    inLanguage: "en-IN",
    publisher: { "@id": businessId },
  };
}

// "Home > Services > Deshedding" trail. Pass the pages after Home, e.g. [["Services", "/services/"]].
export function breadcrumbSchema(trail: [name: string, path: string][]) {
  const items: [string, string][] = [["Home", "/"], ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${siteUrl}${path}`,
    })),
  };
}

export function serviceSchema(service: Service) {
  return {
    "@type": "Service",
    name: service.title,
    serviceType: "Dog grooming",
    description: service.description,
    url: `${siteUrl}/services/${service.slug}/`,
    provider: { "@id": businessId },
    areaServed: { "@type": "Place", name: "Whitefield, Bengaluru" },
  };
}

export function faqSchema() {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
