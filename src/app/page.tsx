import Link from "next/link";
import { ContinueButton } from "@/components/ContinueButton";
import { getModuleContent, modules } from "@/content/modules";
import { applyGate, applyPoints, projects, totals } from "@/content/overview";

export default function HomePage() {
  const published = modules.filter((m) => m.published);
  const firstWeeks: Record<string, number> = {};
  for (const m of published) {
    const content = getModuleContent(m.slug);
    if (content) firstWeeks[m.slug] = content.weeks[0].week;
  }
  const first = published[0];

  return (
    <main className="page" id="content">
      <section className="hero">
        <p className="eyebrow">MERN developer to full stack AI engineer</p>
        <h1>A 34-week path from MERN to job-ready AI engineer</h1>
        <p className="lead">
          {totals.hours} hours at {totals.hoursPerWeek} hours a week: three 2-hour weekday sessions and one 4-hour
          weekend block.
        </p>
        <div className="actions">
          <ContinueButton first={{ slug: first.slug, moduleNo: first.id, firstWeek: firstWeeks[first.slug] }} firstWeeks={firstWeeks} />
        </div>
      </section>

      <section className="home-section" aria-labelledby="modules-h">
        <div className="section-head">
          <h2 id="modules-h">Ten modules</h2>
          <p className="note">
            {published.length} of {modules.length} written so far.
          </p>
        </div>
        <ol className="rows surface module-list">
          {modules.map((m) => {
            const no = String(m.id).padStart(2, "0");
            const inner = (
              <>
                <span className="no">{no}</span>
                <span className="main">
                  <span className="title">{m.title}</span>
                  <span className="summary">{m.summary}</span>
                </span>
                <span className="when">
                  {m.weeks} · {m.hours} h
                </span>
                <span className="status">
                  {m.published ? <span className="tag must">Read now</span> : <span className="pending-text">Not yet written</span>}
                </span>
              </>
            );
            return (
              <li key={m.slug}>
                {m.published ? <Link href={`/modules/${m.slug}`}>{inner}</Link> : <div className="row">{inner}</div>}
              </li>
            );
          })}
        </ol>
      </section>

      <section className="home-section" aria-labelledby="projects-h">
        <div className="section-head">
          <h2 id="projects-h">Two portfolio projects</h2>
        </div>
        <div className="card-grid">
          {projects.map((p) => (
            <article className="surface project-card" key={p.label}>
              <p className="eyebrow">
                {p.label} · {p.live}
              </p>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <ul className="bullets small">
                {p.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="note" style={{ marginTop: 20 }}>
          Both report accuracy, latency, cost and known failures.
        </p>
      </section>

      <section className="home-section" aria-labelledby="apply-h">
        <div className="section-head">
          <h2 id="apply-h">When to start applying</h2>
        </div>
        <ol className="milestones">
          {applyPoints.map((a) => (
            <li key={a.week}>
              <p className="week">Week {a.week}</p>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ol>
        <p className="note" style={{ marginTop: 24, maxWidth: 600 }}>
          {applyGate}
        </p>
      </section>
    </main>
  );
}
