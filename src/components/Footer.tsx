import type { Dictionary, Lang } from "@/lib/i18n";

interface FooterProps {
  dict: Dictionary;
  lang: Lang;
}

export default function Footer({ dict, lang }: FooterProps) {
  const { footer } = dict;

  const sections = [
    footer.product,
    footer.company,
    footer.resources,
    footer.legal,
  ];

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href={`/${lang}`} className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-sm">
                L
              </span>
              <span className="font-bold text-lg text-white">
                {dict.productName}
              </span>
            </a>
            <p className="text-sm text-gray-400 mb-4">{dict.productSlogan}</p>
            <p className="text-sm text-gray-500">{footer.slogan}</p>
          </div>

          {/* Link columns */}
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">{footer.copyright}</p>
          <div className="flex items-center gap-4">
            <a
              href={`/${lang === "zh" ? "en" : "zh"}`}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              {lang === "zh" ? "English" : "中文"}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
