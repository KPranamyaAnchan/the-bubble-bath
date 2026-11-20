import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/Button";
import Highlight from "@/components/Highlight";
import Icon from "@/components/Icon";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import Wave from "@/components/Wave";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Book a grooming appointment at The Bubble Bath, Whitefield, Bengaluru. Call or WhatsApp +91 99725 00708.",
};

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${site.address}`)}`;

// No design was supplied for this page; it reuses the site's components and styles.
export default function ContactPage() {
  const cards = [
    {
      icon: "phone" as const,
      title: "Call us",
      body: site.phone,
      action: { href: site.phoneHref, label: "Call now" },
    },
    {
      icon: "whatsapp" as const,
      title: "WhatsApp",
      body: "Send us your pup's name, breed and preferred day.",
      action: { href: site.whatsapp, label: "Chat on WhatsApp" },
    },
    {
      icon: "pin" as const,
      title: "Visit the salon",
      body: site.address,
      action: { href: mapsUrl, label: "Get directions" },
    },
    {
      icon: "clock" as const,
      title: "Hours",
      body: site.hours.join(" · "),
    },
  ];

  return (
    <>
      <Section
        hero
        className="overflow-hidden bg-butter pb-16 md:pb-20 lg:pb-24"
        innerClassName="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]"
        decor={
          <>
            <span aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-pink-soft lg:size-96" />
            <Wave className="text-cream" />
          </>
        }
      >
        <SectionHeading
          as="h1"
          size="display"
          eyebrow="Contact us"
          title={
            <>
              Book a <Highlight>bubble</Highlight> bath
            </>
          }
          subtitle="Call or WhatsApp us to book an appointment. We groom one pup at a time, so booking ahead guarantees your slot."
        />
        <Image
          src="/images/bubble-bath-golden-transparent.png"
          alt="Smiling Golden Retriever wearing a bright collar"
          width={1198}
          height={1923}
          priority
          sizes="(min-width: 768px) 320px, 60vw"
          className="relative mx-auto -mb-24 w-56 animate-fade-up md:-mb-28 md:w-72 lg:-mb-36 lg:w-80"
        />
      </Section>

      <Section className="bg-cream">
        <ul className="stagger grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <li key={card.title} className="reveal flex flex-col rounded-card border-2 border-line bg-butter p-5">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-sun">
                <Icon name={card.icon} className="size-[18px]" />
              </span>
              <h2 className="mt-3 text-base lg:text-lg">{card.title}</h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-body">{card.body}</p>
              {card.action && (
                <Button href={card.action.href} variant="pink" className="mt-4 self-start">
                  {card.action.label}
                </Button>
              )}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
