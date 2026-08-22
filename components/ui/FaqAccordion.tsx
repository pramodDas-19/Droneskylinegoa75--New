"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  faqs: FaqItem[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First open by default

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className={`rounded-2xl transition-all duration-300 border ${
              isOpen
                ? "bg-white border-sky-300 shadow-xl shadow-sky-600/10 scale-[1.01]"
                : "bg-white border-slate-200 shadow-md hover:shadow-lg hover:border-slate-300"
            }`}
          >
            <button
              onClick={() => toggleFaq(index)}
              className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer"
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-3.5 sm:gap-4">
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center font-telemetry font-black text-xs shrink-0 transition-colors ${
                    isOpen
                      ? "bg-sky-600 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  0{index + 1}
                </span>
                <span className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                  {faq.question}
                </span>
              </div>

              <div
                className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                  isOpen
                    ? "bg-slate-900 text-white border-slate-900 rotate-180"
                    : "bg-slate-50 text-slate-700 border-slate-200"
                }`}
              >
                <ChevronDown className="w-4 h-4 stroke-3" />
              </div>
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-6 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed font-medium border-t border-slate-100 animate-in fade-in slide-in-from-top-1 duration-200">
                <div className="pl-11 sm:pl-12 text-slate-700 font-normal">
                  {faq.answer}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
