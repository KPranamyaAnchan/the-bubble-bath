import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Blob, { blobShapes } from "@/components/Blob";
import Bubble from "@/components/Bubble";
import Button from "@/components/Button";
import BookButton from "@/components/booking/BookButton";
import CtaBanner from "@/components/CtaBanner";
import FeatureItem from "@/components/FeatureItem";
import Highlight from "@/components/Highlight";
import Icon from "@/components/Icon";
import PawList from "@/components/PawList";
import Polaroid from "@/components/Polaroid";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import Testimonials from "@/components/Testimonials";
import Wave from "@/components/Wave";
import { hallOfFame, services, testimonials } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const reasons = [
  { title: "Safe Products", text: "Gentle, pet-safe shampoos and products only." },
  { title: "Trained Groomers", text: "Skilled hands experienced with every breed and temperament." },
  { title: "Hygiene First", text: "Sterilised tools and a spotless salon, every session." },
  { title: "Comfy Space", text: "A calm, friendly setting that keeps anxious pups at ease." },
];

const hygiene = [
  "Tools sterilised after every groom",
  "Grooming tables sanitised between pups",
  "Fresh, clean towels for each dog",
  "Gentle, pet-safe products only",
  "Clean, well-ventilated salon",
];

const tilts = [-3, 2, -1.5, 3];

// Structured data for Google: the website and the store, in one JSON-LD block (homepage only).
// No prices, by design.
const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "The Bubble Bath",
      url: "https://thebubblebath.in/",
    },
    {
      "@type": "PetStore",
      name: "The Bubble Bath",
      description:
        "Premium dog grooming and a pet store in Whitefield, Bengaluru. Gentle hands, hygienic tools and pet-safe products.",
      url: "https://thebubblebath.in/",
      logo: "https://thebubblebath.in/images/logo.png",
      image: "https://thebubblebath.in/opengraph-image.png",
      telephone: "+91-9972500708",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Max Sunflower, B 004, Ground Floor, 1235 ITPL Road, near Hope Farm Signal",
        addressLocality: "Whitefield, Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560066",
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
      sameAs: ["https://www.instagram.com/thebubblebath22/", "https://www.facebook.com/atthebubblebath"],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <Section
        hero
        className="overflow-hidden bg-butter pb-16 md:pb-20 lg:pb-24"
        innerClassName="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr]"
        decor={<Wave className="z-10 text-cream" />}
      >
        <div className="relative z-10 animate-fade-up">
          <h1 className="text-4xl leading-[1.08] sm:text-5xl lg:text-display">
            Fresh, fluffy & <Highlight>happy</Highlight>
            <br /> pups start here
          </h1>
          <p className="mt-5 max-w-lg text-base text-body lg:text-lead">
            Premium grooming and a pet store, all under one roof in Whitefield. Gentle hands, hygienic tools, and a pup who
            comes home looking (and feeling) their best.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <BookButton variant="pink" size="lg">
              Book Now
            </BookButton>
            <Button href="/services" variant="outline" size="lg">
              View Services
            </Button>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[15px]">
            <li className="flex items-center gap-2">
              <Icon name="paw" className="size-4 text-pink" /> 3000+ happy pups
            </li>
            <li className="flex items-center gap-2">
              <Icon name="paw" className="size-4 text-pink" /> Certified groomers
            </li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-sm animate-fade-up [animation-delay:150ms] lg:mr-0 lg:max-w-[460px]">
          {/* Tilted pink pebble behind the puppy, as in the design */}
          <Blob shape="drop" className="left-[14%] right-[6%] top-[3%] bottom-[22%] -rotate-[24deg] bg-pink-soft" />
          <Image
            src="/images/bubble-bath-puppy-transparent.png"
            alt="Happy brown and white puppy with a freshly groomed coat"
            width={733}
            height={1100}
            priority
            sizes="(min-width: 1024px) 360px, 70vw"
            className="relative mx-auto -mb-16 w-[78%] md:-mb-20 lg:-mb-24"
          />
          <Icon name="paw" className="absolute left-[8%] top-0 size-8 animate-float text-pink" />
          <Icon name="paw" className="absolute -right-2 top-[45%] size-12 animate-float-slow text-pink" />
          <Icon name="bone" className="absolute -left-1 top-[62%] size-10 rotate-[-35deg] animate-float fill-current text-pink [animation-delay:1s]" />
          <span aria-hidden className="absolute left-[2%] top-1/4 size-3 rounded-full bg-sun" />
          <span aria-hidden className="absolute right-[22%] top-[2%] size-5 rounded-full bg-sun" />
          <span aria-hidden className="absolute right-[4%] top-[66%] size-4 rounded-full border-2 border-ink" />
        </div>
      </Section>

      {/* Services */}
      <Section
        className="overflow-hidden bg-cream pb-16 md:pb-20 lg:pb-24"
        decor={
          <>
            <Blob shape="bean" className="-right-16 top-6 hidden h-72 w-80 bg-blush lg:block" />
            <Wave className="text-butter" variant={2} />
          </>
        }
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Services"
            eyebrowIcon="scissors"
            title="Pamper time, pick your treat"
            subtitle="From a quick wash to a full makeover, every service is tailored to your dog's coat and comfort."
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-1 self-start border-b-2 border-pink pb-1 text-sm font-semibold text-berry md:self-auto"
          >
            View all services <Icon name="arrow" className="size-4" />
          </Link>
        </div>
        <ul className="stagger mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s) => (
            <li key={s.slug} className="reveal">
              <ServiceCard title={s.title} text={s.short} icon={s.icon} />
            </li>
          ))}
        </ul>
      </Section>

      {/* About */}
      <Section className="overflow-hidden bg-butter" innerClassName="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div className="reveal relative mx-auto w-full max-w-xl lg:max-w-2xl">
          {/* Same pebble outline as the photo, turned slightly so it peeks out top-right and bottom-left */}
          <Blob shape="pebble" className="inset-0 translate-y-3 rotate-[9deg] bg-pink-soft" />
          <div className="relative aspect-[5/4] overflow-hidden" style={{ borderRadius: blobShapes.pebble }}>
            <Image
              src="/images/groomers-at-work.webp"
              alt="Two masked groomers at The Bubble Bath trimming a Shih Tzu on a grooming table"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover object-[50%_60%]"
            />
          </div>
          <Icon name="sparkle" className="absolute -top-3 right-6 size-8 animate-float" />
        </div>
        <div>
          <SectionHeading eyebrow="About us" eyebrowIcon="brush" title="Grooming with love, not just scissors" />
          <p className="mt-4 text-[15px] leading-relaxed text-body lg:text-base">
            The Bubble Bath began with one simple idea: grooming should feel like pampering, not a chore. Tucked into
            Whitefield, our salon and pet store give Bengaluru&apos;s pet parents a clean, calm space they can trust.
            Every pup is handled with patience, every tool is sterilised, and every visit ends with a wagging tail.
          </p>
          <PawList className="mt-4" items={["Gentle handling", "Pet-safe products", "Stress-free environment"]} />
          <Button href="/about" variant="pink" className="mt-6">
            Know more
          </Button>
        </div>
      </Section>

      {/* Why us */}
      <div className="bg-butter px-6 md:px-12 lg:px-20">
        <section className="reveal relative mx-auto max-w-[1760px] rounded-panel bg-blush px-6 py-10 md:px-12 lg:px-16 lg:py-12">
          <Icon name="paw" className="absolute -top-4 right-10 size-10 animate-float text-pink" />
          <SectionHeading align="center" title="Why pups (and parents) love us" />
          <div className="stagger mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {reasons.map((r) => (
              <div key={r.title} className="reveal">
                <FeatureItem title={r.title} text={r.text} />
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Hygiene */}
      <Section
        className="overflow-hidden bg-butter pb-16 md:pb-20 lg:pb-24"
        innerClassName="grid items-center gap-10 lg:grid-cols-2 lg:gap-14"
        decor={
          <>
            <Bubble className="-left-20 top-6 size-36" />
            <Bubble className="left-[8%] top-4 size-12" />
            <Bubble className="left-1/2 top-10 size-5" />
            <Bubble className="-right-16 bottom-20 size-48" />
            <Wave className="text-cream" />
          </>
        }
      >
        <div>
          <SectionHeading
            eyebrow="Hygiene"
            eyebrowIcon="sparkle"
            title="Our Hygiene Promise"
            subtitle="Every pup gets a clean start, every single time."
          />
          <PawList className="reveal mt-5" items={hygiene} />
        </div>
        <div className="reveal relative mx-auto w-full max-w-xl">
          {/* Pink pebble peeking out on the left, right and bottom of the photo */}
          <Blob shape="bean" className="-bottom-6 -left-7 -right-6 top-[14%] rotate-3 bg-pink-soft" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-white">
            <Image
              src="/images/shih-tzu-grooming-tools.webp"
              alt="Happy Shih Tzu on a fluffy rug, surrounded by hands holding a mirror, brush, scissors and clippers"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Hall of fame */}
      <Section
        className="overflow-hidden bg-cream pb-16 md:pb-20 lg:pb-24"
        decor={
          <>
            <Blob shape="round" className="-bottom-16 -left-32 size-72 bg-blush" />
            <Wave className="text-butter" variant={2} />
          </>
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl lg:text-h2">The fluff hall of fame</h2>
          <Button href="/gallery" variant="outline">
            See full gallery
          </Button>
        </div>
        {/* Centred so it looks right with any number of photos (placeholders are commented out in lib/data.ts) */}
        <ul className="stagger mx-auto mt-12 flex max-w-6xl flex-wrap justify-center gap-x-4 gap-y-10 lg:mt-16 lg:gap-x-6">
          {hallOfFame.map((dog, i) => (
            <li key={dog.image} className="reveal w-[calc(50%-0.5rem)] max-w-64 lg:w-[calc(25%-1.125rem)]">
              <Polaroid image={dog.image} name={dog.name} alt={dog.alt} rotate={tilts[i]} />
            </li>
          ))}
        </ul>
      </Section>

      {/* Testimonial */}
      <Section
        className="overflow-hidden bg-cream pb-4 md:pb-6 lg:pb-8"
        decor={
          <>
            <Wave className="text-butter" position="top" variant={2} />
            <Image
              src="/images/bubble-bath-dog-leash-shadow-transparent.png"
              alt=""
              width={670}
              height={985}
              className="absolute -left-6 top-10 hidden w-52 -scale-x-100 lg:block xl:w-64"
            />
          </>
        }
      >
        <div className="reveal relative mx-auto max-w-2xl pt-6">
          {/* Pink pebble behind the card, spilling out bottom-left and right */}
          <Blob shape="drop" className="-bottom-6 -left-6 -right-10 top-[12%] -rotate-6 bg-pink-soft md:-left-12 md:-right-24 md:-bottom-8" />
          <Testimonials items={testimonials} />
        </div>
      </Section>

      <CtaBanner title="Ready for a fresh, happy pup?" peekingDog />
    </>
  );
}
