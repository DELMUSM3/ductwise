/* eslint-disable @typescript-eslint/no-explicit-any */
import { test } from "node:test";
import assert from "node:assert/strict";
import { DRILLS } from "../src/domain/drill/index.ts";
import { plantsDrill } from "../src/domain/drill/plants.ts";
import { waterDrill } from "../src/domain/drill/water.ts";
import { cleaningDrill } from "../src/domain/drill/cleaning.ts";
import { DrillSchema, PublicDrillSchema, SECRET_KEYS, toPublic } from "../src/domain/schema/drill.ts";
import { shuffleSeeded, shuffleDifferent } from "../src/domain/schema/shuffle.ts";

const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));

function keysDeep(v: unknown, out = new Set<string>()): Set<string> {
  if (Array.isArray(v)) v.forEach((x) => keysDeep(x, out));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) { out.add(k); keysDeep(x, out); }
  return out;
}

test("no answer field survives the public projection, for every drill", () => {
  for (const d of DRILLS) {
    const pub = toPublic(d);
    const keys = keysDeep(pub);
    for (const secret of SECRET_KEYS) assert.ok(!keys.has(secret), `${d.slug} leaks ${secret}`);
    assert.doesNotThrow(() => PublicDrillSchema.parse(pub));
  }
});

test("praise text, which names the answer, is not in the public JSON", () => {
  for (const d of DRILLS) {
    const json = JSON.stringify(toPublic(d));
    for (const s of d.steps) assert.ok(!json.includes(s.praise), `${d.slug}/${s.id}`);
  }
});

test("the public schema is strict: an extra secret field is rejected", () => {
  const pub = clone(toPublic(plantsDrill)) as any;
  pub.steps[0].correctId = "roots";
  assert.throws(() => PublicDrillSchema.parse(pub));
});

test("order puzzles are never shown already solved, sort items are shuffled", () => {
  const pub = toPublic(cleaningDrill);
  const order = pub.steps[1] as { items: { id: string }[] };
  assert.notDeepEqual(order.items.map((i) => i.id), ["wet", "soap", "rinse", "dry"]);
  assert.equal(order.items.length, 4);
  const sort = toPublic(waterDrill).steps[1] as { items: { id: string }[] };
  assert.equal(new Set(sort.items.map((i) => i.id)).size, 6);
});

test("projection is deterministic for the same drill", () => {
  assert.deepEqual(toPublic(waterDrill), toPublic(waterDrill));
});

test("shuffleDifferent never returns the original order, over many seeds", () => {
  const items = [1, 2, 3, 4];
  for (let i = 0; i < 500; i++) {
    const out = shuffleDifferent(items, `seed-${i}`, (a, b) => a === b);
    assert.notDeepEqual(out, items);
    assert.deepEqual([...out].sort(), items);
  }
  assert.deepEqual(shuffleSeeded(items, "x"), shuffleSeeded(items, "x"));
});

test("authoring schema rejects bad content", () => {
  const bad = (mutate: (d: any) => void) => { const d = clone(plantsDrill) as any; mutate(d); return DrillSchema.safeParse(d).success; };
  assert.equal(bad(() => {}), true);
  assert.equal(bad((d) => { d.steps[0].correctId = "nope"; }), false, "correct id must be an option");
  assert.equal(bad((d) => { d.steps[0].prompt = "Tap the roots!"; }), false, "exclamation mark");
  assert.equal(bad((d) => { d.steps[1].id = "step1"; }), false, "duplicate step ids");
  assert.equal(bad((d) => { d.steps[0].extra = 1; }), false, "unknown field");
  assert.equal(bad((d) => { d.steps[0].options[0].id = "Bad Id"; }), false, "bad id");
});

test("sort and order authoring rules", () => {
  const w = () => clone(waterDrill) as any;
  let d = w(); delete d.steps[1].key.rain;
  assert.equal(DrillSchema.safeParse(d).success, false, "key missing an item");
  d = w(); d.steps[1].key.rain = "nowhere";
  assert.equal(DrillSchema.safeParse(d).success, false, "unknown bin");
  d = w(); for (const k of Object.keys(d.steps[1].key)) d.steps[1].key[k] = "source";
  assert.equal(DrillSchema.safeParse(d).success, false, "empty bin");
  const c = clone(cleaningDrill) as any; c.steps[1].sequence = ["wet", "soap", "rinse"];
  assert.equal(DrillSchema.safeParse(c).success, false, "sequence missing an item");
});
