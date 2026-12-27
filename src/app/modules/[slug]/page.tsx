import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ModuleShell } from "@/components/module/ModuleShell";
import { PartBody, partIntro } from "@/components/module/parts";
import { getModuleContent, getModuleMeta, modules } from "@/content/modules";
import { PARTS } from "@/lib/parts";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const meta = getModuleMeta(slug);
  return { title: meta ? `Module ${meta.id}: ${meta.shortTitle}` : "Module" };
}

export default async function ModulePage({ params }: { params: Params }) {
  const { slug } = await params;
  const meta = getModuleMeta(slug);
  if (!meta) notFound();
  const content = getModuleContent(slug);

  if (!content) {
    // Listed in the plan, but not written yet.
    return (
      <main className="page" id="content">
        <header className="page-head">
          <p className="eyebrow">Module {String(meta.id).padStart(2, "0")} of 10 · not yet written</p>
          <h1 style={{ marginTop: 14 }}>{meta.title}</h1>
          <p className="lead">{meta.summary}</p>
          <dl className="facts" style={{ maxWidth: 680 }}>
            <div>
              <dt>Time</dt>
              <dd>
                {meta.hours} hours · {meta.weeks}
              </dd>
            </div>
            <div>
              <dt>You finish with</dt>
              <dd>{meta.deliverable}</dd>
            </div>
          </dl>
          <p style={{ marginTop: 28 }}>
            <Link href="/" className="button">
              Back to all modules
            </Link>
          </p>
        </header>
      </main>
    );
  }

  const part = PARTS[0];
  return (
    <ModuleShell content={content} part={part} intro={partIntro(content, part.key)}>
      <PartBody m={content} part={part.key} />
    </ModuleShell>
  );
}
