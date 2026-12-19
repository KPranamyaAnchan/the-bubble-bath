// Structured data (JSON-LD) that tells Google what each page is about.
// Built from lib/data.ts so the business details only live in one place.
// Never add prices, ratings or reviews here: the reviews on the site are shown as text only.
import { faqs, services, site, type Service } from "./data";
import { siteUrl } from "./siteUrl";

const businessId = `${siteUrl}/#business`;
const websiteId = `${siteUrl}/#website`;
const img = (path: string) => `${siteUrl}${path}`;
const area = [
  { "@type": "Place", name: "Whitefield, Bengaluru" },
  { "@type": "City", name: "Bengaluru" },
];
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
    slogan: site.tagline,
    foundingDate: "2022", // "opened in Whitefield" on the About page
    url: `${siteUrl}/`,
    logo: img(site.logo),
    // Real photos of the salon, all shown on the site
    image: [
      img("/opengraph-image.png"),
      img("/images/groomers-at-work.webp"),
      img("/images/salon-dog-painting.webp"),
      img("/images/shih-tzu-grooming-tools.webp"),
    ],
    telephone: site.phoneIntl,
    contactPoint: { "@type": "ContactPoint", telephone: site.phoneIntl, contactType: "reservations" },
    address: { "@type": "PostalAddress", ...site.postalAddress },
    hasMap: mapLink,
    areaServed: area,
    knowsAbout: ["Dog grooming", "Dog bathing", "Dog deshedding", "Medicated baths for dogs", "Dog haircuts"],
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

// The page itself (AboutPage, ContactPage, CollectionPage…), tied to the website and the salon.
// mainEntity: the thing the page is about, e.g. a service's "@id".
export function webPageSchema(type: string, path: string, name: string, mainEntity?: string) {
  return {
    "@type": type,
    "@id": `${siteUrl}${path}#webpage`,
    url: `${siteUrl}${path}`,
    name,
    inLanguage: "en-IN",
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
    ...(mainEntity ? { mainEntity: { "@id": mainEntity } } : {}),
  };
}

export const serviceId = (service: Service) => `${siteUrl}/services/${service.slug}/#service`;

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
    "@id": serviceId(service),
    name: service.title,
    serviceType: "Dog grooming",
    description: service.description,
    url: `${siteUrl}/services/${service.slug}/`,
    provider: { "@id": businessId },
    areaServed: area,
  };
}

export function faqSchema() {
  return {
    "@type": "FAQPage",
    "@id": `${siteUrl}/faqs/#webpage`,
    url: `${siteUrl}/faqs/`,
    name: "Dog grooming FAQs",
    inLanguage: "en-IN",
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
