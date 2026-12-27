import type { Metadata } from "next";
import Link from "next/link";
import { Flag } from "@/components/Icons";
import { getModuleContent, modules } from "@/content/modules";
import { phases, totals, type WeekPart } from "@/content/overview";
import { weekHref } from "@/lib/parts";

export const metadata: Metadata = { title: "34-week plan" };

function Chip({ part }: { part: WeekPart }) {
  if (part.module === null) return <span className="tag buffer">Buffer</span>;
  const meta = modules.find((m) => m.id === part.module);
  const label = `M${part.module}${part.hours < totals.hoursPerWeek ? ` · ${part.hours} h` : ""}`;
  return (
    <span className={meta?.published ? "tag module" : "tag module pending"} title={meta?.title}>
      {label}
    </span>
  );
}

export default function PlanPage() {
  // Weeks of written modules link straight to that week's sessions.
  const weekLinks = new Map<number, string>();
  for (const m of modules) {
    const content = getModuleContent(m.slug);
    content?.weeks.forEach((w) => weekLinks.set(w.week, weekHref(m.slug, w.week)));
  }

  return (
    <main className="page" id="content">
      <header className="page-head">
        <h1>The 34-week plan</h1>
        <p className="lead">
          Ten hours a week in four phases. Two buffer weeks sit inside the {totals.hours} hours, so a missed week does
          not break the plan.
        </p>
        <p className="legend">
          <span>
            <span className="tag module">M1</span> module written
          </span>
          <span>
            <span className="tag module pending">M2</span> not yet written
          </span>
          <span className="flag">
            <Flag />
            <span>career step</span>
          </span>
        </p>
      </header>

      {phases.map((p, i) => (
        <section className="phase" key={p.title} aria-labelledby={`phase-${i}`}>
          <div className="section-head measure-wide">
            <h2 id={`phase-${i}`}>{p.title}</h2>
            <span className="meta">
              {p.range} · {p.weeks.length * totals.hoursPerWeek} h
            </span>
          </div>
          <ol className="rows surface measure-wide">
            {p.weeks.map((w) => {
              const href = weekLinks.get(w.week);
              const isBuffer = w.parts[0].module === null;
              return (
                <li key={w.week} id={`week-${w.week}`} className={isBuffer ? "week-row is-buffer" : "week-row"}>
                  <span className="wk">Week {w.week}</span>
                  <span className="mods">
                    {w.parts.map((part, j) => (
                      <Chip key={j} part={part} />
                    ))}
                  </span>
                  <span className="what">
                    {href ? <Link href={href}>{w.deliverable}</Link> : <span>{w.deliverable}</span>}
                    {w.flag && (
                      <span className="flag">
                        <Flag />
                        <span>{w.flag}</span>
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </main>
  );
}
