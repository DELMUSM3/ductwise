import { test } from "node:test";
import assert from "node:assert/strict";
import { GRADE1_ENV, PERFORMANCE_LEVELS } from "../src/domain/curriculum/grade1-environmental-activities.ts";

test("Grade 1 has 11 sub-strands and 120 lessons", () => {
  assert.equal(GRADE1_ENV.length, 11);
  assert.equal(GRADE1_ENV.reduce((n, s) => n + s.lessons, 0), 120);
});

test("codes are unique", () => {
  assert.equal(new Set(GRADE1_ENV.map((s) => s.code)).size, GRADE1_ENV.length);
});

test("exactly the four agreed pilot sub-strands", () => {
  const pilot = GRADE1_ENV.filter((s) => s.pilot).map((s) => s.name).sort();
  assert.deepEqual(pilot, ["Cleaning my body", "Our market", "Plants", "Water"]);
});

test("four performance levels in order", () => {
  assert.equal(PERFORMANCE_LEVELS.length, 4);
  assert.match((PERFORMANCE_LEVELS.at(0) ?? ""), /^Exceeds/);
  assert.match((PERFORMANCE_LEVELS.at(3) ?? ""), /^Below/);
});
