"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "./Button";
import Icon from "./Icon";
import Logo from "./Logo";
import { navLinks, site } from "@/lib/data";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Header() {
  const pathname = usePathname();
  // The menu remembers the page it was opened on, so it closes itself after navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (value: boolean) => setOpenOn(value ? pathname : null);

  // Stop the page scrolling behind the open menu.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white">
      <div className="mx-auto flex h-16 max-w-[1760px] items-center justify-between gap-6 px-6 md:px-12 lg:h-[76px] lg:px-20">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-14">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 text-[15px] transition hover:text-berry ${
                      active
                        ? "font-semibold after:absolute after:inset-x-[-12px] after:-bottom-2 after:h-0.5 after:rounded-full after:bg-pink"
                        : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button href={site.bookHref}>
              <span className="xl:hidden">Book Now</span>
              <span className="hidden xl:inline">Book an appointment</span>
            </Button>
          </div>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border-2 border-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} className="size-5" />
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-butter px-6 pb-10 pt-6 md:px-12 lg:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <ul className="space-y-1">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-card px-4 py-4 font-display text-2xl font-semibold ${
                    active ? "bg-white text-berry" : "hover:bg-white/60"
                  }`}
                >
                  {link.label}
                  <Icon name="arrow" className="size-5" />
                </Link>
              </li>
            );
          })}
        </ul>
        <div onClick={() => setOpen(false)}>
          <Button href={site.bookHref} size="lg" className="mt-8 w-full">
            Book an appointment
          </Button>
        </div>
      </nav>
    </header>
  );
}
