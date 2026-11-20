import Image from "next/image";
import Button from "./Button";
import Icon from "./Icon";
import Section from "./Section";
import { site } from "@/lib/data";

type Props = { title: string; peekingDog?: boolean; className?: string };

// Pink call-to-action banner with a "Book Now" button.
export default function CtaBanner({ title, peekingDog = false, className = "bg-cream" }: Props) {
  return (
    <Section className={className}>
      <div className={`relative ${peekingDog ? "pt-20 md:pt-28 lg:pt-36" : ""}`}>
        {peekingDog && (
          <Image
            src="/images/bubble-bath-dog-transparent.png"
            alt=""
            width={951}
            height={504}
            className="absolute right-6 top-0 w-40 md:right-12 md:w-56 lg:right-0 lg:w-80"
          />
        )}
        <div className="relative flex flex-col items-start gap-6 rounded-panel bg-pink px-6 py-10 sm:flex-row sm:items-center sm:justify-between md:px-12 md:py-14 lg:px-20 lg:py-16">
          <h2 className="text-3xl sm:text-4xl lg:text-h2">{title}</h2>
          <Button href={site.bookHref} size="lg">
            Book Now
          </Button>
          {peekingDog && (
            <Icon name="bath" className="absolute bottom-4 left-1/2 hidden size-10 lg:block" />
          )}
        </div>
      </div>
    </Section>
  );
}
