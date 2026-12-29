import type { Dictionary } from "@/i18n/en";
import type { Lang } from "@/i18n";

type SourceId = keyof Dictionary["footer"]["sources"];

export const BRIEFING_URL = "https://research.europarl.europa.eu/EPRS_ATA(2026)797055";

const WIKIPEDIA: Record<Lang, string> = {
  en: "https://en.wikipedia.org/wiki/Sakharov_Prize",
  fr: "https://fr.wikipedia.org/wiki/Prix_Sakharov",
  de: "https://de.wikipedia.org/wiki/Sacharow-Preis",
  el: "https://el.wikipedia.org/wiki/Βραβείο_Σάχαροφ",
};

/** Parliament and Wikipedia publish in all four languages, so each link opens in the reader's own. */
export function getSources(lang: Lang): readonly { id: SourceId; url: string }[] {
  const prize = `https://www.europarl.europa.eu/sakharovprize/${lang}`;
  return [
    { id: "home", url: `${prize}/home` },
    { id: "how", url: `${prize}/the-prize/how-it-works` },
    { id: "laureates", url: `${prize}/laureates/2021-2030` },
    { id: "briefing", url: BRIEFING_URL },
    {
      id: "epas",
      url: "https://youth.europarl.europa.eu/more-information/ambassador-school/about-epas.html",
    },
    { id: "wikipedia", url: WIKIPEDIA[lang] },
  ];
}
