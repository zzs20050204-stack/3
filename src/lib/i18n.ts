import type { Dictionary as ZhDict } from "@/dictionaries/zh";
import type { Dictionary as EnDict } from "@/dictionaries/en";

export type Lang = "zh" | "en";
export type Dictionary = ZhDict & EnDict;

export const locales: Lang[] = ["zh", "en"];
export const defaultLocale: Lang = "zh";

export function getDirection(lang: Lang): "ltr" | "rtl" {
  return "ltr";
}

const dictionaries: Record<Lang, () => Promise<Dictionary>> = {
  zh: () => import("@/dictionaries/zh").then((m) => m.default),
  en: () => import("@/dictionaries/en").then((m) => m.default),
};

export async function getDictionary(lang: Lang): Promise<Dictionary> {
  const dict = await (dictionaries[lang]?.() ?? dictionaries[defaultLocale]());
  return dict;
}

export const langNames: Record<Lang, string> = {
  zh: "中文",
  en: "English",
};
