import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import FaqAccordion from "@/components/FaqAccordion";
import Highlight from "@/components/Highlight";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import Wave from "@/components/Wave";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/faqs/" },
  title: "FAQs",
  description: "Answers to common questions about grooming at The Bubble Bath in Whitefield, Bengaluru.",
};

// No design was supplied for this page; it reuses the site's components and styles.
export default function FaqsPage() {
  return (
    <>
      <Section
        hero
        className="overflow-hidden bg-butter pb-16 md:pb-20 lg:pb-24"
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
          align="center"
          eyebrow="FAQs"
          title={
            <>
              Questions, <Highlight>answered</Highlight>
            </>
          }
          subtitle="Everything pet parents usually ask before their first visit."
        />
      </Section>

      <Section className="bg-cream">
        <FaqAccordion items={faqs} />
      </Section>

      <CtaBanner title="Still curious? Come say hi" />
    </>
  );
}
