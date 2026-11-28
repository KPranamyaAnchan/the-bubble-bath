"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import Bubble from "../Bubble";
import Highlight from "../Highlight";
import Icon from "../Icon";
import { bookingChecklist, whatsappBookingLink } from "@/lib/booking";
import { site } from "@/lib/data";

type BookingContext = {
  openBooking: (service?: string) => void; // open the booking popup (optionally for a specific service)
};

const Ctx = createContext<BookingContext | null>(null);

export function useBooking() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}

// Holds the site-wide booking popup (rendered once in the layout). Booking is by call or WhatsApp.
export default function BookingProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState<string>();

  const openBooking = useCallback((s?: string) => {
    setService(s);
    dialogRef.current?.showModal();
  }, []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);
  const close = () => dialogRef.current?.close();

  return (
    <Ctx.Provider value={value}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby="booking-title"
        // Clicking the dimmed area outside the box closes it
        onClick={(e) => e.target === e.currentTarget && close()}
        className="popup m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-panel bg-white p-0 text-ink shadow-card backdrop:bg-ink/55"
      >
        <div className="relative grid md:grid-cols-2">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-butter transition hover:rotate-90 hover:bg-sun"
          >
            <Icon name="close" className="size-5" />
          </button>

          {/* Left: brand panel */}
          <aside className="relative flex flex-col overflow-hidden bg-butter p-6 pr-16 md:p-9 md:pr-9">
            <Image src={site.logo} alt="" width={64} height={64} className="size-12 md:size-14" />
            <h2 id="booking-title" className="mt-4 text-2xl md:text-[1.75rem]">
              Book a <Highlight>bubble</Highlight> bath
            </h2>
            <p className="mt-2 max-w-sm text-sm text-body md:text-[15px]">
              Call or WhatsApp us and we&apos;ll find a slot that suits your pup.
            </p>

            <ul className="relative z-10 mt-6 space-y-3 text-sm md:mt-auto md:pt-16">
              <li className="flex items-center gap-2.5">
                <Icon name="clock" className="size-4 shrink-0" />
                {site.hours.join(" · ")}
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="pin" className="size-4 shrink-0" />
                Whitefield, Bengaluru{/* · Free parking (removed for now) */}
              </li>
            </ul>
            <Bubble className="-bottom-14 -right-12 hidden size-44 md:block" />
            <Bubble className="bottom-32 right-28 hidden size-12 md:block" />
          </aside>

          {/* Right: ways to book */}
          <div className="p-6 md:p-9 md:pt-16">
            <p className="text-eyebrow uppercase text-berry">Choose how to book</p>
            {service && (
              <p className="mt-1 text-sm text-body">
                For: <span className="font-semibold text-ink">{service}</span>
              </p>
            )}

            <div className="mt-4 grid gap-3">
              <a
                href={site.phoneHref}
                className="flex items-center gap-4 rounded-card border-2 border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-pink"
              >
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-sun">
                  <Icon name="phone" className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold">Call us</span>
                  <span className="block text-sm text-body">{site.phone}</span>
                </span>
              </a>

              <a
                href={whatsappBookingLink(service)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-card bg-pink p-4 transition hover:-translate-y-0.5 hover:brightness-105"
              >
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-sun">
                  <Icon name="whatsapp" className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold">WhatsApp us</span>
                  <span className="block text-sm text-ink/80">Message to book a slot</span>
                </span>
              </a>
            </div>

            <div className="mt-4 rounded-card bg-cream p-4 md:p-5">
              <p className="font-display font-semibold">Have these ready</p>
              <ul className="mt-2 space-y-1.5 text-sm text-body">
                {bookingChecklist.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Icon name="paw" className="size-3.5 shrink-0 text-pink" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}
