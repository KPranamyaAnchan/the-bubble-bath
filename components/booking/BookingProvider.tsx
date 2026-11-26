"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { buttonClasses } from "../Button";
import Bubble from "../Bubble";
import Highlight from "../Highlight";
import Icon from "../Icon";
import BookingForm from "./BookingForm";
import { whatsappBookingLink, type BookingRequest } from "@/lib/booking";
import { site } from "@/lib/data";

type BookingContext = {
  openBooking: (service?: string) => void; // open the booking popup (optionally with a service picked)
  showSuccess: (data: BookingRequest) => void; // show the "Request sent!" popup
};

const Ctx = createContext<BookingContext | null>(null);

export function useBooking() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close"
      className="absolute right-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-butter transition hover:rotate-90 hover:bg-sun"
    >
      <Icon name="close" className="size-5" />
    </button>
  );
}

// Holds the booking popup and the success popup for the whole site (rendered once in the layout).
export default function BookingProvider({ children }: { children: React.ReactNode }) {
  const bookingRef = useRef<HTMLDialogElement>(null);
  const successRef = useRef<HTMLDialogElement>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [service, setService] = useState<string>();
  const [formKey, setFormKey] = useState(0);
  const [sent, setSent] = useState<BookingRequest>();

  const openBooking = useCallback((s?: string) => {
    successRef.current?.close();
    setService(s);
    setFormKey((k) => k + 1); // fresh form each time
    setBookingOpen(true);
    bookingRef.current?.showModal();
  }, []);

  const showSuccess = useCallback((data: BookingRequest) => {
    setSent(data);
    bookingRef.current?.close();
    successRef.current?.showModal();
  }, []);

  const value = useMemo(() => ({ openBooking, showSuccess }), [openBooking, showSuccess]);

  // Clicking the dimmed area outside the box closes a popup.
  const closeOnBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };

  return (
    <Ctx.Provider value={value}>
      {children}

      {/* Booking popup */}
      <dialog
        ref={bookingRef}
        aria-labelledby="booking-title"
        onClose={() => setBookingOpen(false)}
        onClick={closeOnBackdrop}
        className="popup m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-panel bg-white p-0 text-ink shadow-card backdrop:bg-ink/55 md:overflow-hidden"
      >
        <div className="relative grid md:grid-cols-[0.95fr_1.05fr]">
          <CloseButton onClick={() => bookingRef.current?.close()} />

          <aside className="relative flex flex-col overflow-hidden bg-butter p-6 pr-16 md:p-8 md:pr-8">
            <Image src={site.logo} alt="" width={64} height={64} className="size-12 md:size-14" />
            <h2 id="booking-title" className="mt-4 text-2xl md:text-[1.75rem]">
              Book a <Highlight>bubble</Highlight> bath
            </h2>
            <p className="mt-2 text-sm text-body md:text-[15px]">Send a request and we&apos;ll call to confirm your slot.</p>

            <ul className="relative z-10 mt-6 space-y-3 text-sm md:mt-auto md:pt-10">
              <li className="flex items-center gap-2.5">
                <Icon name="clock" className="size-4 shrink-0" />
                {site.hours.join(" · ")}
              </li>
              <li className="flex items-center gap-2.5 font-semibold">
                <Icon name="phone" className="size-4 shrink-0" />
                <span>
                  Prefer to call?{" "}
                  <a href={site.phoneHref} className="underline-offset-2 hover:underline">
                    {site.phone}
                  </a>
                </span>
              </li>
            </ul>
            <Bubble className="-bottom-12 -right-10 hidden size-40 md:block" />
            <Bubble className="bottom-24 right-24 hidden size-12 md:block" />
          </aside>

          <div className="p-6 md:max-h-[calc(100dvh-2rem)] md:overflow-y-auto md:p-8 md:pt-14">
            {bookingOpen && <BookingForm key={formKey} variant="modal" defaultService={service} onSent={showSuccess} />}
          </div>
        </div>
      </dialog>

      {/* "Request sent!" popup */}
      <dialog
        ref={successRef}
        aria-labelledby="success-title"
        onClick={closeOnBackdrop}
        className="popup m-auto w-[calc(100%-2rem)] max-w-md rounded-panel bg-white p-0 text-ink shadow-card backdrop:bg-ink/55"
      >
        <div className="relative px-6 py-10 text-center md:px-12">
          <CloseButton onClick={() => successRef.current?.close()} />
          <span className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-sun">
            <Icon name="paw" className="size-8" />
          </span>
          <h2 id="success-title" className="mt-4 text-2xl">
            Request sent!
          </h2>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-body md:text-[15px]">
            Thanks! We&apos;ll call you within a few hours during working hours to confirm your slot.
          </p>
          <div className="mx-auto mt-6 grid max-w-xs gap-3">
            <a
              href={whatsappBookingLink(sent)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "pink", size: "lg", className: "w-full" })}
            >
              <Icon name="whatsapp" className="size-4" /> Chat on WhatsApp
            </a>
            <Link
              href="/"
              onClick={() => successRef.current?.close()}
              className={buttonClasses({ variant: "outline", size: "lg", className: "w-full" })}
            >
              Back to home
            </Link>
            <button
              type="button"
              onClick={() => openBooking(sent?.service)}
              className="mt-1 text-sm font-semibold text-berry underline underline-offset-4 hover:text-ink"
            >
              Book another pup
            </button>
          </div>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}
