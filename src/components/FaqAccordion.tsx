"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  topic: string;
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? "bg-white border-gold/60 shadow-sm"
                : "bg-white border-border-warm hover:border-gold/40"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
            >
              <div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-gold-dark mb-1">
                  {item.topic}
                </span>
                <h2 className="font-heading text-base sm:text-lg font-semibold text-navy">
                  {item.question}
                </h2>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-gold-dark shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-muted leading-relaxed border-t border-border-warm/60">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

