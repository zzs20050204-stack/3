import type { Dictionary } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

interface CoreCapabilitiesProps {
  dict: Dictionary;
}

export default function CoreCapabilities({ dict }: CoreCapabilitiesProps) {
  const { capabilities } = dict;

  return (
    <section id="capabilities" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              {capabilities.title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {capabilities.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.items.map((item, idx) => (
            <ScrollReveal key={item.title} delay={idx % 3}>
              <div className="card-hover group p-8 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-primary/30 dark:hover:border-primary/30 transition-colors">
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-primary/10 dark:bg-primary/20 text-3xl mb-5 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
