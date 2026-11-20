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
      <blockquote className="mt-5 font-display text-lg font-medium leading-snug md:text-xl lg:text-2xl">
        “{t.quote}”
      </blockquote>
      {items.length > 1 && (
        <div className="mt-6 flex justify-center gap-6">
          {items.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show review ${i + 1}`}
              aria-current={i === index}
              className={i === index ? "text-pink" : "text-pink/40 hover:text-pink/70"}
            >
              <Icon name="paw" className="size-5" />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
