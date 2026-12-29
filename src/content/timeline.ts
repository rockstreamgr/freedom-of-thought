import type { Dictionary } from "@/i18n/en";

import type { PhotoId } from "./photos";

type EntryId = keyof Dictionary["timeline"]["entries"];
export type TimelineFilter = keyof Dictionary["timeline"]["filters"];

export interface TimelineEntry {
  id: EntryId;
  year: number;
  group: "sakharov" | "laureates";
  photo?: PhotoId;
  /** Year of the Nobel Peace Prize, when the person also won it. */
  nobel?: number;
}

/** Order, dates and pictures. The words live in the i18n dictionaries under the same ids. */
export const timelineEntries: readonly TimelineEntry[] = [
  { id: "birth", year: 1921, group: "sakharov", photo: "sakharov" },
  { id: "treaty", year: 1963, group: "sakharov" },
  { id: "manifesto", year: 1968, group: "sakharov" },
  { id: "nobel", year: 1975, group: "sakharov", nobel: 1975 },
  { id: "message", year: 1987, group: "sakharov" },
  { id: "mandela", year: 1988, group: "laureates", photo: "mandela", nobel: 1993 },
  { id: "marchenko", year: 1988, group: "laureates" },
  { id: "madres", year: 1992, group: "laureates" },
  { id: "malala", year: 2013, group: "laureates", photo: "malala", nobel: 2014 },
  { id: "mukwege", year: 2014, group: "laureates", photo: "mukwege", nobel: 2018 },
  { id: "murad", year: 2016, group: "laureates", photo: "murad", nobel: 2018 },
  { id: "ukraine", year: 2022, group: "laureates" },
  { id: "amini", year: 2023, group: "laureates", photo: "amini" },
  { id: "icc", year: 2026, group: "laureates", photo: "icc" },
];

export const TIMELINE_FILTERS: readonly TimelineFilter[] = [
  "all",
  "sakharov",
  "laureates",
  "nobel",
];

export function toTimelineFilter(value: unknown): TimelineFilter {
  return TIMELINE_FILTERS.find((filter) => filter === value) ?? "all";
}

export function filterTimeline(filter: TimelineFilter): readonly TimelineEntry[] {
  if (filter === "all") return timelineEntries;
  if (filter === "nobel") return timelineEntries.filter((entry) => entry.nobel !== undefined);
  return timelineEntries.filter((entry) => entry.group === filter);
}
