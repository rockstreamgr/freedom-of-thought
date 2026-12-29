import { createContext, useContext, type ReactNode } from "react";

import { de } from "./de";
import { el } from "./el";
import { en, type Dictionary } from "./en";
import { fr } from "./fr";
import { withFallback } from "./merge";

export const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "el", name: "Ελληνικά" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];

const dictionaries: Record<Lang, Dictionary> = {
  en,
  fr: withFallback(en, fr),
  de: withFallback(en, de),
  el: withFallback(en, el),
};

export function toLang(value: unknown): Lang {
  return LANGUAGES.find((language) => language.code === value)?.code ?? "en";
}

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

const LanguageContext = createContext<Lang>("en");

export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LanguageContext.Provider value={lang}>{children}</LanguageContext.Provider>;
}

export function useI18n(): { lang: Lang; t: Dictionary } {
  const lang = useContext(LanguageContext);
  return { lang, t: getDictionary(lang) };
}
