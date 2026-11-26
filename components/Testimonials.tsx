"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

type Testimonial = { name: string; meta: string; quote: string };

const AUTOPLAY_MS = 5000;

// Review carousel: slides to the next review every 5 seconds, pauses while hovered or focused,
// and paw buttons jump to a review (filled paw = the review on show).
export default function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Restarts after every slide change, so a click on a paw gives that review a full 5 seconds.
  useEffect(() => {
    if (items.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % items.length), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, items.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Customer reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative rounded-panel bg-butter py-8 text-center shadow-card md:py-10"
    >
      <Icon name="paw" className="absolute -top-6 left-1/2 size-12 -translate-x-1/2 text-pink-soft" />

      {/* Sliding track: every review sits side by side; the track moves one card width per step */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {items.map((item, i) => (
            <figure
              key={item.name}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${items.length}`}
              aria-hidden={i !== index}
              className="w-full shrink-0 px-6 md:px-12"
            >
              <figcaption className="flex items-center justify-center gap-4 text-left">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-pink font-display text-xl font-semibold">
                  {item.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold">{item.name}</span>
                  <span className="block text-sm text-berry">{item.meta}</span>
                </span>
              </figcaption>
              <blockquote className="mt-5 font-display text-lg font-medium leading-snug md:text-xl lg:text-2xl">
                “{item.quote}”
              </blockquote>
            </figure>
          ))}
        </div>
      </div>

      {items.length > 1 && (
        <div className="mt-6 flex justify-center gap-4">
          {items.map((item, i) => {
            const active = i === index;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show review ${i + 1} of ${items.length}, by ${item.name}`}
                aria-pressed={active}
                className={`rounded-full p-1 text-pink transition hover:scale-110 ${active ? "" : "opacity-70 hover:opacity-100"}`}
              >
                {/* Filled paw = review on show, outline paws = the others */}
                <Icon name={active ? "paw" : "paw-outline"} className="size-6" />
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
