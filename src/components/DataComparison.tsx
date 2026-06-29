import type { Dictionary } from "@/lib/i18n";
import ScrollReveal from "./ScrollReveal";

interface DataComparisonProps {
  dict: Dictionary;
}

export default function DataComparison({ dict }: DataComparisonProps) {
  const { data } = dict;

  return (
    <section id="data" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              {data.title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {data.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {data.metrics.map((m, idx) => (
            <ScrollReveal key={m.label} delay={idx}>
              <div className="card-hover p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 border border-primary/10 dark:border-primary/20 text-center">
                <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  {m.value}
                </div>
                <div className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
                  {m.label}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {m.desc}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Comparison table */}
        <ScrollReveal>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            {data.comparison.title}
          </h3>
        </ScrollReveal>

        <ScrollReveal>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800">
                  {data.comparison.headers.map((h, idx) => (
                    <th
                      key={h}
                      className={`px-6 py-4 font-semibold text-gray-900 dark:text-white ${
                        idx === 1 ? "bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-light" : ""
                      } ${idx === 0 ? "text-left" : "text-center"}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {data.comparison.rows.map((row, ridx) => (
                  <tr
                    key={row[0]}
                    className={`${
                      ridx % 2 === 0 ? "bg-white dark:bg-gray-900" : "bg-gray-50/50 dark:bg-gray-800/50"
                    } hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors`}
                  >
                    {row.map((cell, cidx) => (
                      <td
                        key={cidx}
                        className={`px-6 py-4 ${
                          cidx === 1
                            ? "font-semibold bg-primary/5 dark:bg-primary/10 text-primary dark:text-primary-light text-center"
                            : cidx === 0
                            ? "text-gray-700 dark:text-gray-300 font-medium"
                            : "text-center text-gray-600 dark:text-gray-400"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        {/* Benchmark */}
        <ScrollReveal>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mt-16 mb-8">
            {data.benchmark.title}
          </h3>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.benchmark.items.map((item, idx) => (
            <ScrollReveal key={item.name} delay={idx}>
              <div className="card-hover p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-center">
                <div className="text-3xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  {item.score}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {item.name}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
