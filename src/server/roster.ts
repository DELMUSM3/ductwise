import { z } from "zod";
import { headers, secretDb } from "./env.ts";
import type { Db } from "./env.ts";

export type Roster = { className: string; learners: { id: string; firstName: string }[] };
export type RosterResult = { status: "found"; roster: Roster } | { status: "not-found" } | { status: "no-database" } | { status: "unavailable" };

export const CLASS_CODE = /^[0-9A-F]{10}$/;

const Row = z.array(
  z.object({ name: z.string(), learners: z.array(z.object({ id: z.string().uuid(), first_name: z.string() })) }).strict(),
);

/**
 * Looks up a class by its code, with the secret key, on the server only. Children's names never go through the public view.
 * Returns the class name and first names, nothing else (no teacher, no class id).
 * TODO Zip 7: rate limit this route.
 */
export async function getRoster(code: string, db: Db | null = secretDb(), fetchImpl: typeof fetch = fetch): Promise<RosterResult> {
  const clean = code.trim().toUpperCase();
  if (!CLASS_CODE.test(clean)) return { status: "not-found" };
  if (!db) return { status: "no-database" };
  try {
    const res = await fetchImpl(`${db.url}/rest/v1/classrooms?code=eq.${clean}&select=name,learners(id,first_name)&limit=1`, { headers: headers(db), cache: "no-store" });
    if (!res.ok) return { status: "unavailable" };
    const parsed = Row.safeParse(await res.json());
    if (!parsed.success) return { status: "unavailable" };
    const row = parsed.data[0];
    if (!row) return { status: "not-found" };
    const learners = row.learners.map((l) => ({ id: l.id, firstName: l.first_name })).sort((a, b) => a.firstName.localeCompare(b.firstName));
    return { status: "found", roster: { className: row.name, learners } };
  } catch {
    return { status: "unavailable" };
  }
}
