import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import GalleryGrid from "@/components/GalleryGrid";
import Highlight from "@/components/Highlight";
import Icon from "@/components/Icon";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { galleryItems } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Dog Grooming Gallery: Before and After Photos",
  description:
    "Before and after grooming photos, fresh cuts and fluffy coats from The Bubble Bath, a dog grooming salon in Whitefield, Bengaluru.",
  path: "/gallery/",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([["Gallery", "/gallery/"]]), webPageSchema("CollectionPage", "/gallery/", "Dog grooming gallery")]} />
      <Section
        hero
        className="overflow-hidden bg-butter"
        decor={
          <>
            <span aria-hidden className="absolute -right-24 -top-24 size-64 rounded-full bg-pink-soft lg:-right-16 lg:size-80" />
            <Icon name="paw" className="absolute left-[5%] top-14 hidden size-10 text-pink/60 md:block" />
          </>
        }
      >
        <SectionHeading
          as="h1"
          size="h1"
          align="center"
          title={
            <>
              The fluff hall of <Highlight>fame</Highlight>
            </>
          }
          subtitle="Fresh cuts, fluffy coats and very good boys and girls."
        />
        <div className="mt-6">
          <GalleryGrid items={galleryItems} />
        </div>
      </Section>
    </>
  );
}
