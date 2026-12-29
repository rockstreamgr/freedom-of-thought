import type { Dictionary } from "./en";

type DeepPartial<T> = { [K in keyof T]?: T[K] extends string ? string : DeepPartial<T[K]> };

export type PartialDictionary = DeepPartial<Dictionary>;

type Tree = { [key: string]: string | Tree };

function mergeTree(base: Tree, override: Tree): Tree {
  const result: Tree = {};
  for (const [key, fallback] of Object.entries(base)) {
    const value = override[key];
    if (typeof fallback === "string") {
      result[key] = typeof value === "string" ? value : fallback;
    } else {
      result[key] = typeof value === "object" ? mergeTree(fallback, value) : fallback;
    }
  }
  return result;
}

/** Fills every text missing from a translation with the English one. */
export function withFallback(base: Dictionary, override: PartialDictionary): Dictionary {
  return mergeTree(base, override as Tree) as Dictionary;
}
