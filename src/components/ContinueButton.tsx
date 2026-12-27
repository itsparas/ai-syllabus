"use client";

import Link from "next/link";
import { useProgress } from "@/lib/store";
import { weekHref } from "@/lib/parts";

interface Props {
  first: { slug: string; moduleNo: number; firstWeek: number };
  /** First course week of each published module, by slug. */
  firstWeeks: Record<string, number>;
}

/** "Start module 1" on a first visit; afterwards it returns you to the
 *  week you last had open. */
export function ContinueButton({ first, firstWeeks }: Props) {
  const p = useProgress();
  const last = p.last && firstWeeks[p.last.slug] !== undefined ? p.last : null;
  if (!last) {
    return (
      <Link href={`/modules/${first.slug}`} className="button primary">
        Start module {first.moduleNo}
      </Link>
    );
  }
  const week = p.weeks[last.slug] ?? firstWeeks[last.slug];
  return (
    <Link href={weekHref(last.slug, week)} className="button primary">
      Continue: module {last.moduleNo}, week {week}
    </Link>
  );
}
