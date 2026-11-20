"use client";

import { useState } from "react";
import Icon from "./Icon";

type Faq = { q: string; a: string };

// Accordion that smoothly expands/collapses each answer (grid-rows 0fr -> 1fr transition).
export default function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="reveal mx-auto max-w-3xl space-y-3">
      {items.map((faq, i) => {
        const isOpen = open === i;
        const panelId = `faq-panel-${i}`;
        const buttonId = `faq-button-${i}`;
        return (
          <li
            key={faq.q}
            className={`rounded-card border-2 transition-colors duration-300 ${
              isOpen ? "border-pink-soft bg-white" : "border-line bg-butter"
            }`}
          >
            <h2>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-4 text-left font-display text-base font-semibold md:p-5 md:text-lg"
              >
                {faq.q}
                <span
                  className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-sun transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  <Icon name="plus" className="size-3.5" />
                </span>
              </button>
            </h2>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-4 pb-5 text-sm leading-relaxed text-body md:px-5 md:text-[15px]">{faq.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
