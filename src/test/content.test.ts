import { describe, expect, it } from "vitest";

import { filterTimeline } from "@/content/timeline";
import { quizQuestions, scoreQuiz, type Option } from "@/content/quiz";
import { de } from "@/i18n/de";
import { el } from "@/i18n/el";
import { en } from "@/i18n/en";
import { fr } from "@/i18n/fr";
import { withFallback } from "@/i18n/merge";

// Texts that are deliberately the same in every language, so a translation may leave them out.
const SHARED = ["footer.names.", "media.schoolTitle", "media.notebookTitle", "media.audioTitle"];

function paths(tree: object, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([key, value]) =>
    typeof value === "string" ? [prefix + key] : paths(value as object, `${prefix}${key}.`),
  );
}

describe("quiz", () => {
  it("has ten questions and gives one point per right answer", () => {
    const right: Option[] = ["b", "c", "a", "d", "b", "a", "c", "b", "d", "c"];
    expect(quizQuestions).toHaveLength(10);
    expect(scoreQuiz(right)).toBe(10);
    expect(scoreQuiz(["a", ...right.slice(1)])).toBe(9);
    expect(scoreQuiz([])).toBe(0);
  });
});

describe("timeline filters", () => {
  it("shows only entries with a Nobel Peace Prize under the Nobel filter", () => {
    expect(filterTimeline("nobel").map((entry) => entry.id)).toEqual([
      "nobel",
      "mandela",
      "malala",
      "mukwege",
      "murad",
    ]);
  });
});

describe("translations", () => {
  it.each([
    ["fr", fr],
    ["de", de],
    ["el", el],
  ])("translates every text into %s", (_code, dictionary) => {
    const translated = new Set(paths(dictionary));
    const missing = paths(en).filter(
      (path) => !translated.has(path) && !SHARED.some((shared) => path.startsWith(shared)),
    );
    expect(missing).toEqual([]);
  });

  it("falls back to English for a missing text", () => {
    const merged = withFallback(en, { nav: { quiz: "Κουίζ" } });
    expect(merged.nav.quiz).toBe("Κουίζ");
    expect(merged.nav.media).toBe("Media");
  });
});
