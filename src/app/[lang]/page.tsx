import { getDictionary, locales, type Lang } from "@/lib/i18n";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CoreCapabilities from "@/components/CoreCapabilities";
import UseCases from "@/components/UseCases";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import DataComparison from "@/components/DataComparison";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export default async function LandingPage({ params }: PageProps) {
  const { lang } = await params;

  if (!locales.includes(lang as Lang)) {
    notFound();
  }

  const dict = await getDictionary(lang as Lang);

  // Structured data as JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: lang === "zh" ? "智语 AI" : "Lumina AI",
    applicationCategory: "AIApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: lang === "zh" ? "CNY" : "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "5230",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar dict={dict} lang={lang as Lang} />
      <main>
        <Hero dict={dict} />
        <CoreCapabilities dict={dict} />
        <UseCases dict={dict} />
        <Features dict={dict} />
        <HowItWorks dict={dict} />
        <DataComparison dict={dict} />
        <Testimonials dict={dict} />
        <Pricing dict={dict} lang={lang as Lang} />
        <FAQ dict={dict} />
      </main>
      <Footer dict={dict} lang={lang as Lang} />
    </>
  );
}
