"use client";

import BookingForm from "./BookingForm";
import { useBooking } from "./BookingProvider";

// Contact page version of the booking form; shows the same "Request sent!" popup on success.
export default function ContactBookingForm() {
  const { showSuccess } = useBooking();
  return <BookingForm variant="page" onSent={showSuccess} />;
}
