import { PublicDrillSchema } from "../domain/schema/drill.ts";
import type { PublicDrill } from "../domain/schema/drill.ts";
import { headers, publicDb } from "./env.ts";
import type { Db } from "./env.ts";

export type PublishedResult =
  | { status: "found"; drill: PublicDrill }
  | { status: "not-found" }
  | { status: "no-database" }
  | { status: "unavailable" };

const SLUG = /^[a-z0-9][a-z0-9-]{0,39}$/;

/** Reads one published drill from the public view. The view has no answer keys, and the strict schema rejects any extra field. */
export async function getPublishedDrill(slug: string, db: Db | null = publicDb(), fetchImpl: typeof fetch = fetch): Promise<PublishedResult> {
  if (!SLUG.test(slug)) return { status: "not-found" };
  if (!db) return { status: "no-database" };
  try {
    const res = await fetchImpl(`${db.url}/rest/v1/published_drills?slug=eq.${slug}&select=public_payload&limit=1`, { headers: headers(db), cache: "no-store" });
    if (!res.ok) return { status: "unavailable" };
    const rows: unknown = await res.json();
    if (!Array.isArray(rows) || rows.length === 0) return { status: "not-found" };
    const parsed = PublicDrillSchema.safeParse((rows[0] as { public_payload?: unknown }).public_payload);
    return parsed.success ? { status: "found", drill: parsed.data } : { status: "unavailable" };
  } catch {
    return { status: "unavailable" };
  }
}
