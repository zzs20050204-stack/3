"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

interface FAQProps {
  dict: Dictionary;
}

function FAQItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
        aria-expanded={open}
      >
        <span className="font-semibold text-gray-900 dark:text-white pr-4">{q}</span>
        <svg
          className={`w-5 h-5 shrink-0 text-gray-400 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="px-5 pb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
          {a}
        </div>
      </div>
    </div>
  );
}

export default function FAQ({ dict }: FAQProps) {
  const { faq } = dict;

  return (
    <section id="faq" className="py-24 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              {faq.title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              {faq.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {faq.items.map((item, idx) => (
            <ScrollReveal key={idx} delay={idx % 4}>
              <FAQItem q={item.q} a={item.a} defaultOpen={idx === 0} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
