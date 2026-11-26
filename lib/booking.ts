// Shared booking types and helpers (used by the booking form, popups and /api/booking).
import { services, site } from "./data";

export const dogSizes = ["Small", "Large", "Giant"] as const;
export const timeSlots = ["Morning", "Afternoon", "Evening"] as const;

export type BookingRequest = {
  name: string;
  phone: string;
  dogName: string;
  breed: string;
  size?: string;
  service: string;
  date: string;
  time?: string;
  notes?: string;
};

const trim = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Cleans up a submitted request and returns it with a list of problems (empty when valid).
export function validateBooking(input: Record<string, unknown>): { data: BookingRequest; errors: string[] } {
  const data: BookingRequest = {
    name: trim(input.name, 80),
    phone: trim(input.phone, 20),
    dogName: trim(input.dogName, 60),
    breed: trim(input.breed, 60),
    size: trim(input.size, 10) || undefined,
    service: trim(input.service, 60),
    date: trim(input.date, 10),
    time: trim(input.time, 12) || undefined,
    notes: trim(input.notes, 1000) || undefined,
  };
  const errors: string[] = [];
  if (!data.name) errors.push("Please add your name.");
  if (data.phone.replace(/\D/g, "").length < 10) errors.push("Please add a valid phone number.");
  if (!services.some((s) => s.title === data.service)) errors.push("Please choose a service.");
  if (data.size && !dogSizes.includes(data.size as (typeof dogSizes)[number])) errors.push("Please choose a dog size.");
  if (data.time && !timeSlots.includes(data.time as (typeof timeSlots)[number])) errors.push("Please choose a time.");
  if (data.date && !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) errors.push("Please pick a valid date.");
  return { data, errors };
}

// WhatsApp link to the salon, pre-filled with the booking details when we have them.
export function whatsappBookingLink(b?: Partial<BookingRequest>) {
  if (!b?.name) return site.whatsapp;
  const lines = [
    `Hi ${site.name}! I'd like to book a groom.`,
    `Name: ${b.name}`,
    b.dogName && `Dog: ${b.dogName}${b.breed ? ` (${b.breed})` : ""}`,
    b.size && `Size: ${b.size}`,
    b.service && `Service: ${b.service}`,
    b.date && `Preferred date: ${b.date}`,
    b.time && `Preferred time: ${b.time}`,
    b.notes && `Notes: ${b.notes}`,
  ].filter(Boolean);
  return `${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}
