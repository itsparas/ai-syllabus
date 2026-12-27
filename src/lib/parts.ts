// Every module has the same 11 numbered sections, grouped into six parts.
// Each part is its own page, so no single page is overwhelming and the
// week plan (the page you open most) is one click away.

export interface SectionDef {
  id: string;
  no: string;
  title: string;
}

export type PartKey = "overview" | "topics" | "weeks" | "practice" | "reference" | "checkpoint";

export interface PartDef {
  key: PartKey;
  title: string;
  sections: SectionDef[];
}

export const PARTS: PartDef[] = [
  {
    key: "overview",
    title: "Overview",
    sections: [
      { id: "why", no: "01", title: "Why it matters" },
      { id: "transfer", no: "02", title: "What transfers from MERN" },
      { id: "outcomes", no: "03", title: "Learning outcomes" },
    ],
  },
  { key: "topics", title: "Topics", sections: [{ id: "topics", no: "04", title: "Topics" }] },
  { key: "weeks", title: "Week plan", sections: [{ id: "weeks", no: "05", title: "Week-by-week plan" }] },
  {
    key: "practice",
    title: "Practice",
    sections: [
      { id: "exercises", no: "06", title: "Exercises" },
      { id: "mini-project", no: "07", title: "Mini-project" },
    ],
  },
  {
    key: "reference",
    title: "Mistakes and resources",
    sections: [
      { id: "mistakes", no: "08", title: "Common mistakes" },
      { id: "practices", no: "09", title: "Security and evaluation" },
      { id: "resources", no: "10", title: "Resources" },
    ],
  },
  { key: "checkpoint", title: "Checkpoint", sections: [{ id: "checkpoint", no: "11", title: "Checkpoint" }] },
];

export function partHref(slug: string, key: PartKey): string {
  return key === "overview" ? `/modules/${slug}` : `/modules/${slug}/${key}`;
}

export function weekHref(slug: string, week: number): string {
  return `/modules/${slug}/weeks#week-${week}`;
}
