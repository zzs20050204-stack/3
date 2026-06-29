import type { Metadata } from "next";
import { locales, type Lang } from "@/lib/i18n";

interface LangLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LangLayoutProps): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang = rawLang as Lang;

  const title =
    lang === "zh"
      ? "智语 AI | 下一代全能型 AI 智能助手平台"
      : "Lumina AI | Next-Gen All-in-One AI Assistant Platform";

  const description =
    lang === "zh"
      ? "智语 AI 融合 GPT-4、Claude、Gemini 等顶级模型，提供智能对话、文档分析、图像生成、代码辅助、数据分析与工作流自动化的一站式 AI 平台。免费试用，提升 10 倍工作效率。"
      : "Lumina AI integrates GPT-4, Claude, Gemini, and other top-tier models. Smart conversations, document analysis, image generation, code assistance, data analytics, and workflow automation — all in one platform. Start free, boost productivity 10x.";

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lumina-ai.vercel.app";

  return {
    title,
    description,
    metadataBase: new URL(baseUrl),
    alternates: {
      languages: {
        zh: `${baseUrl}/zh`,
        en: `${baseUrl}/en`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/${lang}`,
      siteName: lang === "zh" ? "智语 AI" : "Lumina AI",
      locale: lang === "zh" ? "zh_CN" : "en_US",
      type: "website",
      images: [{ url: `${baseUrl}/og-image.png`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}/og-image.png`],
    },
    robots: { index: true, follow: true },
    keywords: [
      "AI assistant",
      "AI platform",
      "GPT-4",
      "Claude",
      "Gemini",
      "code assistant",
      "data analysis",
      "workflow automation",
      "AI writing",
      "image generation",
      "RAG",
      "enterprise AI",
    ],
  };
}

export default function LangLayout({ children }: { children: React.ReactNode }) {
  return children;
}
