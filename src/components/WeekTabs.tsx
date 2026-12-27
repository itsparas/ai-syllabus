"use client";

import { useEffect, useRef, useState } from "react";
import type { WeekPlan } from "@/content/types";
import { progress } from "@/lib/store";
import { Rich } from "./Rich";

interface Props {
  slug: string;
  weeks: WeekPlan[];
}

/** One week at a time. The open week is in the URL (#week-2), so it can be
 *  linked to, and is remembered for the next visit. */
export function WeekTabs({ slug, weeks }: Props) {
  const [week, setWeek] = useState(weeks[0].week);
  const tabs = useRef<Record<number, HTMLButtonElement | null>>({});

  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#week-(\d+)$/);
      const n = m ? Number(m[1]) : NaN;
      return weeks.some((w) => w.week === n) ? n : null;
    };
    const stored = progress.read().weeks[slug];
    const initial = fromHash() ?? (weeks.some((w) => w.week === stored) ? stored : null);
    if (initial !== null) setWeek(initial);
    const onHash = () => {
      const n = fromHash();
      if (n !== null) setWeek(n);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [slug, weeks]);

  function select(n: number, focus = false) {
    setWeek(n);
    progress.setWeek(slug, n);
    window.history.replaceState(null, "", `#week-${n}`);
    if (focus) tabs.current[n]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const i = weeks.findIndex((w) => w.week === week);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % weeks.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + weeks.length) % weeks.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = weeks.length - 1;
    if (next >= 0) {
      e.preventDefault();
      select(weeks[next].week, true);
    }
  }

  const current = weeks.find((w) => w.week === week) ?? weeks[0];

  return (
    <div>
      <div className="week-tabs" role="tablist" aria-label="Choose a week" onKeyDown={onKeyDown}>
        {weeks.map((w) => (
          <button
            key={w.week}
            ref={(el) => {
              tabs.current[w.week] = el;
            }}
            type="button"
            role="tab"
            id={`tab-week-${w.week}`}
            aria-selected={w.week === week}
            aria-controls="week-panel"
            tabIndex={w.week === week ? 0 : -1}
            onClick={() => select(w.week)}
          >
            Week {w.week}
          </button>
        ))}
      </div>
      <div className="week-panel surface" role="tabpanel" id="week-panel" aria-labelledby={`tab-week-${current.week}`}>
        <h2>
          Week {current.week}: {current.theme}
        </h2>
        {current.sessions.map((s) => (
          <div className="session" key={s.id}>
            <div className="slot">
              <p className="id">Session {s.id}</p>
              <p className="when">
                {s.id === "D" ? "Weekend" : "Weekday"} · {s.hours} h
              </p>
            </div>
            <div className="body">
              <h3>{s.title}</h3>
              <ul className="bullets small">
                {s.tasks.map((t) => (
                  <li key={t}>
                    <Rich text={t} />
                  </li>
                ))}
              </ul>
              <p className="output">
                <b>Output:</b> <Rich text={s.output} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
