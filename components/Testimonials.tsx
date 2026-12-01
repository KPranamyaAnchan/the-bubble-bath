"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

type Testimonial = { name: string; meta: string; quote: string; rating?: number };

const AUTOPLAY_MS = 5000;

// Review carousel: slides to the next review every 5 seconds and loops, always moving forward.
// Paw buttons jump to a review (filled paw = the review on show). It only pauses while a
// keyboard user is on the paws.
export default function Testimonials({ items }: { items: Testimonial[] }) {
  const count = items.length;
  // `pos` is the slide the track shows. Slide `count` is a copy of the first review placed at the
  // end: the track slides forward onto it, then jumps (without animating) back to the real first
  // review, so the loop never rewinds through every review.
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [keyboardPaused, setKeyboardPaused] = useState(false);
  const index = pos % count; // the review on show

  const jumpToStart = () => {
    setAnimate(false);
    setPos(0);
  };

  // Restarts after every slide change, so a click on a paw gives that review a full 5 seconds.
  useEffect(() => {
    if (count < 2 || keyboardPaused || pos === count) return;
    const timer = window.setTimeout(() => setPos((p) => p + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [pos, keyboardPaused, count]);

  // Backup for the jump back to the start, in case the browser skips the transitionend event
  // (e.g. in a background tab). The slide itself takes 0.7s.
  useEffect(() => {
    if (pos !== count) return;
    const timer = window.setTimeout(jumpToStart, 800);
    return () => window.clearTimeout(timer);
  }, [pos, count]);

  // After the instant jump back to the start, switch the sliding animation back on.
  useEffect(() => {
    if (animate) return;
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(frame);
  }, [animate]);

  const slides = count > 1 ? [...items, items[0]] : items;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Customer reviews"
      onFocus={(e) => setKeyboardPaused(e.target.matches(":focus-visible"))}
      onBlur={() => setKeyboardPaused(false)}
      className="relative rounded-panel bg-butter py-8 text-center shadow-card md:py-10"
    >
      <Icon name="paw" className="absolute -top-6 left-1/2 size-12 -translate-x-1/2 text-pink-soft" />

      {/* Sliding track: every review sits side by side; the track moves one card width per step */}
      <div className="overflow-hidden">
        <div
          className={`review-track flex ${animate ? "" : "no-anim"}`}
          style={{ transform: `translateX(-${pos * 100}%)` }}
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget && pos === count) jumpToStart();
          }}
        >
          {slides.map((item, i) => {
            const isCopy = i === count;
            return (
              <figure
                key={isCopy ? "loop-copy" : item.name}
                aria-roledescription={isCopy ? undefined : "slide"}
                aria-label={isCopy ? undefined : `${i + 1} of ${count}`}
                aria-hidden={isCopy || i !== index}
                className="w-full shrink-0 px-6 md:px-12"
              >
                <figcaption className="flex items-center justify-center gap-4 text-left">
                  <span className="inline-flex size-12 items-center justify-center rounded-full bg-pink font-display text-xl font-semibold">
                    {item.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold">{item.name}</span>
                    <span className="block text-sm text-berry">{item.meta}</span>
                    {item.rating && (
                      <span className="mt-1 flex gap-0.5 text-pink" role="img" aria-label={`${item.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }, (_, s) => (
                          <Icon key={s} name="star" className={`size-4 ${s < item.rating! ? "" : "opacity-25"}`} />
                        ))}
                      </span>
                    )}
                  </span>
                </figcaption>
                <blockquote className="mt-5 font-display text-lg font-medium leading-snug md:text-xl lg:text-2xl">
                  “{item.quote}”
                </blockquote>
              </figure>
            );
          })}
        </div>
      </div>

      {count > 1 && (
        // Five paws show: the one on show (centre, filled), its neighbours, and two faint outer paws
        // that hint there are more. Every paw sits at its distance from the review on show, so when
        // the review changes they all slide along like a revolving wheel, fading in and out at the edges.
        <div className="relative mx-auto mt-6 h-10 w-60">
          {items.map((item, i) => {
            let offset = (i - index + count) % count;
            if (offset > count / 2) offset -= count;
            const active = offset === 0;
            const distance = Math.abs(offset);
            const shown = distance <= 2;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setPos(i)}
                aria-label={`Show review ${i + 1} of ${count}, by ${item.name}`}
                aria-pressed={active}
                aria-hidden={!shown}
                tabIndex={shown ? 0 : -1}
                style={{ transform: `translate(calc(-50% + ${offset * 48}px), -50%)` }}
                className={`absolute left-1/2 top-1/2 rounded-full p-1 transition-[transform,opacity,color] duration-700 ease-in-out ${
                  distance <= 1 ? "opacity-100" : shown ? "opacity-35" : "pointer-events-none opacity-0"
                } ${active ? "text-pink" : "text-berry/60 hover:text-berry"}`}
              >
                {/* Bigger filled paw = review on show, thin outline paws = the others */}
                <Icon name={active ? "paw" : "paw-outline"} className={`transition-all duration-700 ${active ? "size-8" : "size-6"}`} />
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
