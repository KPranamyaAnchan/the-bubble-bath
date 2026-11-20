import Image from "next/image";
import Link from "next/link";
import Blob from "@/components/Blob";
import Bubble from "@/components/Bubble";
import Button from "@/components/Button";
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
import { hallOfFame, services, site, testimonials } from "@/lib/data";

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

const tilts = [-3, 2, -1.5, 3, -2];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Section
        className="overflow-hidden bg-butter pb-20 md:pb-24 lg:pb-28"
        innerClassName="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]"
        decor={<Wave className="z-10 text-cream" />}
      >
        <div className="relative z-10">
          <h1 className="text-[2.75rem] leading-[1.05] sm:text-6xl xl:text-[4rem] 2xl:text-display">
            Fresh, fluffy & <Highlight>happy</Highlight>
            <br /> pups start here
          </h1>
          <p className="mt-6 max-w-xl text-lg text-body lg:text-xl lg:leading-relaxed">
            Premium grooming and a pet store, all under one roof in Whitefield. Gentle hands, hygienic tools, and a pup who
            comes home looking (and feeling) their best.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={site.bookHref} variant="pink" size="lg">
              Book Now
            </Button>
            <Button href="/services" variant="outline" size="lg">
              View Services
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-lg">
            <li className="flex items-center gap-2">
              <Icon name="paw" className="size-4 text-pink" /> 300+ happy pups
            </li>
            <li className="flex items-center gap-2">
              <Icon name="paw" className="size-4 text-pink" /> Certified groomers
            </li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:mr-0 lg:max-w-[600px]">
          <Blob variant={2} className="absolute inset-x-[8%] top-0 bottom-[12%] text-pink-soft" />
          <Image
            src="/images/bubble-bath-puppy-transparent.png"
            alt="Happy brown and white puppy with a freshly groomed coat"
            width={733}
            height={1100}
            priority
            sizes="(min-width: 1024px) 480px, 75vw"
            className="relative mx-auto -mb-20 w-[78%] md:-mb-24 lg:-mb-28"
          />
          <Icon name="paw" className="absolute left-0 top-0 size-10 text-pink" />
          <Icon name="paw" className="absolute -right-2 top-1/2 size-16 text-pink" />
          <Icon name="bone" className="absolute -left-2 top-2/3 size-12 text-pink" />
          <span aria-hidden className="absolute left-[2%] top-1/4 size-4 rounded-full bg-sun" />
          <span aria-hidden className="absolute right-[20%] top-[3%] size-6 rounded-full bg-sun" />
          <span aria-hidden className="absolute right-[2%] top-[70%] size-5 rounded-full border-2 border-ink" />
        </div>
      </Section>

      {/* Services */}
      <Section
        className="overflow-hidden bg-cream pb-20 md:pb-24 lg:pb-32"
        decor={
          <>
            <Blob variant={3} className="absolute -right-10 top-0 hidden w-96 text-blush lg:block" />
            <Wave className="text-butter" variant={2} />
          </>
        }
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Services"
            eyebrowIcon="scissors"
            title="Pamper time, pick your treat"
            subtitle="From a quick wash to a full makeover, every service is tailored to your dog's coat and comfort."
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-1 self-start border-b-2 border-pink pb-1 font-semibold text-berry md:self-auto"
          >
            View all services <Icon name="arrow" className="size-4" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 xl:grid-cols-4">
          {services.map((s) => (
            <li key={s.slug}>
              <ServiceCard title={s.title} text={s.short} icon={s.homeIcon} />
            </li>
          ))}
        </ul>
      </Section>

      {/* About */}
      <Section className="bg-butter" innerClassName="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-xl">
          <Blob variant={1} className="absolute -bottom-6 -left-4 right-2 top-6 text-pink-soft" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[45%_55%_40%_60%/55%_45%_55%_45%]">
            <Image
              src="/images/groomer-spaniel.jpg"
              alt="Groomer gently brushing a Cavalier King Charles Spaniel"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover object-top"
            />
          </div>
          <Icon name="sparkle" className="absolute -top-4 right-8 size-10" />
        </div>
        <div>
          <SectionHeading eyebrow="About us" eyebrowIcon="brush" title="Grooming with love, not just scissors" />
          <p className="mt-6 text-base leading-relaxed text-body md:text-lg">
            The Bubble Bath began with one simple idea: grooming should feel like pampering, not a chore. Tucked into
            Whitefield, our salon and pet store give Bengaluru&apos;s pet parents a clean, calm space they can trust.
            Every pup is handled with patience, every tool is sterilised, and every visit ends with a wagging tail.
          </p>
          <PawList className="mt-6" items={["Gentle handling", "Pet-safe products", "Stress-free environment"]} />
          <Button href="/about" variant="pink" className="mt-8">
            Know more
          </Button>
        </div>
      </Section>

      {/* Why us */}
      <div className="bg-butter px-6 md:px-12 lg:px-20">
        <section className="relative mx-auto max-w-[1760px] rounded-panel bg-blush px-6 py-12 md:px-12 lg:px-20 lg:py-16">
          <Icon name="paw" className="absolute -top-4 right-10 size-12 text-pink" />
          <SectionHeading align="center" title="Why pups (and parents) love us" />
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {reasons.map((r) => (
              <FeatureItem key={r.title} title={r.title} text={r.text} />
            ))}
          </div>
        </section>
      </div>

      {/* Hygiene */}
      <Section
        className="overflow-hidden bg-butter pb-24 md:pb-28 lg:pb-36"
        innerClassName="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
        decor={
          <>
            <Bubble className="-left-20 top-6 size-40" />
            <Bubble className="left-[8%] top-4 size-14" />
            <Bubble className="left-1/2 top-10 size-6" />
            <Bubble className="-right-16 bottom-24 size-56" />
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
          <PawList className="mt-6" items={hygiene} />
        </div>
        <div className="relative">
          <Blob variant={3} className="absolute -bottom-8 -left-8 -right-6 top-8 text-pink-soft" />
          <div className="relative aspect-[5/4] overflow-hidden rounded-panel bg-white">
            <Image
              src="/images/yorkie-grooming.jpg"
              alt="Yorkshire Terrier surrounded by grooming scissors, a comb, clippers and a mirror"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Hall of fame */}
      <Section
        className="overflow-hidden bg-cream pb-24 md:pb-28 lg:pb-36"
        decor={
          <>
            <Blob variant={2} className="absolute -bottom-10 -left-40 w-80 text-blush" />
            <Wave className="text-butter" variant={2} />
          </>
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl xl:text-h2">The fluff hall of fame</h2>
          <Button href="/gallery" variant="outline">
            See full gallery
          </Button>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-0">
          {hallOfFame.map((dog, i) => (
            <li key={dog.image} className={i === 4 ? "hidden sm:block" : ""}>
              <Polaroid image={dog.image} name={dog.name} rotate={tilts[i]} />
            </li>
          ))}
        </ul>
      </Section>

      {/* Testimonial */}
      <Section
        className="overflow-hidden bg-cream"
        decor={
          <>
            <Wave className="text-butter" position="top" variant={2} />
            <Image
              src="/images/bubble-bath-dog-leash-shadow-transparent.png"
              alt=""
              width={670}
              height={985}
              className="absolute -left-6 top-12 hidden w-60 -scale-x-100 lg:block xl:w-80"
            />
          </>
        }
      >
        <div className="relative mx-auto max-w-3xl pt-8">
          <Blob variant={2} className="absolute -bottom-8 -left-6 -right-6 top-24 text-pink-soft md:-left-16 md:-right-24" />
          <Testimonials items={testimonials} />
        </div>
      </Section>

      <CtaBanner title="Ready for a fresh, happy pup?" peekingDog />
    </>
  );
}
