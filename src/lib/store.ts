"use client";

// Reader progress, kept in this browser only (localStorage):
// ticked checklist lines, the last week opened in each module, and the
// last module visited. Nothing is sent anywhere.
import { useSyncExternalStore } from "react";

const KEY = "syllabus:v1";

export interface Progress {
  checks: Record<string, boolean>;
  weeks: Record<string, number>;
  last: { slug: string; moduleNo: number } | null;
}

const EMPTY: Progress = { checks: {}, weeks: {}, last: null };

let cache: Progress | null = null;
const listeners = new Set<() => void>();

function read(): Progress {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<Progress>) } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: Progress) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be unavailable (private mode); progress then lasts for this visit only.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export const progress = {
  toggleCheck(id: string) {
    const p = read();
    write({ ...p, checks: { ...p.checks, [id]: !p.checks[id] } });
  },
  setWeek(slug: string, week: number) {
    const p = read();
    if (p.weeks[slug] === week) return;
    write({ ...p, weeks: { ...p.weeks, [slug]: week } });
  },
  visit(slug: string, moduleNo: number) {
    const p = read();
    if (p.last?.slug === slug) return;
    write({ ...p, last: { slug, moduleNo } });
  },
  read,
};
