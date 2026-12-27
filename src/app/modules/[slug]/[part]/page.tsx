import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModuleShell } from "@/components/module/ModuleShell";
import { PartBody, partIntro } from "@/components/module/parts";
import { getModuleContent, getModuleMeta, modules } from "@/content/modules";
import { PARTS } from "@/lib/parts";

type Params = Promise<{ slug: string; part: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return modules
    .filter((m) => m.published)
    .flatMap((m) => PARTS.filter((p) => p.key !== "overview").map((p) => ({ slug: m.slug, part: p.key })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug, part } = await params;
  const meta = getModuleMeta(slug);
  const def = PARTS.find((p) => p.key === part);
  return { title: meta && def ? `${def.title} · Module ${meta.id}` : "Module" };
}

export default async function ModulePartPage({ params }: { params: Params }) {
  const { slug, part: key } = await params;
  const content = getModuleContent(slug);
  const part = PARTS.find((p) => p.key === key && p.key !== "overview");
  if (!content || !part) notFound();

  return (
    <ModuleShell content={content} part={part} intro={partIntro(content, part.key)}>
      <PartBody m={content} part={part.key} />
    </ModuleShell>
  );
}
