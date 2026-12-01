import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DRILLS } from "../src/domain/drill/index.ts";
import { answerKeyFor } from "../src/domain/drill/answer-key.ts";
import { SECRET_KEYS, toPublic } from "../src/domain/schema/drill.ts";
import { buildSeed } from "../scripts/build-seed.ts";
import { getPublishedDrill } from "../src/server/published-drill.ts";
import { getRoster } from "../src/server/roster.ts";
import { secretDb, publicDb, headers } from "../src/server/env.ts";

const sql = readFileSync(new URL("../supabase/migrations/20261201090000_init.sql", import.meta.url), "utf8");
const db = { url: "https://x.supabase.co", key: "sb_publishable_test" };
const reply = (body: unknown, ok = true) => (async () => ({ ok, json: async () => body })) as unknown as typeof fetch;

// ---- The migration (static checks: the sandbox has no Postgres, so run supabase/tests/security_check.sql too) ----
test("every table is created with row level security on", () => {
  const tables = [...sql.matchAll(/create table ((?:public|private)\.\w+)/g)].map((m) => m[1]);
  assert.ok(tables.length >= 6);
  for (const t of tables as string[]) assert.match(sql, new RegExp(`alter table ${t.replace(".", "\\.")} enable row level security`), `${t} needs RLS`);
});

test("anon is never granted anything on a table, only on the published view", () => {
  const anonGrants = [...sql.matchAll(/grant [^;]*to [^;]*\banon\b[^;]*;/g)].map((m) => m[0]);
  assert.equal(anonGrants.length, 1);
  assert.match(anonGrants[0] as string, /published_drills/);
});

test("the answer key is in the private schema and is never granted", () => {
  assert.match(sql, /create table private\.drill_answer_keys/);
  assert.doesNotMatch(sql, /grant [^;]*private\.drill_answer_keys/);
  assert.doesNotMatch(sql, /grant [^;]*on schema private/);
});

test("the public view lists safe columns only", () => {
  const view = /create view public\.published_drills[\s\S]*?;/.exec(sql)?.[0] ?? "";
  assert.match(view, /where publish_status = 'published'/);
  assert.doesNotMatch(view, /\*/);
  assert.doesNotMatch(view, /owner_id|answers|\bcode\b/);
});

test("update policies check both sides and nothing uses user metadata or auth.role()", () => {
  const updates = sql.match(/create policy \w+ on [\w.]+ for update[\s\S]*?;/g) ?? [];
  assert.ok(updates.length >= 4);
  for (const u of updates) assert.match(u, /using[\s\S]*with check/);
  assert.doesNotMatch(sql, /user_metadata|auth\.role\(\)/);
});

test("profiles: a teacher can change the display name only, never the role", () => {
  assert.match(sql, /grant update \(display_name\) on public\.profiles to authenticated/);
  assert.doesNotMatch(sql, /grant update on public\.profiles/);
});

test("no security definer function is created in public", () => {
  for (const m of sql.matchAll(/create function ([\w.]+)[\s\S]*?\$\$;?/g)) {
    if (/security definer/.test(m[0])) assert.match(m[1] as string, /^private\./);
  }
  assert.match(sql, /security definer set search_path = ''/);
});

// ---- The seed ----
test("the seed splits the public payload from the answer key", () => {
  const seed = buildSeed();
  for (const d of DRILLS) {
    const publicText = JSON.stringify(toPublic(d));
    for (const k of SECRET_KEYS) assert.ok(!publicText.includes(`"${k}"`), `${d.slug} public payload leaks ${k}`);
    assert.ok(seed.includes(publicText), `${d.slug} payload is in the seed`);
    assert.ok(seed.includes(JSON.stringify(answerKeyFor(d))), `${d.slug} key is in the seed`);
  }
  assert.match(seed, /insert into private\.drill_answer_keys/);
});

test("the answer key covers every step", () => {
  for (const d of DRILLS) assert.deepEqual(Object.keys(answerKeyFor(d).steps), d.steps.map((s) => s.id));
});

// ---- Server modules (fetch is mocked) ----
test("a published drill is read from the view and parsed strictly", async () => {
  const d = DRILLS[0]!;
  const r = await getPublishedDrill(d.slug, db, reply([{ public_payload: toPublic(d) }]));
  assert.equal(r.status, "found");
});

test("a payload that leaks an answer field is refused", async () => {
  const d = DRILLS[0]!;
  const leaky = { ...toPublic(d), steps: toPublic(d).steps.map((s) => ({ ...s, correctId: "x" })) };
  assert.equal((await getPublishedDrill(d.slug, db, reply([{ public_payload: leaky }]))).status, "unavailable");
});

test("published drill: not found, bad slug, no database, server error", async () => {
  assert.equal((await getPublishedDrill("water", db, reply([]))).status, "not-found");
  assert.equal((await getPublishedDrill("../etc", db, reply([]))).status, "not-found");
  assert.equal((await getPublishedDrill("water", null)).status, "no-database");
  assert.equal((await getPublishedDrill("water", db, reply({}, false))).status, "unavailable");
});

test("the roster returns first names only and sorts them", async () => {
  const body = [{ name: "Grade 1 Blue", learners: [{ id: "6f1c9a0e-1f0a-4c3a-9b7e-1a2b3c4d5e6f", first_name: "Zawadi" }, { id: "0a1c9a0e-1f0a-4c3a-9b7e-1a2b3c4d5e6f", first_name: "Amina" }] }];
  const r = await getRoster("0a1b2c3d4e", db, reply(body));
  assert.equal(r.status, "found");
  if (r.status === "found") {
    assert.deepEqual(r.roster.learners.map((l) => l.firstName), ["Amina", "Zawadi"]);
    assert.deepEqual(Object.keys(r.roster), ["className", "learners"]);
  }
});

test("the roster refuses bad codes without calling the database, and refuses extra fields", async () => {
  let calls = 0;
  const counting = (async () => { calls++; return { ok: true, json: async () => [] }; }) as unknown as typeof fetch;
  for (const bad of ["", "short", "ZZZZZZZZZZ", "0a1b2c3d4e; drop table", "0a1b2c3d4e5"]) assert.equal((await getRoster(bad, db, counting)).status, "not-found");
  assert.equal(calls, 0);
  assert.equal((await getRoster("0a1b2c3d4e", db, counting)).status, "not-found");
  const extra = [{ name: "A", learners: [], owner_id: "secret" }];
  assert.equal((await getRoster("0a1b2c3d4e", db, reply(extra))).status, "unavailable");
});

test("keys are read from the right variables and sent on the apikey header only", () => {
  assert.equal(secretDb({ NEXT_PUBLIC_SUPABASE_URL: "https://a.co", SUPABASE_SECRET_KEY: "sb_secret_x" })?.key, "sb_secret_x");
  assert.equal(secretDb({ NEXT_PUBLIC_SUPABASE_URL: "https://a.co" }), null);
  assert.equal(publicDb({ NEXT_PUBLIC_SUPABASE_URL: "https://a.co/", NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "k" })?.url, "https://a.co");
  const h = headers(db);
  assert.equal(h.apikey, db.key);
  assert.equal("Authorization" in h, false);
});
