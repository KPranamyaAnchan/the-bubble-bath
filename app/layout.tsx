import type { Metadata } from "next";
import { DM_Sans, Fredoka } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import BookingProvider from "@/components/booking/BookingProvider";
import { site } from "@/lib/data";
import { siteUrl } from "@/lib/siteUrl";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const description =
  "Premium dog grooming and a pet store in Whitefield, Bengaluru. Gentle hands, hygienic tools and pet-safe products.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Bubble Bath | Dog Grooming Salon in Whitefield, Bengaluru",
    template: "%s | The Bubble Bath",
  },
  description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    description,
  },
  twitter: { card: "summary_large_image" },
};

// Business details for Google (name, address, phone, hours, socials). No prices, by design.
const businessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "PetStore"],
  name: site.name,
  description,
  url: siteUrl,
  logo: `${siteUrl}${site.logo}`,
  image: `${siteUrl}/opengraph-image`,
  telephone: site.phoneHref.replace("tel:", ""), // international format, e.g. +919972500708
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "002, Max Sunflower, Balaji Eternal Bliss Block-A, 1235, Whitefield Main Rd, near Hope Forum Circle, Maithri Layout",
    addressLocality: "Whitefield, Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "20:30",
    },
  ],
  sameAs: [site.instagram, site.facebook],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fredoka.variable} ${dmSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-sun focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <BookingProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </BookingProvider>
        <ScrollReveal />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
