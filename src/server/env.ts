// Keys come from the environment. Only the publishable key may ever reach a browser.
export type Db = { url: string; key: string };
type Env = Record<string, string | undefined>;

/** Public reads: the publishable key. Null when the project is not configured (local work without a database). */
export function publicDb(env: Env = process.env): Db | null {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { url: url.replace(/\/$/, ""), key } : null;
}

/** Server-only reads and writes: the secret key. Never prefix it NEXT_PUBLIC. */
export function secretDb(env: Env = process.env): Db | null {
  const url = env.SUPABASE_URL ?? env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.SUPABASE_SECRET_KEY;
  return url && key ? { url: url.replace(/\/$/, ""), key } : null;
}

/** New Supabase keys go on the apikey header only. Do not send them as a Bearer token. */
export const headers = (db: Db): Record<string, string> => ({ apikey: db.key, Accept: "application/json" });
