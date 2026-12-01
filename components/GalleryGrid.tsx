"use client";

import Image from "next/image";
import { useState } from "react";
import BeforeAfterCard from "./BeforeAfterCard";
import type { GalleryCategory, galleryItems } from "@/lib/data";

type Item = (typeof galleryItems)[number];
const filters: ("All" | GalleryCategory)[] = ["All", "Dogs", "Before/After", "Salon"];

// Filter pills + masonry grid of photo cards.
export default function GalleryGrid({ items }: { items: Item[] }) {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const visible = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <>
      <div role="group" aria-label="Filter photos" className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {/* Only show categories that have at least one photo */}
        {filters.filter((f) => f === "All" || items.some((i) => i.category === f)).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={`rounded-full border-2 border-ink px-5 py-2 text-sm font-semibold transition ${
              active === f ? "bg-ink text-white" : "bg-white hover:bg-ink/5"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="mt-6 columns-1 gap-4 sm:columns-2 md:columns-3 lg:mt-8 lg:columns-4">
        {visible.map((item) => (
          <li key={item.title} className="reveal mb-4 break-inside-avoid">
            {item.before ? (
              <BeforeAfterCard
                before={{ src: item.before.image, alt: item.before.alt }}
                after={{ src: item.image, alt: item.alt ?? item.title }}
                caption={item.title}
                category={item.category}
              />
            ) : (
            <figure className="group rounded-card bg-white p-2.5 shadow-card">
              {/* The photo zooms in slightly on hover; the frame clips it */}
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src={item.image}
                  alt={item.alt ?? item.title}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-1.5 pb-1 pt-3 text-sm font-semibold">
                {item.title}
                <span className="shrink-0 rounded-full bg-blush px-2.5 py-1 text-xs text-berry">{item.category}</span>
              </figcaption>
            </figure>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
