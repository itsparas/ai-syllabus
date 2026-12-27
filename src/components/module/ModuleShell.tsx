import Link from "next/link";
import type { ReactNode } from "react";
import type { ModuleContent } from "@/content/types";
import { modules } from "@/content/modules";
import { PARTS, partHref, type PartDef } from "@/lib/parts";
import { CheckCount } from "../Checks";
import { ChevronDown } from "../Icons";
import { SectionSpy } from "../SectionSpy";
import { TrackVisit } from "../TrackVisit";

function PartList({ slug, current }: { slug: string; current: PartDef }) {
  return (
    <ol className="part-list">
      {PARTS.map((p) => {
        const on = p.key === current.key;
        return (
          <li key={p.key} className={on ? "current" : undefined}>
            <Link href={partHref(slug, p.key)} aria-current={on ? "page" : undefined}>
              {p.title}
            </Link>
            {on && p.sections.length > 1 && (
              <ol className="section-list">
                {p.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>
                      <span className="no">{s.no}</span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </li>
        );
      })}
    </ol>
  );
}

interface Props {
  content: ModuleContent;
  part: PartDef;
  intro: string;
  children: ReactNode;
}

export function ModuleShell({ content, part, intro, children }: Props) {
  const { meta } = content;
  const index = PARTS.indexOf(part);
  const prev = PARTS[index - 1];
  const next = PARTS[index + 1];
  const nextModule = modules.find((m) => m.id === meta.id + 1);
  const no = String(meta.id).padStart(2, "0");
  const checkScope = `${meta.slug}:checklist`;
  const isOverview = part.key === "overview";
  const sectionNo = part.sections.length === 1 ? part.sections[0].no : null;

  return (
    <div className="module-layout">
      <TrackVisit slug={meta.slug} moduleNo={meta.id} />
      <SectionSpy ids={part.sections.map((s) => s.id)} />

      <nav className="rail" aria-label={`Module ${meta.id}`}>
        <p className="eyebrow">Module {no}</p>
        <PartList slug={meta.slug} current={part} />
        <p className="count">
          <Link href={`${partHref(meta.slug, "checkpoint")}#progress`}>
            <CheckCount scope={checkScope} total={content.checklist.length} />
          </Link>
        </p>
      </nav>

      <main className="module-main" id="content">
        <details className="jump surface">
          <summary>
            <span>
              <span className="of">
                Part {index + 1} of {PARTS.length}:
              </span>{" "}
              <b>{part.title}</b>
            </span>
            <ChevronDown />
          </summary>
          <nav aria-label={`Module ${meta.id} parts`}>
            <PartList slug={meta.slug} current={part} />
          </nav>
        </details>

        <header className={isOverview ? "module-head is-overview" : "module-head"}>
          <p className="eyebrow">
            {isOverview ? (
              <>Module {no} of 10</>
            ) : (
              <>
                <Link href={partHref(meta.slug, "overview")}>
                  Module {no} · {meta.shortTitle}
                </Link>
                {sectionNo && <> · Section {sectionNo}</>}
              </>
            )}
          </p>
          <h1>{isOverview ? meta.title : part.title}</h1>
          <p className="lead">{intro}</p>
        </header>

        {children}

        <nav className="pager" aria-label="Previous and next">
          {prev ? (
            <Link href={partHref(meta.slug, prev.key)}>
              <span className="dir">Previous</span>
              <span className="name">{prev.title}</span>
            </Link>
          ) : (
            <Link href="/">
              <span className="dir">Back to</span>
              <span className="name">All modules</span>
            </Link>
          )}
          {next ? (
            <Link href={partHref(meta.slug, next.key)}>
              <span className="dir">Next</span>
              <span className="name">{next.title}</span>
            </Link>
          ) : nextModule ? (
            nextModule.published ? (
              <Link href={`/modules/${nextModule.slug}`}>
                <span className="dir">Next module</span>
                <span className="name">
                  Module {nextModule.id}: {nextModule.title}
                </span>
              </Link>
            ) : (
              <div className="pending">
                <span className="dir">Next module · not yet written</span>
                <span className="name">
                  Module {nextModule.id}: {nextModule.title}
                </span>
              </div>
            )
          ) : (
            <Link href="/plan">
              <span className="dir">You have reached the end</span>
              <span className="name">Back to the 34-week plan</span>
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
