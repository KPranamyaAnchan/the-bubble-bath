import Button from "@/components/Button";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";

export default function NotFound() {
  return (
    <Section className="bg-butter" innerClassName="py-12 text-center">
      <SectionHeading
        as="h1"
        size="h1"
        align="center"
        eyebrow="404"
        title="This pup wandered off"
        subtitle="We couldn't find that page. Let's get you back to the fluff."
      />
      <Button href="/" variant="pink" size="lg" className="mt-8">
        Back to home
      </Button>
    </Section>
  );
}
