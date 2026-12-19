import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blob, { blobShapes } from "@/components/Blob";
import Button from "@/components/Button";
import BookButton from "@/components/booking/BookButton";
import CtaBanner from "@/components/CtaBanner";
import JsonLd from "@/components/JsonLd";
import Highlight from "@/components/Highlight";
import Icon from "@/components/Icon";
import IconCircle from "@/components/IconCircle";
import PawList from "@/components/PawList";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import Wave from "@/components/Wave";
import { serviceDetails, services, site } from "@/lib/data";
import { breadcrumbSchema, serviceId, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMetadata({
    title: service.seoTitle,
    description: `${service.description} Book by call or WhatsApp at The Bubble Bath, Whitefield, Bengaluru.`,
    path: `/services/${service.slug}/`,
  });
}

// Highlights the last word of the title, like the design ("Bath & <Brush>").
function HighlightedTitle({ title }: { title: string }) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <>
      {words.join(" ")} <Highlight>{last}</Highlight>
    </>
  );
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const detail = serviceDetails[slug];
  if (!service || !detail) notFound();

  const others = services.filter((s) => s.slug !== slug);
  // Service photos are still placeholders: until a real one is set in lib/data.ts, the hero
  // shows the text on its own.
  const hasPhoto = !service.image.startsWith("/images/placeholders/");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            ["Services", "/services/"],
            [service.title, `/services/${service.slug}/`],
          ]),
          serviceSchema(service),
          webPageSchema("WebPage", `/services/${service.slug}/`, service.title, serviceId(service)),
        ]}
      />

      {/* Hero */}
      <Section
        hero
        className="overflow-hidden bg-butter pb-16 md:pb-20 lg:pb-24"
        innerClassName={hasPhoto ? "grid items-center gap-10 lg:grid-cols-2 lg:gap-14" : undefined}
        decor={
          <>
            {/* Without a photo, the same pink circle as the About hero fills the right side */}
            {!hasPhoto && (
              <span aria-hidden className="absolute -right-24 -top-32 size-72 rounded-full bg-pink-soft md:size-96 lg:-right-10 lg:size-[28rem]" />
            )}
            <Wave className="text-cream" />
          </>
        }
      >
        <div className="animate-fade-up">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs font-semibold">
              <li>
                <Link href="/" className="text-berry hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/services" className="text-berry hover:underline">
                  Services
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page">{service.title}</li>
            </ol>
          </nav>
          <IconCircle icon={service.icon} size="lg" className="mt-6" />
          <h1 className="mt-4 text-4xl lg:text-display">
            <HighlightedTitle title={service.title} />
          </h1>
          <p className="mt-4 max-w-lg text-base text-body lg:text-lead">{service.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookButton variant="pink" size="lg" service={service.title}>
              Book this service
            </BookButton>
            <Button href={site.phoneHref} variant="outline" size="lg">
              <Icon name="phone" className="size-4" /> {site.phone}
            </Button>
          </div>
        </div>

        {hasPhoto && (
        <div className="relative mx-auto w-full max-w-xl animate-fade-up [animation-delay:150ms]">
          <Blob shape="drop" className="inset-0 translate-x-3 translate-y-4 -rotate-6 bg-pink-soft" />
          <div className="relative aspect-[5/4] overflow-hidden" style={{ borderRadius: blobShapes.drop }}>
            <Image
              src={service.image}
              alt={`${service.title} at The Bubble Bath`}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <Icon name="sparkle" className="absolute -top-2 left-[10%] size-8 animate-float" />
          <Icon name="paw" className="absolute -left-3 bottom-[12%] size-10 animate-float-slow text-pink" />
          <span aria-hidden className="absolute right-[8%] top-[6%] h-4 w-7 rounded-full bg-sun" />
        </div>
        )}
      </Section>

      {/* What's included */}
      <Section className="bg-cream">
        <SectionHeading eyebrow="What happens" title="What's included" />
        <ol className="stagger mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {detail.steps.map((step, i) => (
            <li key={step.title} className="reveal">
              <article className="h-full rounded-card bg-white p-5">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-sun font-display text-sm font-semibold">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-base lg:text-lg">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body">{step.text}</p>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <section className="reveal rounded-card bg-blush p-6">
            <h2 className="text-lg lg:text-xl">Best for</h2>
            <PawList className="mt-3" items={detail.bestFor} />
          </section>
          <section className="reveal rounded-card bg-white p-6">
            <h2 className="text-lg lg:text-xl">Before your visit</h2>
            <PawList className="mt-3" items={detail.prep} />
          </section>
        </div>
      </Section>

      {/* Other services */}
      <Section className="bg-cream pb-0 lg:pb-0">
        <h2 className="reveal text-2xl lg:text-3xl">Other services</h2>
        <ul className="stagger mt-6 flex flex-wrap gap-3">
          {others.map((s) => (
            <li key={s.slug} className="reveal">
              <Link
                href={`/services/${s.slug}`}
                className="flex items-center gap-2.5 rounded-card border-2 border-line bg-butter py-2 pl-2 pr-5 font-display text-sm font-semibold transition hover:-translate-y-0.5 hover:border-pink lg:text-base"
              >
                <IconCircle icon={s.icon} size="sm" />
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner title="Bubble bath, booked in a minute" />
    </>
  );
}
