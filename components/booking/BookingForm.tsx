"use client";

import { useEffect, useId, useRef, useState } from "react";
import { buttonClasses } from "../Button";
import { dogSizes, timeSlots, whatsappBookingLink, type BookingRequest } from "@/lib/booking";
import { services, site } from "@/lib/data";

type Props = {
  // "modal": one column with dog size + time chips (booking popup).
  // "page": three-column grid with a notes box (Contact page).
  variant: "modal" | "page";
  defaultService?: string;
  onSent: (data: BookingRequest) => void;
};

const fieldClasses =
  "w-full rounded-xl border-2 border-line bg-cream px-4 py-2.5 text-[15px] text-ink outline-none transition placeholder:text-body/50 focus:border-pink";
const labelClasses = "mb-1.5 block text-sm font-semibold text-ink";

function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// Pill-style radio group (Dog size, Time).
function ChipGroup({ label, name, options }: { label: string; name: string; options: readonly string[] }) {
  return (
    <fieldset>
      <legend className={labelClasses}>{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt, i) => (
          <label key={opt} className="cursor-pointer">
            <input type="radio" name={name} value={opt} defaultChecked={i === 0} className="peer sr-only" />
            <span className="inline-block rounded-full border-2 border-pink-soft bg-white px-4 py-1.5 text-sm font-semibold transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-pink hover:border-pink">
              {opt}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function BookingForm({ variant, defaultService, onSent }: Props) {
  const id = useId();
  const dateRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<Partial<BookingRequest>>();

  // Don't allow dates in the past (set after load so server and browser HTML match).
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = localToday();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setDraft(data);
    setStatus("sending");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("idle");
      form.reset();
      onSent(data as unknown as BookingRequest);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  const page = variant === "page";
  const field = (key: string) => `${id}-${key}`;

  return (
    <form onSubmit={handleSubmit} className={page ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3" : "grid gap-4"}>
      {/* Honeypot: hidden from people, catches spam bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div>
        <label htmlFor={field("name")} className={labelClasses}>
          Your name
        </label>
        <input id={field("name")} name="name" required autoComplete="name" className={fieldClasses} />
      </div>
      <div>
        <label htmlFor={field("phone")} className={labelClasses}>
          Phone
        </label>
        <input
          id={field("phone")}
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          pattern="[0-9+()\s-]{10,}"
          className={fieldClasses}
        />
      </div>
      <div>
        <label htmlFor={field("dog")} className={labelClasses}>
          Dog&apos;s name
        </label>
        <input id={field("dog")} name="dogName" className={fieldClasses} />
      </div>
      <div>
        <label htmlFor={field("breed")} className={labelClasses}>
          Breed
        </label>
        <input id={field("breed")} name="breed" className={fieldClasses} />
      </div>

      {!page && <ChipGroup label="Dog size" name="size" options={dogSizes} />}

      <div>
        <label htmlFor={field("service")} className={labelClasses}>
          Service
        </label>
        <div className="relative">
          <select
            id={field("service")}
            name="service"
            required
            defaultValue={defaultService ?? services[0].title}
            className={`${fieldClasses} cursor-pointer appearance-none pr-10`}
          >
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="pointer-events-none absolute right-3.5 top-1/2 size-[18px] -translate-y-1/2"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>
      <div>
        <label htmlFor={field("date")} className={labelClasses}>
          Preferred date
        </label>
        <input ref={dateRef} id={field("date")} name="date" type="date" className={fieldClasses} />
      </div>

      {!page && <ChipGroup label="Time" name="time" options={timeSlots} />}

      {page && (
        <div className="sm:col-span-2 xl:col-span-3">
          <label htmlFor={field("notes")} className={labelClasses}>
            Anything we should know?
          </label>
          <textarea id={field("notes")} name="notes" rows={4} className={`${fieldClasses} resize-y`} />
        </div>
      )}

      <div className={page ? "sm:col-span-2 xl:col-span-3" : ""}>
        <button
          type="submit"
          disabled={status === "sending"}
          className={buttonClasses({ variant: "pink", size: "lg", className: "mt-1 w-full py-3!" })}
        >
          {status === "sending" ? "Sending…" : page ? "Send request" : "Request booking"}
        </button>

        <div aria-live="polite" className="mt-3 text-center text-sm">
          {status === "error" ? (
            <p className="rounded-xl bg-blush px-4 py-3 text-berry">
              {error} Please{" "}
              <a href={site.phoneHref} className="font-semibold underline">
                call us
              </a>{" "}
              or{" "}
              <a href={whatsappBookingLink(draft)} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                send it on WhatsApp
              </a>
              .
            </p>
          ) : (
            page && (
              <p className="text-berry">
                We usually reply within a few hours during working hours ({site.hours[0].replace(": ", ", ")}). For quick
                bookings, call {site.phone}.
              </p>
            )
          )}
        </div>
        {/* Consent line, switched off with the Privacy Policy page (app/_privacy). Uncomment when it goes live.
        <p className="mt-2 text-center text-xs text-body">
          By sending this request, you agree to us using your details to arrange your booking, as described in our{" "}
          <Link href="/privacy" target="_blank" className="font-semibold text-berry underline-offset-2 hover:underline">
            Privacy Policy
          </Link>
          .
        </p> */}
      </div>
    </form>
  );
}
