import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExerciseRunner } from "@/components/runner/ExerciseRunner";
import { DRILLS, getDrill } from "@/domain/drill";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DRILLS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const drill = getDrill(slug);
  return { title: drill ? `${drill.title} sample` : "Not found" };
}

export default async function DrillSamplePage({ params }: Props) {
  const { slug } = await params;
  const drill = getDrill(slug);
  if (!drill) notFound();
  return <ExerciseRunner drill={drill} />;
}
