import Image from "next/image";
import Button from "./Button";
import Section from "./Section";
import { site } from "@/lib/data";

type Props = { title: string; peekingDog?: boolean; className?: string };

// Compact pink call-to-action banner with a "Book Now" button.
export default function CtaBanner({ title, peekingDog = false, className = "bg-cream" }: Props) {
  return (
    <Section className={className}>
      <div className={`reveal mx-auto max-w-6xl ${peekingDog ? "pt-16 md:pt-20 lg:pt-24" : ""}`}>
        <div className="relative flex flex-col items-start gap-4 rounded-card bg-pink px-6 py-6 sm:flex-row sm:items-center sm:justify-between md:px-10 md:py-7 lg:px-12 lg:py-8">
          {peekingDog && (
            // Paws rest on the top edge of the banner
            <Image
              src="/images/bubble-bath-dog-transparent.png"
              alt=""
              width={951}
              height={504}
              sizes="192px"
              className="pointer-events-none absolute bottom-[calc(100%-4px)] right-8 w-32 md:right-12 md:w-40 lg:w-48"
            />
          )}
          <h2 className="text-xl md:text-2xl lg:text-[1.75rem]">{title}</h2>
          <Button href={site.bookHref}>Book Now</Button>
        </div>
      </div>
    </Section>
  );
}
