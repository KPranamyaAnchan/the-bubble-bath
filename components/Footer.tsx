import Link from "next/link";
import Icon from "./Icon";
import Logo from "./Logo";
import { navLinks, site } from "@/lib/data";

const quickLinks = navLinks.filter((l) => ["/about", "/services", "/gallery", "/blogs", "/faqs"].includes(l.href));

const socials = [
  { href: site.instagram, label: "Instagram", icon: "instagram" as const },
  { href: site.facebook, label: "Facebook", icon: "facebook" as const },
  { href: site.whatsapp, label: "WhatsApp", icon: "whatsapp" as const },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1760px] px-6 pt-12 md:px-12 md:pt-16 lg:px-20 lg:pt-16">
        {/* On desktop the four columns size to their content and spread with equal gaps between them */}
        <div className="grid gap-10 sm:grid-cols-2 lg:flex lg:justify-between lg:gap-12">
          <div className="lg:max-w-60">
            <Logo size="lg" />
            <p className="mt-4 font-display text-xl font-semibold">{site.name}</p>
            <p className="mt-1 text-base text-white/90">{site.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-base font-semibold text-sun">Quick links</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-sun">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:max-w-xs">
            <h2 className="font-display text-base font-semibold text-sun">Contact</h2>
            <address className="mt-4 space-y-2.5 text-[15px] not-italic leading-relaxed">
              <p>
                <a href={site.phoneHref} className="hover:text-sun">
                  {site.phone}
                </a>
              </p>
              <p>{site.address}</p>
            </address>
          </div>

          <div>
            <h2 className="font-display text-base font-semibold text-sun">Hours</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {site.hours.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <h2 className="mt-6 font-display text-base font-semibold text-sun">Socials</h2>
            <ul className="mt-4 flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-white/40 transition hover:border-sun hover:text-sun"
                  >
                    <Icon name={s.icon} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-white/70 sm:flex-row sm:justify-between lg:mt-14">
          <p>
            © 2026 {site.name} (TBB)
            {/* Privacy Policy is switched off until it's approved. To bring it back, rename app/_privacy
                to app/privacy and uncomment this link (plus the one in sitemap.ts).
            {" · "}
            <Link href="/privacy" className="hover:text-sun">
              Privacy Policy
            </Link> */}
            {" · "}
            Designed by{" "}
            <a href="https://www.brandquake.co.in/" target="_blank" rel="noopener noreferrer" className="hover:text-sun">
              Brandquake
            </a>
          </p>
          <p>Dog grooming salon · Whitefield, Bengaluru</p>
        </div>
      </div>
    </footer>
  );
}
