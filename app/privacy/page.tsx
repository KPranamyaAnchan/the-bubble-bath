import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import Wave from "@/components/Wave";
import { site } from "@/lib/data";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How The Bubble Bath collects, uses and protects your personal data when you book a groom or visit our website.",
  path: "/privacy/",
});

const msPrivacy = "https://privacy.microsoft.com/privacystatement";
const googlePartners = "https://policies.google.com/technologies/partner-sites";
const gaOptOut = "https://tools.google.com/dlpage/gaoptout";
const link = "font-semibold text-berry hover:underline";

// Written to follow India's Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025
// (notice contents: what we collect, why, how to withdraw consent, exercise rights and complain).
// Not legal advice: have it reviewed before launch, and update "Last updated" when it changes.
const lastUpdated = "19 December 2026";

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([["Privacy Policy", "/privacy/"]]), webPageSchema("WebPage", "/privacy/", "Privacy Policy")]} />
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
          <p>
            This website has no forms: you book by calling us or messaging us on WhatsApp. When you book (by phone,
            WhatsApp or at the salon), we collect:
          </p>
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
              <strong>Anything you choose to tell us</strong>, such as allergies, skin conditions or how your dog feels
              about grooming.
            </li>
          </ul>
          <p>We do not ask for payment card details, ID documents or your home address when you book.</p>
          <p>
            Like most websites, our hosting provider may automatically record basic technical information (such as your
            IP address, browser type and the pages requested) to keep the site running and secure. We do not use this to
            identify you.
          </p>
          <p>
            <strong>Website usage (Microsoft Clarity).</strong> We work with Microsoft Clarity and Microsoft Advertising to
            see how visitors use our website, through behavioural metrics, heatmaps and session replay. This shows us,
            for example, which pages are visited, where people tap or click and how far they scroll. It is collected
            with first- and third-party cookies and similar technology, and includes your device and browser type,
            approximate location and IP address. We use it only to improve the website, not to identify you.
          </p>
          <p>
            <strong>Website statistics (Google Analytics).</strong> We use Google Analytics to count visits and see how
            people find and use our website, for example which pages are viewed, how visitors arrived (such as from a
            Google search) and whether they tap the call, WhatsApp or booking buttons. It uses cookies and similar
            technology and records your device and browser type, approximate location and an online identifier. We see
            this only as combined statistics and do not use it to identify you.
          </p>

          <h2>3. Why we use it</h2>
          <ul>
            <li>To respond to your booking request and confirm, change or remind you about appointments.</li>
            <li>To groom your dog safely, for example by noting skin sensitivities or behaviour you tell us about.</li>
            <li>To answer your questions and handle any complaints.</li>
            <li>
              To understand how visitors use our website and make it easier to use (Microsoft Clarity and Google
              Analytics).
            </li>
            <li>To meet our legal obligations.</li>
          </ul>
          <p>
            We will not use your details for marketing messages unless you separately agree to receive them, and we never
            sell your personal data.
          </p>

          <h2>4. Your consent</h2>
          <p>
            By booking with us you consent to us using your details for the purposes above. You can withdraw
            your consent at any time by contacting us (see section 9). Withdrawing is as easy as giving consent. It
            won&apos;t affect anything we did before you withdrew, but we may not be able to take or keep your booking
            without your phone number.
          </p>

          <h2>5. Who we share it with</h2>
          <p>We only share your details when needed, with:</p>
          <ul>
            <li>
              Service providers that help us run this website and manage bookings (for example our website host and the
              messaging or scheduling tools we use). They may only use your data to provide their service to us.
            </li>
            <li>
              Microsoft, which provides Clarity (see section 2). Microsoft collects and uses this data as described in
              the{" "}
              <a href={msPrivacy} target="_blank" rel="noopener noreferrer" className={link}>
                Microsoft Privacy Statement
              </a>
              , which may include using it to improve and provide its own products, such as advertising.
            </li>
            <li>
              Google, which provides Google Analytics (see section 2). See{" "}
              <a href={googlePartners} target="_blank" rel="noopener noreferrer" className={link}>
                how Google uses information from sites that use its services
              </a>
              .
            </li>
            <li>Government authorities or others, when the law requires it.</li>
          </ul>

          <h2>6. Other websites and services</h2>
          <p>
            The Contact page shows a map from Google Maps, and some buttons open WhatsApp, Instagram or Facebook. These
            services are run by other companies, which may collect data (including cookies) under their own privacy
            policies once you use them.
          </p>
          <p>
            Our website also uses cookies from Microsoft Clarity and Google Analytics (see section 2). Apart from this,
            we do not use cookies for tracking or advertising. You can stop them collecting data by blocking or deleting
            cookies in your browser settings, or with a browser extension that blocks trackers. For Google Analytics you
            can also install the{" "}
            <a href={gaOptOut} target="_blank" rel="noopener noreferrer" className={link}>
              Google Analytics opt-out add-on
            </a>
            . The website will still work.
          </p>

          <h2>7. How long we keep it</h2>
          <p>
            We keep your booking details for as long as you are a customer, and delete them within 12 months of your last
            visit or request, unless the law requires us to keep them longer. If you ask us to delete your data, we will
            do so unless we must keep it by law. Website usage data in Microsoft Clarity is kept only for the limited
            period set by Microsoft&apos;s own terms, and Google Analytics data is deleted after 14 months.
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
