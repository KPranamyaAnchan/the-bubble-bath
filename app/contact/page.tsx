import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import Blob from "@/components/Blob";
import Bubble from "@/components/Bubble";
import Button, { buttonClasses } from "@/components/Button";
import Highlight from "@/components/Highlight";
import Icon from "@/components/Icon";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import Wave from "@/components/Wave";
import { whatsappBookingLink } from "@/lib/booking";
import { site } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Book Dog Grooming in Whitefield: Call or WhatsApp",
  description:
    `Book a dog grooming appointment at The Bubble Bath, Whitefield, Bengaluru. Call or WhatsApp us on ${site.phone}. Open Tuesday to Sunday.`,
  path: "/contact/",
});

const place = site.mapQuery;
const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(place)}&z=16&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

const steps = [
  { title: "Reach out", text: `Call or WhatsApp us on ${site.phone}.` },
  { title: "Tell us about your pup", text: "Name, breed, size and the service you'd like." },
  { title: "Get your slot", text: "We confirm a time that works. Remember, we're closed on Mondays." },
];

const info = [
  { icon: "clock" as const, title: "Opening hours", lines: site.hours },
  { icon: "pin" as const, title: "Visit us", lines: [site.address] },
  // Removed for now (uncomment to bring back):
  // { icon: "parking" as const, title: "Free parking", lines: ["Available on-site"] },
  // { icon: "card" as const, title: "Easy payments", lines: ["Credit & debit cards, NFC mobile payments"] },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([["Contact Us", "/contact/"]]), webPageSchema("ContactPage", "/contact/", "Contact and booking")]} />
      {/* Hero: call or WhatsApp */}
      <Section
        hero
        className="overflow-hidden bg-butter pb-16 md:pb-20 lg:pb-24"
        decor={
          <>
            <Bubble className="right-[6%] top-6 hidden size-36 md:block lg:size-40" />
            <Wave className="text-cream" />
          </>
        }
      >
        <div className="animate-fade-up">
          <SectionHeading
            as="h1"
            size="h1"
            align="center"
            title={
              <>
                Book with a <Highlight>call</Highlight> or a quick message
              </>
            }
            subtitle="Just call or WhatsApp us and we'll find a slot that suits your pup."
          />
        </div>

        <div className="relative z-10 mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
          <article className="reveal flex flex-col rounded-panel bg-white p-6 shadow-card md:p-8">
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-sun">
              <Icon name="phone" className="size-5" />
            </span>
            <p className="mt-5 text-eyebrow uppercase text-berry">Call us</p>
            <h2 className="mt-1 text-2xl lg:text-[1.75rem]">{site.phone}</h2>
            <p className="mt-2 flex-1 text-sm text-body lg:text-[15px]">
              Talk to us directly to book, reschedule or ask anything.
            </p>
            <Button href={site.phoneHref} variant="outline" className="mt-5 self-start">
              <Icon name="phone" className="size-4" /> Call now
            </Button>
          </article>

          <article className="reveal relative flex flex-col overflow-hidden rounded-panel bg-pink p-6 shadow-card md:p-8">
            <span aria-hidden className="absolute -right-10 -top-10 size-36 rounded-full border-2 border-white/70" />
            <span className="relative inline-flex size-12 items-center justify-center rounded-full bg-sun">
              <Icon name="whatsapp" className="size-5" />
            </span>
            <p className="relative mt-5 text-eyebrow uppercase text-ink">WhatsApp us</p>
            <h2 className="relative mt-1 text-2xl lg:text-[1.75rem]">Message to book</h2>
            <p className="relative mt-2 flex-1 text-sm text-ink/80 lg:text-[15px]">
              Send your pup&apos;s name, breed, service and a preferred day. We&apos;ll reply with a slot.
            </p>
            <a
              href={whatsappBookingLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ className: "relative mt-5 self-start" })}
            >
              <Icon name="whatsapp" className="size-4" /> Open WhatsApp
            </a>
          </article>
        </div>
      </Section>

      {/* How booking works + map */}
      <Section className="overflow-hidden bg-butter">
        <SectionHeading eyebrow="How booking works" title="Three easy steps" />

        {/* Below the heading: steps + info on the left; on desktop the map starts level with
            "Reach out" and ends level with the bottom of the info card. */}
        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <ol className="stagger space-y-5">
            {steps.map((s, i) => (
              <li key={s.title} className="reveal flex gap-4">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-pink bg-white font-display text-sm font-semibold">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base lg:text-lg">{s.title}</h3>
                  <p className="mt-0.5 text-sm text-body">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <ul className="reveal mt-8 space-y-5 rounded-panel bg-white p-6 md:p-8">
            {info.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-sun">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="text-base">{item.title}</h3>
                  {item.lines.map((line) => (
                    <p key={line} className="text-sm leading-relaxed text-body">
                      {line}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* "Get directions" sits on the map so it doesn't add height. */}
        <div className="reveal relative h-80 lg:h-auto">
          <Blob shape="bean" className="-bottom-4 -right-4 left-10 top-10 bg-pink-soft" />
          <div className="relative h-full overflow-hidden rounded-panel border-2 border-pink-soft bg-placeholder">
            <iframe
              src={mapEmbed}
              title="Map showing The Bubble Bath in Whitefield, Bengaluru"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
            />
            <Button href={mapLink} size="sm" className="absolute bottom-4 left-4 shadow-card">
              <Icon name="pin" className="size-3.5" /> Get directions
            </Button>
          </div>
        </div>
        </div>
      </Section>
    </>
  );
}
