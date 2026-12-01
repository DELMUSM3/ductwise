import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DrillEntry } from "@/components/play/DrillEntry";
import { getDrill } from "@/domain/drill";
import { getPublishedDrill } from "@/server/published-drill";
import { getRoster } from "@/server/roster";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ c?: string | string[] }> };

// Drill links are unlisted: usable by anyone with the link, but kept out of search engines.
export const metadata: Metadata = { title: "Practice", robots: { index: false, follow: false } };

export default async function SharedDrillPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { c } = await searchParams;
  const code = typeof c === "string" ? c : undefined;

  const published = await getPublishedDrill(slug);
  if (published.status === "not-found") notFound();
  if (published.status === "unavailable") throw new Error("The drill could not be loaded");

  // TEMPORARY (until Zip 7): play uses the drill from the code library, which includes the answers.
  // The database confirms the drill is published. Zip 7 plays the public drill and checks answers on the server.
  const drill = getDrill(slug);
  if (!drill) notFound();

  const roster = code ? await getRoster(code) : null;
  const found = roster?.status === "found" ? roster.roster : null;
  return <DrillEntry drill={drill} roster={found} classProblem={Boolean(code) && !found} />;
}
