import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import Wave from "@/components/Wave";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How The Bubble Bath collects, uses and protects your personal data when you book a groom.",
};

// Written to follow India's Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025
// (notice contents: what we collect, why, how to withdraw consent, exercise rights and complain).
// Not legal advice: have it reviewed before launch, and update "Last updated" when it changes.
const lastUpdated = "26 November 2026";

export default function PrivacyPage() {
  return (
    <>
      <Section hero className="overflow-hidden bg-butter pb-16 md:pb-20 lg:pb-24" decor={<Wave className="text-cream" />}>
        <SectionHeading
          as="h1"
          size="h1"
          eyebrow="Privacy"
          title="Privacy Policy"
          subtitle={`How ${site.name} looks after the personal details you share with us. Last updated: ${lastUpdated}.`}
        />
      </Section>

      <Section className="bg-cream">
        <article className="article mx-auto max-w-[820px] space-y-4 text-[15px] leading-relaxed text-body lg:text-base [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-ink [&_ul]:space-y-1.5">
          <p className="text-base text-ink lg:text-lead">
            We only ask for the details we need to book and look after your pup. This page explains what we collect, why,
            how long we keep it, and how you can see, correct or delete it.
          </p>

          <h2>1. Who we are</h2>
          <p>
            {site.name} (&ldquo;TBB&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a dog grooming salon and pet store at{" "}
            {site.address}. We decide how your personal data is used, which makes us the &ldquo;Data Fiduciary&rdquo;
            under India&apos;s Digital Personal Data Protection Act, 2023 (the &ldquo;DPDP Act&rdquo;).
          </p>

          <h2>2. What we collect</h2>
          <p>When you send a booking request on this website (the booking popup or the Contact page form), we collect:</p>
          <ul>
            <li>
              <strong>Your name and phone number</strong>, so we can call or message you about the booking.
            </li>
            <li>
              <strong>Your dog&apos;s name, breed and size</strong>, so we can plan the right groom.
            </li>
            <li>
              <strong>The service, preferred date and time</strong> you choose.
            </li>
            <li>
              <strong>Anything you choose to tell us</strong> in the notes box, such as allergies, skin conditions or
              how your dog feels about grooming.
            </li>
          </ul>
          <p>
            If you call us, message us on WhatsApp or visit the salon, we keep the same kind of details to manage your
            appointments. We do not ask for payment details, ID documents or your address on this website.
          </p>
          <p>
            Like most websites, our hosting provider may automatically record basic technical information (such as your
            IP address, browser type and the pages requested) to keep the site running and secure. We do not use this to
            identify you.
          </p>

          <h2>3. Why we use it</h2>
          <ul>
            <li>To respond to your booking request and confirm, change or remind you about appointments.</li>
            <li>To groom your dog safely, for example by noting skin sensitivities or behaviour you tell us about.</li>
            <li>To answer your questions and handle any complaints.</li>
            <li>To meet our legal obligations.</li>
          </ul>
          <p>
            We will not use your details for marketing messages unless you separately agree to receive them, and we never
            sell your personal data.
          </p>

          <h2>4. Your consent</h2>
          <p>
            By sending a booking request you consent to us using your details for the purposes above. You can withdraw
            your consent at any time by contacting us (see section 9). Withdrawing is as easy as giving consent. It
            won&apos;t affect anything we did before you withdrew, but we may not be able to take or keep your booking
            without your phone number.
          </p>

          <h2>5. Who we share it with</h2>
          <p>We only share your details when needed, with:</p>
          <ul>
            <li>
              Service providers that help us run this website and receive booking requests (for example our website host,
              and the email, spreadsheet or messaging tools we use). They may only use your data to provide their service
              to us.
            </li>
            <li>Government authorities or others, when the law requires it.</li>
          </ul>

          <h2>6. Other websites and services</h2>
          <p>
            The Contact page shows a map from Google Maps, and some buttons open WhatsApp, Instagram or Facebook. These
            services are run by other companies, which may collect data (including cookies) under their own privacy
            policies once you use them. Apart from this, our website does not use cookies for tracking or advertising.
          </p>

          <h2>7. How long we keep it</h2>
          <p>
            We keep your booking details for as long as you are a customer, and delete them within 12 months of your last
            visit or request, unless the law requires us to keep them longer. If you ask us to delete your data, we will
            do so unless we must keep it by law.
          </p>

          <h2>8. How we protect it</h2>
          <p>
            We use reasonable security safeguards to protect your data from unauthorised access, loss or misuse, and only
            people at TBB who need it to look after your booking can see it. If a personal data breach affects you, we
            will let you and the Data Protection Board of India know as the law requires.
          </p>

          <h2>9. Your rights</h2>
          <p>Under the DPDP Act, you can:</p>
          <ul>
            <li>
              <strong>Ask what data we hold</strong> about you and how we use it.
            </li>
            <li>
              <strong>Correct or update</strong> details that are wrong or incomplete.
            </li>
            <li>
              <strong>Ask us to delete</strong> your data.
            </li>
            <li>
              <strong>Withdraw your consent</strong> at any time.
            </li>
            <li>
              <strong>Nominate someone</strong> to exercise these rights for you if you pass away or are unable to.
            </li>
            <li>
              <strong>Raise a complaint</strong> with us about how we handle your data.
            </li>
          </ul>
          <p>To use any of these rights, contact us:</p>
          <ul>
            <li>
              Phone:{" "}
              <a href={site.phoneHref} className="font-semibold text-berry hover:underline">
                {site.phone}
              </a>
            </li>
            <li>
              WhatsApp:{" "}
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-berry hover:underline">
                message us
              </a>
            </li>
            <li>In person at the salon ({site.hours.join(", ")}).</li>
          </ul>
          <p>
            We may need to confirm it&apos;s you before acting on a request. We will respond as soon as we can, and in any
            case within 90 days.
          </p>

          <h2>10. Complaints</h2>
          <p>
            If you are not happy with how we handled your complaint, you can complain to the Data Protection Board of
            India under the DPDP Act.
          </p>

          <h2>11. Children</h2>
          <p>
            Booking requests should be sent by adults (18 or over). If you are under 18, please ask a parent or guardian
            to book for you.
          </p>

          <h2>12. Language</h2>
          <p>If you would like this notice in another Indian language, ask us and we will provide it.</p>

          <h2>13. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. The latest version will always be on this page, with the date it
            was last updated at the top.
          </p>

          <p className="pt-4">
            <Link href="/contact" className="font-semibold text-berry underline-offset-4 hover:underline">
              Contact us
            </Link>{" "}
            with any questions about your privacy.
          </p>
        </article>
      </Section>
    </>
  );
}
