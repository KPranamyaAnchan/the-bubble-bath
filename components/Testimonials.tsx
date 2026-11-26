"use client";

import { useState } from "react";
import Icon from "./Icon";

type Testimonial = { name: string; meta: string; quote: string };

// Review card with paw-shaped dots to switch between reviews.
export default function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const t = items[index];

  return (
    <figure className="relative rounded-panel bg-butter px-6 py-8 text-center shadow-card md:px-12 md:py-10">
      <Icon name="paw" className="absolute -top-6 left-1/2 size-12 -translate-x-1/2 text-pink-soft" />
      <figcaption className="flex items-center justify-center gap-4 text-left">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-pink font-display text-xl font-semibold">
          {t.name.charAt(0)}
        </span>
        <span>
          <span className="block font-semibold">{t.name}</span>
          <span className="block text-sm text-berry">{t.meta}</span>
        </span>
      </figcaption>
      {/* All quotes share one grid cell, so the card keeps the height of the longest and quotes cross-fade */}
      <div className="mt-5 grid">
        {items.map((item, i) => (
          <blockquote
            key={item.name}
            aria-hidden={i !== index}
            className={`font-display text-lg font-medium leading-snug transition-opacity duration-500 [grid-area:1/1] md:text-xl lg:text-2xl ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            “{item.quote}”
          </blockquote>
        ))}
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
    </figure>
  );
}
