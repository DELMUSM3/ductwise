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

// ---- Zip 4: sort and order steps ----
import { cleaningDrill } from "../src/domain/drill/cleaning.ts";
import { marketDrill } from "../src/domain/drill/market.ts";
import { hintCount, hintPlacement, hintSequence, correctPrefix, keepCorrectPlacement } from "../src/domain/runner/arrange.ts";
import type { OrderStep, SortStep } from "../src/domain/schema/drill.ts";

const runOn = (d: typeof cleaningDrill, s: RunnerState, ...actions: Action[]) => actions.reduce((st, a) => reduce(d, st, a), s);
const orderStep = cleaningDrill.steps[1] as OrderStep;
const sortStep = marketDrill.steps[1] as SortStep;
const atStep = (d: typeof cleaningDrill, i: number, mode: "own" | "guided" | "hint" = "guided"): RunnerState => ({ ...runOn(d, initialState(), { type: "start", mode }), stepIndex: i });

test("a right order is accepted and a wrong one is recorded with the misplaced items", () => {
  let s = runOn(cleaningDrill, atStep(cleaningDrill, 1), { type: "submit", answer: { kind: "order", sequence: ["soap", "wet", "rinse", "dry"] } });
  assert.equal(s.feedback, "wrong");
  assert.deepEqual(s.wrongItems, ["soap", "wet"]);
  assert.equal(s.wrong.length, 1);
  s = runOn(cleaningDrill, s, { type: "submit", answer: { kind: "order", sequence: orderStep.sequence } });
  assert.equal(s.feedback, "right");
  s = runOn(cleaningDrill, s, { type: "next" });
  assert.deepEqual(s.firstTry, [false]);
});

test("a right sort is accepted on the first try", () => {
  const s = runOn(marketDrill, atStep(marketDrill, 1, "own"), { type: "submit", answer: { kind: "sort", placement: sortStep.key } });
  assert.equal(s.feedback, "right");
});

test("a sort with the wrong basket names the wrong items", () => {
  const placement = { ...sortStep.key, mango: "vegetables" };
  const s = runOn(marketDrill, atStep(marketDrill, 1), { type: "submit", answer: { kind: "sort", placement } });
  assert.deepEqual(s.wrongItems, ["mango"]);
});

test("an answer of the wrong kind or with unknown items is ignored, not counted as wrong", () => {
  const base = atStep(cleaningDrill, 1);
  assert.equal(runOn(cleaningDrill, base, { type: "submit", answer: { kind: "sort", placement: {} } }).wrong.length, 0);
  assert.equal(runOn(cleaningDrill, base, { type: "submit", answer: { kind: "order", sequence: ["wet", "ghost", "rinse", "dry"] } }).wrong.length, 0);
  assert.equal(runOn(cleaningDrill, base, { type: "submit", answer: { kind: "pick", optionId: "wet" } }).wrong.length, 0);
});

test("submit does nothing on a pick step or after a right answer", () => {
  const pickStep = atStep(cleaningDrill, 0);
  assert.equal(runOn(cleaningDrill, pickStep, { type: "submit", answer: { kind: "order", sequence: [] } }), pickStep);
  const done = runOn(cleaningDrill, atStep(cleaningDrill, 1), { type: "submit", answer: { kind: "order", sequence: orderStep.sequence } });
  assert.equal(runOn(cleaningDrill, done, { type: "submit", answer: { kind: "order", sequence: ["dry", "rinse", "soap", "wet"] } }), done);
});

test("only Hint mode pre-places items, about half", () => {
  assert.equal(hintCount(4, "guided"), 0);
  assert.equal(hintCount(4, "hint"), 2);
  assert.equal(hintCount(5, "hint"), 3);
  assert.deepEqual(hintSequence(orderStep, "hint"), orderStep.sequence.slice(0, 2));
  assert.deepEqual(hintSequence(orderStep, "own"), []);
  const placed = hintPlacement(sortStep, "hint");
  assert.equal(Object.keys(placed).length, 3);
  for (const [item, bin] of Object.entries(placed)) assert.equal(sortStep.key[item], bin);
});

test("after a wrong check only the right items stay", () => {
  assert.deepEqual(correctPrefix(["wet", "rinse", "soap", "dry"], orderStep.sequence), ["wet"]);
  assert.deepEqual(correctPrefix(orderStep.sequence, orderStep.sequence), orderStep.sequence);
  assert.deepEqual(keepCorrectPlacement({ mango: "vegetables", banana: "fruits" }, sortStep.key), { banana: "fruits" });
});
