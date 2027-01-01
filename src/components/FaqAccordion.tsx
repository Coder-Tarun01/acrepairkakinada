'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/data/siteData';

interface FaqAccordionProps {
  items: FaqItem[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3.5">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const headingId = `faq-question-${idx}`;
        const panelId = `faq-answer-${idx}`;

        return (
          <div
            key={faq.question}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? 'bg-[#F8FAFC] border-[#0284C7]/50'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <button
              id={headingId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="text-base font-bold text-[#0F172A]">{faq.question}</span>
              <ChevronDown
                aria-hidden="true"
                className={`w-5 h-5 text-[#0369A1] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headingId}
              hidden={!isOpen}
              className="px-6 pb-5 text-sm sm:text-base text-[#475569] leading-relaxed"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
};
