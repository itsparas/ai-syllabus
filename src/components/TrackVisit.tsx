"use client";

import { useEffect } from "react";
import { progress } from "@/lib/store";

/** Remembers the module you last opened, for the Continue button on the home page. */
export function TrackVisit({ slug, moduleNo }: { slug: string; moduleNo: number }) {
  useEffect(() => {
    progress.visit(slug, moduleNo);
  }, [slug, moduleNo]);
  return null;
}
