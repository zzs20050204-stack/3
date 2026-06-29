import type { Dictionary } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

interface FeaturesProps {
  dict: Dictionary;
}

export default function Features({ dict }: FeaturesProps) {
  const { features } = dict;

  return (
    <section id="features" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              {features.title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {features.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-12">
          {features.items.map((item, idx) => {
            const isReverse = idx % 2 === 1;
            return (
              <ScrollReveal key={item.title} delay={idx % 2}>
                <div
                  className={`flex flex-col ${
                    isReverse ? "lg:flex-row-reverse" : "lg:flex-row"
                  } gap-8 lg:gap-16 items-center`}
                >
                  {/* Visual placeholder for illustration */}
                  <div className="w-full lg:w-1/2 flex-shrink-0">
                    <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 dark:from-primary/20 dark:to-accent/20 border border-primary/20 dark:border-primary/30 flex items-center justify-center overflow-hidden">
                      <div className="text-center p-8">
                        <span className="text-6xl mb-4 block">{item.icon}</span>
                        <div className="flex flex-wrap gap-2 justify-center">
                          {item.highlights.map((h) => (
                            <span
                              key={h}
                              className="px-3 py-1.5 text-xs font-medium rounded-full bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="w-full lg:w-1/2">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl">{item.icon}</span>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.highlights.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-light"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
