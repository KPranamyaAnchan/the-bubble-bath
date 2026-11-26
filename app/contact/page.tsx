import type { Metadata } from "next";
import Blob from "@/components/Blob";
import ContactBookingForm from "@/components/booking/ContactBookingForm";
import Highlight from "@/components/Highlight";
import Icon from "@/components/Icon";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Book a grooming appointment at The Bubble Bath, Whitefield, Bengaluru. Call or WhatsApp +91 99725 00708.",
};

const place = `${site.name}, ${site.address}`;
const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(place)}&z=16&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

const details = [
  { icon: "phone" as const, content: <a href={site.phoneHref} className="hover:text-berry">{site.phone}</a> },
  {
    icon: "pin" as const,
    content: (
      <a href={mapLink} target="_blank" rel="noopener noreferrer" className="hover:text-berry">
        {site.address}
      </a>
    ),
  },
  { icon: "clock" as const, content: site.hours.join(" · ") },
];

export default function ContactPage() {
  return (
    <Section
      hero
      className="overflow-hidden bg-butter"
      innerClassName="grid items-start gap-10 lg:grid-cols-2 lg:gap-14"
      decor={<Blob shape="round" className="-bottom-24 -left-28 size-72 bg-pink-soft lg:size-96" />}
    >
      {/* Contact details + map */}
      <div className="animate-fade-up">
        <SectionHeading
          as="h1"
          size="h1"
          eyebrow="Contact & booking"
          title={
            <>
              Let&apos;s book a <Highlight>bubble</Highlight> bath
            </>
          }
        />
        <ul className="mt-6 space-y-3">
          {details.map((d) => (
            <li key={d.icon} className="flex items-center gap-3 text-[15px] lg:text-base">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-sun">
                <Icon name={d.icon} className="size-[18px]" />
              </span>
              <span>{d.content}</span>
            </li>
          ))}
        </ul>
        <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-card border-2 border-pink-soft bg-placeholder">
          <iframe
            src={mapEmbed}
            title="Map showing The Bubble Bath in Whitefield, Bengaluru"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        </div>
      </div>

      {/* Booking form */}
      <div className="relative animate-fade-up [animation-delay:150ms]">
        <Icon name="paw" className="absolute -right-3 -top-5 z-10 size-10 animate-float text-pink" />
        <div className="rounded-panel bg-white p-6 shadow-card md:p-8">
          <h2 className="mb-6 text-2xl lg:text-[1.75rem]">Request an appointment</h2>
          <ContactBookingForm />
        </div>
      </div>
    </Section>
  );
}
