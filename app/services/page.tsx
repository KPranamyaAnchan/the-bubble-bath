import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
// import Image from "next/image"; // used by the commented-out "Care beyond the coat" photo
import Blob from "@/components/Blob";
import Highlight from "@/components/Highlight";
import Icon from "@/components/Icon";
import IconCircle from "@/components/IconCircle";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import ServiceDetailCard from "@/components/ServiceDetailCard";
import Wave from "@/components/Wave";
import { services, type IconName } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Dog Grooming Services in Whitefield, Bengaluru",
  description:
    "Regular and medicated baths, basic and full grooming, deshedding and oil massages for small, large and giant breeds at our Whitefield, Bengaluru salon.",
  path: "/services/",
});

// Used by the commented-out "One-on-one sessions" / "Cuts for every age" points below.
// const approach: { title: string; text: string; icon: IconName }[] = [
//   {
//     title: "One-on-one sessions",
//     text: "Stress-free grooming with one dog at a time, so every pup gets our full attention.",
//     icon: "paw",
//   },
//   {
//     title: "Cuts for every age",
//     text: "Full grooming, bath and blow-dry, breed-specific styling, and comfort cuts for puppies and seniors.",
//     icon: "scissors",
//   },
// ];

const care: { title: string; text: string; icon: IconName }[] = [
  { title: "Gentle care", text: "Skin-soothing natural shampoos, ear and eye cleaning, and nail care.", icon: "bowl" },
  {
    title: "Early health checks",
    text: "We check for ticks, skin irritation and matting during every groom, and let you know what we find.",
    icon: "sparkle",
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([["Services", "/services/"]]), webPageSchema("CollectionPage", "/services/", "Dog grooming services")]} />
      {/* Hero */}
      <Section
        hero
        className="overflow-hidden bg-butter pb-16 md:pb-20 lg:pb-24"
        decor={
          <>
            <Blob shape="bean" className="-left-24 bottom-0 h-56 w-56 bg-pink-soft md:h-72 md:w-72 lg:h-80 lg:w-80" />
            <Icon name="bone" className="absolute right-[8%] top-16 size-10 rotate-[30deg] animate-float fill-current text-pink" />
            <span aria-hidden className="absolute right-[12%] top-1/2 size-5 rounded-full bg-sun" />
            <Wave className="text-cream" />
          </>
        }
      >
        <SectionHeading
          as="h1"
          size="display"
          align="center"
          eyebrow="Services"
          title={
            <>
              Every pup leaves
              <br /> <Highlight>lighter</Highlight> and fluffier
            </>
          }
          subtitle="Every dog is different, so every groom is too. Choose a service or combine a few. We groom small, large and giant breeds."
        />
      </Section>

      {/* Service cards */}
      <Section className="bg-cream">
        <SectionHeading
          eyebrow="How we groom"
          title={
            <>
              One pup, one groomer,
              <br className="hidden sm:block" /> no rush
            </>
          }
        />
        {/* "One-on-one sessions" / "Cuts for every age" points, removed for now
            (uncomment this block and the `approach` list above to restore):
        <div className="stagger mt-6 grid gap-6 border-t border-black/10 pt-6 md:grid-cols-2">
          {approach.map((a) => (
            <div key={a.title} className="reveal flex gap-4">
              <IconCircle icon={a.icon} />
              <div>
                <h3 className="text-base lg:text-lg">{a.title}</h3>
                <p className="mt-1 max-w-lg text-[15px] text-body">{a.text}</p>
              </div>
            </div>
          ))}
        </div>
        */}

        <h2 className="sr-only">Our services</h2>
        <ul className="stagger mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s) => (
            <li key={s.slug} className="reveal">
              <ServiceDetailCard service={s} />
            </li>
          ))}
        </ul>
      </Section>

      {/* Care beyond the coat */}
      <div className="bg-cream px-6 pb-12 md:px-12 md:pb-16 lg:px-20 lg:pb-20">
        <section className="reveal relative mx-auto grid max-w-[1760px] items-center gap-8 rounded-panel bg-blush px-6 py-8 md:px-10 lg:grid-cols-2 lg:px-12 lg:py-10">
          <Icon name="paw" className="absolute -top-3 right-8 size-10 text-pink" />
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            {/* Ear-cleaning photo, commented out until a real photo replaces the placeholder:
            <div className="relative shrink-0">
              <span aria-hidden className="absolute -left-3 -top-3 size-full rounded-full bg-pink-soft" />
              <div className="relative size-36 overflow-hidden rounded-full lg:size-44">
                <Image
                  src="/images/placeholders/care-beyond-coat.svg"
                  alt="Groomer in gloves gently cleaning a Corgi's ears"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div> */}
            <SectionHeading eyebrow="Care beyond the coat" title="Gentle on skin, watchful on health" size="h2-sm" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {care.map((c) => (
              <article key={c.title} className="rounded-card bg-white p-4 lg:p-5">
                <IconCircle icon={c.icon} />
                <h3 className="mt-3 text-base lg:text-lg">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body">{c.text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
