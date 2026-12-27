"use client";

import { progress, useProgress } from "@/lib/store";
import { Rich } from "./Rich";

interface ListProps {
  /** Unique prefix, e.g. "python-fastapi:checklist". */
  scope: string;
  items: string[];
  label: string;
}

/** A list of tick boxes whose state is remembered in this browser. */
export function CheckList({ scope, items, label }: ListProps) {
  const p = useProgress();
  return (
    <ul className="rows surface" aria-label={label}>
      {items.map((item, i) => {
        const id = `${scope}:${i}`;
        return (
          <li key={id} className="check-row">
            <label htmlFor={id}>
              <input id={id} type="checkbox" checked={Boolean(p.checks[id])} onChange={() => progress.toggleCheck(id)} />
              <span>
                <Rich text={item} />
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}

export function CheckCount({ scope, total }: { scope: string; total: number }) {
  const p = useProgress();
  let done = 0;
  for (let i = 0; i < total; i++) if (p.checks[`${scope}:${i}`]) done++;
  return (
    <>
      Checklist: {done} of {total} done
    </>
  );
}
