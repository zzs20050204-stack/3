import type { Dictionary } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

interface UseCasesProps {
  dict: Dictionary;
}

export default function UseCases({ dict }: UseCasesProps) {
  const { useCases } = dict;

  return (
    <section id="useCases" className="py-24 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              {useCases.title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {useCases.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.categories.map((cat, idx) => (
            <ScrollReveal key={cat.title} delay={idx % 3}>
              <div className="card-hover p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">{cat.icon}</span>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {cat.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {cat.items.map((item) => (
                    <li key={item.title} className="text-sm">
                      <span className="font-semibold text-gray-800 dark:text-gray-200">
                        {item.title}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">
                        {" — "}{item.desc}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
