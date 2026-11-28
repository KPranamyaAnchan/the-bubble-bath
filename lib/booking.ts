// Booking happens by phone or WhatsApp (there is no online form).
import { site } from "./data";

// What we ask people to have ready when they call or message.
export const bookingChecklist = [
  "Your pup's name, breed and size",
  "The service you'd like",
  "A preferred day and time",
];

// WhatsApp link to the salon with a short message already typed in,
// including the service when the visitor came from a "Book this service" button.
export function whatsappBookingLink(service?: string) {
  const text = service
    ? `Hi ${site.name}! I'd like to book a ${service} for my pup.\nName:\nBreed and size:\nPreferred day and time:`
    : `Hi ${site.name}! I'd like to book a groom for my pup.\nName:\nBreed and size:\nService:\nPreferred day and time:`;
  return `${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
