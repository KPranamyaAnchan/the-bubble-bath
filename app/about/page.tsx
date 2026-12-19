import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Blob, { blobShapes } from "@/components/Blob";
import CtaBanner from "@/components/CtaBanner";
import Highlight from "@/components/Highlight";
import Icon from "@/components/Icon";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import StepCard from "@/components/StepCard";
import Wave from "@/components/Wave";
import type { IconName } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "About Our Dog Grooming Salon in Whitefield",
  description:
    "The Bubble Bath is a clean, calm dog grooming salon and pet store in Whitefield, Bengaluru, open since 2022. One groomer, one dog, and no rushing a nervous pup.",
  path: "/about/",
});

const stats = [
  { value: "3000+", label: "happy pups" },
  { value: "2022", label: "opened in Whitefield" },
];

const steps: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Meet & settle",
    text: "We say hello, check your pup's coat and skin, and let them sniff around before we start.",
    icon: "paw",
  },
  {
    title: "Bath & groom",
    text: "One groomer, one dog. Pet-safe products, sterilised tools and as many breaks as they need.",
    icon: "bath",
  },
  {
    title: "Check & finish",
    text: "A quick look for ticks, skin irritation or matting, then the final fluff and brush.",
    icon: "sparkle",
  },
  {
    title: "Happy pick-up",
    text: "We share how it went and anything we noticed, so you can keep the freshness going at home.",
    icon: "heart",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([["About", "/about/"]]), webPageSchema("AboutPage", "/about/", "About The Bubble Bath")]} />
      {/* Hero */}
      <Section
        hero
        className="overflow-hidden bg-butter pb-16 md:pb-20 lg:pb-24"
        innerClassName="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]"
        decor={
          <>
            <span aria-hidden className="absolute -right-24 -top-32 size-72 rounded-full bg-pink-soft md:size-96 lg:-right-10 lg:size-[28rem]" />
            <Wave className="text-cream" />
          </>
        }
      >
        <div>
          <SectionHeading
            as="h1"
            size="display"
            eyebrow="About The Bubble Bath"
            title={
              <>
                A little salon
                <br /> with a lot of <Highlight>love</Highlight>
              </>
            }
            subtitle="A grooming salon and pet store built around one thing: your pet's comfort."
          />
        </div>
        <div className="relative -mt-12 hidden animate-fade-up md:block lg:-mt-20">
          <Image
            src="/images/golden-peek-transparent.png"
            alt="Golden Retriever peeking upside down into the frame"
            width={640}
            height={640}
            priority
            sizes="(min-width: 1024px) 400px, 40vw"
            className="w-full max-w-[400px]"
          />
          <Icon name="paw" className="absolute bottom-[30%] right-0 size-10 text-pink" />
        </div>
      </Section>

      {/* Our story */}
      <Section className="bg-cream" innerClassName="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-h2">Our story</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-body lg:text-base">
            <p>
              The Bubble Bath was started by pet lovers who wanted Whitefield to have a grooming space that&apos;s truly
              clean, calm and caring. What began as a small salon has grown into a go-to spot for hundreds of pet
              parents, with a pet store added so everything your dog needs is in one place.
            </p>
            <p>
              Grooming is healthcare, not just looks. A clean coat, trimmed nails and clean ears keep dogs comfortable,
              and we never rush a nervous pup.
            </p>
          </div>
          <dl className="mt-6 flex gap-10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="text-berry">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold lg:text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="reveal relative mx-auto w-full max-w-xl">
          {/* Pink copy of the same outline, offset down-right like the design */}
          <Blob shape="drop" className="inset-0 translate-x-4 translate-y-5 bg-pink-soft" />
          <div className="relative aspect-[6/5] overflow-hidden" style={{ borderRadius: blobShapes.drop }}>
            <Image
              src="/images/salon-dog-painting.webp"
              alt="A large painting of five dogs on a wall inside The Bubble Bath salon in Whitefield"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover object-[50%_58%]"
            />
          </div>
        </div>
      </Section>

      {/* Inside the salon */}
      <Section
        className="overflow-hidden bg-butter"
        innerClassName="grid items-center gap-10 lg:grid-cols-2 lg:gap-12"
        decor={<span aria-hidden className="absolute -right-24 top-0 hidden size-80 rounded-full bg-peach lg:block" />}
      >
        <div>
          <SectionHeading
            eyebrow="Inside the salon"
            eyebrowIcon="scissors"
            title="A visit, from wag-in to wag-out"
            subtitle="A bright, hygienic grooming space with sterilised tools and dedicated stations. Built for calm, careful, one-pup-at-a-time grooming."
          />
          {/* Grooming station photo, commented out until a real photo replaces the placeholder:
          <div className="reveal relative mt-6 max-w-sm">
            <span aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-panel bg-pink-soft" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-panel">
              <Image
                src="/images/placeholders/inside-salon.svg"
                alt="A groomer blow-drying a fluffy poodle at a grooming station"
                fill
                sizes="(min-width: 1024px) 30vw, 90vw"
                className="object-cover"
              />
            </div>
          </div> */}
        </div>
        <ol className="stagger grid content-center gap-4 sm:grid-cols-2">
          {steps.map((s, i) => (
            <li key={s.title} className="reveal">
              <StepCard step={String(i + 1).padStart(2, "0")} {...s} />
            </li>
          ))}
        </ol>
      </Section>

      <CtaBanner title="Come say hi, treats on us" />
    </>
  );
}
