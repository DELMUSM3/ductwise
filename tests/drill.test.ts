import { test } from "node:test";
import assert from "node:assert/strict";
import { DRILLS } from "../src/domain/drill/index.ts";
import { plantsDrill } from "../src/domain/drill/plants.ts";
import { isPick } from "../src/domain/drill/guards.ts";
import { SHARED_CLIPS } from "../src/domain/drill/types.ts";
import { GRADE1_ENV } from "../src/domain/curriculum/grade1-environmental-activities.ts";
import { clipsFor } from "../scripts/audio-script.ts";

test("all four pilot drills load and validate", () => {
  assert.deepEqual(DRILLS.map((d) => d.slug).sort(), ["cleaning-my-body", "market", "plants", "water"]);
});

test("each drill maps to a pilot sub-strand with the same name", () => {
  for (const d of DRILLS) {
    const node = GRADE1_ENV.find((n) => n.code === d.subStrandCode);
    assert.ok(node?.pilot, d.slug);
    assert.equal(node?.name.toLowerCase().replace(/ /g, "-").replace("our-", ""), d.slug.replace("our-", ""), d.slug);
    assert.ok(node?.outcomes && node.outcomes.length >= 3, `${d.slug} outcomes`);
  }
});

test("each drill has three steps and starts as draft", () => {
  for (const d of DRILLS) {
    assert.equal(d.steps.length, 3, d.slug);
    assert.equal(d.status, "draft", d.slug);
  }
});

test("pick steps in every drill keep the correct answer among 2 to 4 options", () => {
  for (const d of DRILLS) for (const s of d.steps.filter(isPick)) {
    assert.ok(s.options.some((o) => o.id === s.correctId), `${d.slug}/${s.id}`);
    assert.ok(s.options.length >= 2 && s.options.length <= 4);
  }
});

test("the answer is not always in the same position", () => {
  const positions = DRILLS.flatMap((d) => d.steps.filter(isPick).map((s) => s.options.findIndex((o) => o.id === s.correctId)));
  assert.ok(new Set(positions).size >= 2, positions.join(","));
});

test("plants hotspot options are all parts the scene can draw", () => {
  const parts = new Set(["flower", "leaves", "stem", "roots"]);
  for (const s of plantsDrill.steps.filter((x) => x.kind === "hotspot")) {
    if (isPick(s)) for (const o of s.options) assert.ok(parts.has(o.id), o.id);
  }
});

test("audio manifest: shared clips have words, and clip files are unique across drills", () => {
  const all: string[] = [];
  for (const d of DRILLS) {
    for (const c of SHARED_CLIPS) assert.ok(d.clipText[c].length > 0);
    const files = clipsFor(d).map((r) => r.file);
    assert.equal(files.length, SHARED_CLIPS.length + d.steps.length * 2);
    all.push(...files);
  }
  assert.equal(new Set(all).size, all.length);
});
