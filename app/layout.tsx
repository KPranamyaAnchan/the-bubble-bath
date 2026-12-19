import type { Metadata } from "next";
import { DM_Sans, Fredoka } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import BookingProvider from "@/components/booking/BookingProvider";
import Analytics from "@/components/Analytics";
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
  "Dog grooming salon and pet store in Whitefield, Bengaluru. Gentle hands, sterilised tools and pet-safe products for every breed.";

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

// Each page sets its own title, description and share tags with pageMetadata() (lib/seo.ts).
// Structured data: business + website on the homepage; breadcrumbs, services and FAQs on their
// pages (lib/schema.ts).

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${fredoka.variable} ${dmSans.variable}`}>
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
        <Analytics />
      </body>
    </html>
  );
}
