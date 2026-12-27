import type { ReactNode } from "react";
import type { ModuleContent, Priority, Topic } from "@/content/types";
import { PARTS, type PartKey } from "@/lib/parts";
import { CheckCount, CheckList } from "../Checks";
import { CopyButton } from "../CopyButton";
import { ChevronRight } from "../Icons";
import { Rich } from "../Rich";
import { WeekTabs } from "../WeekTabs";

const PRIORITY_LABEL: Record<Priority, string> = {
  must: "Must know",
  good: "Good to know",
  skip: "Skip for now",
};

function Bullets({ items, small }: { items: string[]; small?: boolean }) {
  return (
    <ul className={small ? "bullets small" : "bullets"}>
      {items.map((item) => (
        <li key={item}>
          <Rich text={item} />
        </li>
      ))}
    </ul>
  );
}

/** A numbered section inside a part that holds several sections. */
function Section({ id, first, children }: { id: string; first?: boolean; children: ReactNode }) {
  const def = PARTS.flatMap((p) => p.sections).find((s) => s.id === id)!;
  return (
    <section id={id} className={first ? "section first" : "section"} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>
        <span className="no">{def.no}</span>
        <span>{def.title}</span>
      </h2>
      {children}
    </section>
  );
}

function Disclosure({ summary, children, open }: { summary: ReactNode; children: ReactNode; open?: boolean }) {
  return (
    <details className="disclosure" open={open}>
      <summary>
        <ChevronRight />
        <span>{summary}</span>
      </summary>
      <div className="content">{children}</div>
    </details>
  );
}

// ── Overview: 01, 02, 03 ───────────────────────────────────────────────────
function OverviewPart({ m }: { m: ModuleContent }) {
  return (
    <>
      <dl className="facts">
        <div>
          <dt>Time</dt>
          <dd>
            {m.meta.hours} hours · {m.meta.weeks}
          </dd>
        </div>
        <div>
          <dt>You finish with</dt>
          <dd>{m.meta.deliverable}</dd>
        </div>
        <div>
          <dt>Estimated spend</dt>
          <dd>{m.spend.split(".")[0]}</dd>
        </div>
      </dl>

      <Section id="why" first>
        <Bullets items={m.why.matters} />
        <h3 className="h3">Prerequisites</h3>
        <Bullets items={m.why.prerequisites} />
      </Section>

      <Section id="transfer">
        <p className="prose">
          Most of what you know carries over. Each row pairs something you do in Node with its Python name.
        </p>
        <div className="surface">
          <div className="map-head" aria-hidden="true">
            <span className="map-from">In Node</span>
            <span className="map-to">In Python</span>
          </div>
          {m.transfer.map.map((row) => (
            <div className="map-row" key={row.from}>
              <div className="map-from">
                <span className="lbl">In Node</span>
                <Rich text={row.from} />
              </div>
              <div className="map-to">
                <span className="lbl">In Python</span>
                <span className="name">
                  <Rich text={row.to} />
                </span>
                <span className="why">
                  <Rich text={row.note} />
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="two-col">
          <div>
            <h3 className="h3">Skip these</h3>
            <Bullets items={m.transfer.skip} small />
          </div>
          <div>
            <h3 className="h3">New ground</h3>
            <Bullets items={m.transfer.newGround} small />
          </div>
        </div>
      </Section>

      <Section id="outcomes">
        <p className="prose">By the end of the module you can do each of these, and show it.</p>
        <ol className="numbered">
          {m.outcomes.map((o) => (
            <li key={o}>
              <Rich text={o} />
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}

// ── Topics: 04 ─────────────────────────────────────────────────────────────
function Extra({ kind, topics }: { kind: Priority; topics: Topic[] }) {
  if (topics.length === 0) return null;
  return (
    <div>
      <span className={`tag ${kind}`}>{PRIORITY_LABEL[kind]}</span>
      <span className="items">
        {topics.map((t, i) => (
          <span key={t.name}>
            {i > 0 && "; "}
            <Rich text={t.name} />
            {t.note && (
              <span className="why">
                {" "}
                (<Rich text={t.note.replace(/\.$/, "")} />)
              </span>
            )}
          </span>
        ))}
      </span>
    </div>
  );
}

function TopicRow({ topic }: { topic: Topic }) {
  const card = topic.card;
  if (!card) {
    return (
      <li>
        <span>
          <Rich text={topic.name} />
        </span>
        <span className="hours">{topic.hours} h</span>
      </li>
    );
  }
  const promptText = card.prompt.join("\n");
  return (
    <li className="has-card">
      <details className="topic-card">
        <summary>
          <ChevronRight />
          <span className="name">
            <Rich text={topic.name} />
          </span>
          <span className="hours">{topic.hours} h</span>
        </summary>
        <div className="card-body">
          <dl className="symptom-fix">
            <dt>What</dt>
            <dd>
              <Rich text={card.what} />
            </dd>
            <dt>Why</dt>
            <dd>
              <Rich text={card.why} />
            </dd>
            <dt>Read</dt>
            <dd>
              {card.read.url ? (
                <a href={card.read.url} target="_blank" rel="noreferrer">
                  {card.read.name}
                </a>
              ) : (
                <Rich text={card.read.name} />
              )}
            </dd>
          </dl>
          <p className="card-label">Prompt to give an AI tutor</p>
          <pre className="prompt">{promptText}</pre>
          <CopyButton text={promptText} label={`Copy prompt: ${topic.name.replaceAll("`", "")}`} />
        </div>
      </details>
    </li>
  );
}

function TopicsPart({ m }: { m: ModuleContent }) {
  return (
    <section id="topics" aria-label="Topics">
      {m.topicGroups.map((g) => {
        const must = g.topics.filter((t) => t.priority === "must");
        const good = g.topics.filter((t) => t.priority === "good");
        const skip = g.topics.filter((t) => t.priority === "skip");
        return (
          <div className="topic-group" key={g.title}>
            <h2>
              <span>{g.title}</span>
              <span className="hours">{g.hours} h</span>
            </h2>
            <div className="surface">
              <ul className="topic-list" aria-label={`Must know: ${g.title}`}>
                {must.map((t) => (
                  <TopicRow key={t.name} topic={t} />
                ))}
              </ul>
              {(good.length > 0 || skip.length > 0) && (
                <div className="topic-extra">
                  <Extra kind="good" topics={good} />
                  <Extra kind="skip" topics={skip} />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}

// ── Week plan: 05 ──────────────────────────────────────────────────────────
function WeeksPart({ m }: { m: ModuleContent }) {
  return (
    <section id="weeks" aria-label="Week-by-week plan" className="weeks-part">
      <WeekTabs slug={m.meta.slug} weeks={m.weeks} />
    </section>
  );
}

// ── Practice: 06, 07 ───────────────────────────────────────────────────────
function PracticePart({ m }: { m: ModuleContent }) {
  const p = m.miniProject;
  return (
    <>
      <Section id="exercises" first>
        <p className="prose">Easy to hard. An exercise is done when every acceptance line is true.</p>
        <ol className="rows surface">
          {m.exercises.map((e, i) => (
            <li className="exercise" key={e.title}>
              <div className="top">
                <span className={`tag ${e.level.toLowerCase()}`}>{e.level}</span>
                <h3>
                  {i + 1}. {e.title}
                </h3>
              </div>
              <p>
                <Rich text={e.brief} />
              </p>
              <details open={i === 0}>
                <summary>
                  <ChevronRight />
                  <span>
                    Acceptance criteria<span className="visually-hidden"> for exercise {i + 1}</span>
                  </span>
                </summary>
                <Bullets items={e.acceptance} small />
              </details>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="mini-project">
        <h3 className="project-title">{p.title}</h3>
        <p className="prose">
          <Rich text={p.summary} />
        </p>

        <h4 className="h3 first">Requirements</h4>
        <Bullets items={p.requirements} />

        <h4 className="h3">Architecture</h4>
        <div className="table-wrap surface">
          <table className="table">
            <thead>
              <tr>
                <th scope="col" style={{ width: "30%" }}>
                  Layer
                </th>
                <th scope="col">Role</th>
              </tr>
            </thead>
            <tbody>
              {p.architecture.map((a) => (
                <tr key={a.layer}>
                  <th scope="row">
                    <code className="nowrap">{a.layer}</code>
                  </th>
                  <td>
                    <Rich text={a.role} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h4 className="h3">Suggested stack</h4>
        <div className="table-wrap surface">
          <table className="table">
            <thead>
              <tr>
                <th scope="col" style={{ width: "38%" }}>
                  Tool
                </th>
                <th scope="col">Used for</th>
              </tr>
            </thead>
            <tbody>
              {p.stack.map((s) => (
                <tr key={s.name}>
                  <th scope="row">
                    <Rich text={s.name} />
                  </th>
                  <td>
                    <Rich text={s.use} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h4 className="h3">Definition of done</h4>
        <CheckList scope={`${m.meta.slug}:done`} items={p.done} label="Definition of done" />
      </Section>
    </>
  );
}

// ── Mistakes and resources: 08, 09, 10 ─────────────────────────────────────
function ReferencePart({ m }: { m: ModuleContent }) {
  return (
    <>
      <Section id="mistakes" first>
        <p className="prose">Open a row to see how the mistake shows up and how to fix it.</p>
        <div className="rows surface">
          {m.mistakes.map((x, i) => (
            <Disclosure key={x.mistake} summary={<Rich text={x.mistake} />} open={i === 0}>
              <dl className="symptom-fix">
                <dt>Symptom</dt>
                <dd>
                  <Rich text={x.symptom} />
                </dd>
                <dt>Fix</dt>
                <dd>
                  <Rich text={x.fix} />
                </dd>
              </dl>
            </Disclosure>
          ))}
        </div>
        <h3 className="h3">Debugging kit</h3>
        <Bullets items={m.debugKit} small />
      </Section>

      <Section id="practices">
        <p className="prose">These habits start here and carry into every later module.</p>
        <div className="two-col">
          <div>
            <h3 className="h3 first">Security</h3>
            <Bullets items={m.practices.security} small />
          </div>
          <div>
            <h3 className="h3 first">Evaluation</h3>
            <Bullets items={m.practices.evaluation} small />
          </div>
        </div>
      </Section>

      <Section id="resources">
        <p className="prose">
          {m.resources.every((r) => r.kind === "Official docs")
            ? "All of these are official documentation, and free."
            : "Official documentation first."}
        </p>
        <ul className="rows surface">
          {m.resources.map((r) => (
            <li className="resource" key={r.name}>
              <div className="top">
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noreferrer">
                    {r.name}
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <b>{r.name}</b>
                )}
                {r.kind !== "Official docs" && <span className="tag plain">{r.kind}</span>}
              </div>
              <p>
                <Rich text={r.use} />
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

// ── Checkpoint: 11 ─────────────────────────────────────────────────────────
function CheckpointPart({ m }: { m: ModuleContent }) {
  const c = m.checkpoint;
  return (
    <>
      <section className="section first" aria-labelledby="questions-h" id="checkpoint">
        <h2 id="questions-h">Ten interview questions</h2>
        <p className="prose">Answer aloud first, then open the row to compare.</p>
        <div className="rows surface">
          {c.questions.map((q, i) => (
            <Disclosure
              key={q.q}
              summary={
                <>
                  <span className="q">Q{i + 1}</span>{" "}
                  <Rich text={q.q} />
                </>
              }
            >
              <Rich text={q.a} />
            </Disclosure>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="practical-h">
        <h2 id="practical-h">Practical test</h2>
        <div className="practical surface">
          <h3 className="title">{c.practical.title}</h3>
          <p className="rules">
            {c.practical.time} · {c.practical.rules}
          </p>
          <Bullets items={c.practical.tasks} small />
        </div>
      </section>

      <section className="section" aria-labelledby="pass-h">
        <h2 id="pass-h">Pass standard</h2>
        <Bullets items={c.pass} />
        <p className="if-not">
          <b>If you do not pass:</b> <Rich text={c.ifNot} />
        </p>
      </section>

      <section className="section" id="progress" aria-labelledby="progress-h">
        <div className="checklist-head">
          <h2 id="progress-h">Progress checklist</h2>
          <p className="note" role="status">
            <CheckCount scope={`${m.meta.slug}:checklist`} total={m.checklist.length} />. Your ticks are saved in this browser.
          </p>
        </div>
        <CheckList scope={`${m.meta.slug}:checklist`} items={m.checklist} label="Progress checklist" />
      </section>

      <details className="provenance surface">
        <summary>
          <ChevronRight />
          <span>How this module was checked: facts, open points and judgement</span>
        </summary>
        <div className="content">
          <h3>Verified against official sources</h3>
          <Bullets items={m.provenance.verified} small />
          <h3>Verify when you get there</h3>
          <Bullets items={m.provenance.verify} small />
          <h3>My judgement</h3>
          <Bullets items={m.provenance.judgement} small />
        </div>
      </details>
    </>
  );
}

export function partIntro(m: ModuleContent, key: PartKey): string {
  const topicHours = m.topicGroups.reduce((a, g) => a + g.hours, 0);
  const other = m.otherHours.map((o) => `${o.hours} hours for the ${o.label.toLowerCase()}`).join(" and ");
  switch (key) {
    case "overview":
      return m.meta.summary;
    case "topics":
      return `${topicHours} hours of topics, including hands-on practice, then ${other}. Every row is must-know; each group ends with what is only good to know and what to skip. Open a row to see what the topic is, why it matters, one official page to read, and a prompt to give an AI tutor.`;
    case "weeks":
      return "Sessions A, B and C are 2-hour weekday sessions. Session D is the 4-hour weekend block.";
    case "practice":
      return `${m.exercises.length} exercises and one mini-project. The week plan says when to do each.`;
    case "reference":
      return "Look here when something breaks, and before you call a piece of work finished.";
    case "checkpoint":
      return "Take this in the last session of the module. It decides whether you move on.";
  }
}

export function PartBody({ m, part }: { m: ModuleContent; part: PartKey }) {
  switch (part) {
    case "overview":
      return <OverviewPart m={m} />;
    case "topics":
      return <TopicsPart m={m} />;
    case "weeks":
      return <WeeksPart m={m} />;
    case "practice":
      return <PracticePart m={m} />;
    case "reference":
      return <ReferencePart m={m} />;
    case "checkpoint":
      return <CheckpointPart m={m} />;
  }
}
