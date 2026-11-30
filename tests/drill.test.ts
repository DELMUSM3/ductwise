import { test } from "node:test";
import assert from "node:assert/strict";
import { plantsDrill } from "../src/domain/drill/plants.ts";

test("every step has unique option ids that include the correct one", () => {
  for (const step of plantsDrill.steps) {
    const ids = step.options.map((o) => o.id);
    assert.equal(new Set(ids).size, ids.length, step.id);
    assert.ok(ids.includes(step.correctId), step.id);
    assert.ok(ids.length >= 2 && ids.length <= 4, step.id);
  }
});

test("three steps with unique ids, and no exclamation marks in learner text", () => {
  assert.equal(plantsDrill.steps.length, 3);
  assert.equal(new Set(plantsDrill.steps.map((s) => s.id)).size, 3);
  for (const s of plantsDrill.steps) {
    assert.ok(!s.prompt.includes("!") && !s.praise.includes("!"), s.id);
  }
});

test("hotspot step options are all parts the scene can draw", () => {
  const parts = new Set(["flower", "leaves", "stem", "roots"]);
  for (const s of plantsDrill.steps.filter((x) => x.kind === "hotspot")) {
    for (const o of s.options) assert.ok(parts.has(o.id), o.id);
  }
});

import { clipsFor } from "../scripts/audio-script.ts";
import { SHARED_CLIPS } from "../src/domain/drill/types.ts";

test("every shared clip has words to record, and clip files are unique", () => {
  for (const c of SHARED_CLIPS) assert.ok(plantsDrill.clipText[c]?.length > 0, c);
  const files = clipsFor(plantsDrill).map((r) => r.file);
  assert.equal(new Set(files).size, files.length);
  assert.equal(files.length, SHARED_CLIPS.length + plantsDrill.steps.length * 2);
});
