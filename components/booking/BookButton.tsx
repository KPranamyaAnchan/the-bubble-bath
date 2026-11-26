"use client";

import { buttonClasses, type ButtonStyle } from "../Button";
import { useBooking } from "./BookingProvider";

type Props = ButtonStyle & { children: React.ReactNode; service?: string; onClick?: () => void };

// Any "Book Now" / "Book an appointment" button: opens the booking popup,
// optionally with a service already selected (pass the service title).
export default function BookButton({ children, service, onClick, ...style }: Props) {
  const { openBooking } = useBooking();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={buttonClasses(style)}
      onClick={() => {
        onClick?.();
        openBooking(service);
      }}
    >
      {children}
    </button>
  );
}
