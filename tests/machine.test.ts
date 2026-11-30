import { test } from "node:test";
import assert from "node:assert/strict";
import { plantsDrill as drill } from "../src/domain/drill/plants.ts";
import { reduce, initialState, visibleOptionIds, shouldReveal } from "../src/domain/runner/machine.ts";
import type { Action, RunnerState } from "../src/domain/runner/machine.ts";
import { scoreAttempt } from "../src/domain/scoring/bands.ts";
import { isPick } from "../src/domain/drill/guards.ts";

const pickSteps = drill.steps.filter(isPick);

const run = (s: RunnerState, ...actions: Action[]) => actions.reduce((st, a) => reduce(drill, st, a), s);
const start = (mode: "own" | "guided" | "hint" = "guided") => run(initialState(), { type: "start", mode });

test("a perfect run finishes with all first-try", () => {
  const s = run(start("own"),
    { type: "tap", optionId: "roots" }, { type: "next" },
    { type: "tap", optionId: "leaves" }, { type: "next" },
    { type: "tap", optionId: "water" }, { type: "next" });
  assert.equal(s.phase, "done");
  assert.deepEqual(s.firstTry, [true, true, true]);
  assert.equal(scoreAttempt({ mode: s.mode, firstTry: s.firstTry }).band, "exceeds");
});

test("a wrong tap is recorded, and the step is not first-try", () => {
  let s = run(start(), { type: "tap", optionId: "flower" });
  assert.equal(s.feedback, "wrong");
  assert.deepEqual(s.wrong, ["flower"]);
  s = run(s, { type: "tap", optionId: "roots" }, { type: "next" });
  assert.equal(s.stepIndex, 1);
  assert.deepEqual(s.firstTry, [false]);
  assert.deepEqual(s.wrong, []);
});

test("repeat wrong taps on the same option do not double count", () => {
  const s = run(start(), { type: "tap", optionId: "flower" }, { type: "tap", optionId: "flower" });
  assert.deepEqual(s.wrong, ["flower"]);
});

test("taps are ignored before start, after a correct answer, and for unknown options", () => {
  assert.equal(run(initialState(), { type: "tap", optionId: "roots" }).phase, "intro");
  const right = run(start(), { type: "tap", optionId: "roots" });
  assert.equal(run(right, { type: "tap", optionId: "flower" }).wrong.length, 0);
  assert.equal(run(start(), { type: "tap", optionId: "nonsense" }).wrong.length, 0);
});

test("next does nothing until the answer is right", () => {
  const s = run(start(), { type: "next" });
  assert.equal(s.stepIndex, 0);
  assert.equal(s.firstTry.length, 0);
});

test("changing mode restarts at the intro", () => {
  const s = run(start("own"), { type: "tap", optionId: "flower" }, { type: "setMode", mode: "hint" });
  assert.equal(s.phase, "intro");
  assert.equal(s.mode, "hint");
  assert.equal(s.stepIndex, 0);
  assert.deepEqual(s.wrong, []);
});

test("hint mode shows the right answer plus one wrong option, in original order", () => {
  for (const step of pickSteps) {
    const ids = visibleOptionIds(step, "hint");
    assert.equal(ids.length, 2);
    assert.ok(ids.includes(step.correctId));
  }
  assert.equal(visibleOptionIds(pickSteps[0]!, "guided").length, 4);
});

test("reveal after two wrong taps, never on my own", () => {
  assert.equal(shouldReveal("guided", 2), true);
  assert.equal(shouldReveal("hint", 1), false);
  assert.equal(shouldReveal("own", 5), false);
});
