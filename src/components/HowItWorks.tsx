import type { Dictionary } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

interface HowItWorksProps {
  dict: Dictionary;
}

export default function HowItWorks({ dict }: HowItWorksProps) {
  const { howItWorks } = dict;

  return (
    <section id="howItWorks" className="py-24 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              {howItWorks.title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {howItWorks.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary -translate-y-1/2 opacity-30" />

          <div className="grid lg:grid-cols-3 gap-8">
            {howItWorks.steps.map((step, idx) => (
              <ScrollReveal key={step.step} delay={idx}>
                <div className="relative text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white dark:bg-gray-800 border-4 border-primary/20 dark:border-primary/30 text-primary dark:text-primary-light text-2xl font-extrabold mb-6 shadow-lg shadow-primary/10">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3 leading-relaxed">
                    {step.description}
                  </p>
                  <p className="text-sm text-gray-400 dark:text-gray-500 italic">
                    {step.details}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
