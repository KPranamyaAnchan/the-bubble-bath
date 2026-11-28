import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import Highlight from "@/components/Highlight";
import Icon from "@/components/Icon";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import { galleryItems } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/gallery/" },
  title: "Gallery",
  description: "Fresh cuts, fluffy coats and very good boys and girls from The Bubble Bath in Whitefield.",
};

export default function GalleryPage() {
  return (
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
  );
}
