import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import Highlight from "@/components/Highlight";
import Icon from "@/components/Icon";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import Wave from "@/components/Wave";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers to common questions about grooming at The Bubble Bath in Whitefield, Bengaluru.",
};

// No design was supplied for this page; it reuses the site's components and styles.
export default function FaqsPage() {
  return (
    <>
      <Section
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
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq) => (
            <details key={faq.q} className="group rounded-card border-2 border-line bg-butter open:bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-lg font-semibold md:p-6 md:text-xl [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-sun transition group-open:rotate-45">
                  <Icon name="plus" className="size-4" />
                </span>
              </summary>
              <p className="px-5 pb-6 text-base leading-relaxed text-body md:px-6">{faq.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBanner title="Still curious? Come say hi" />
    </>
  );
}
