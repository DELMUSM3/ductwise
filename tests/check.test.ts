import { test } from "node:test";
import assert from "node:assert/strict";
import { checkAnswer, AnswerError, AnswerSchema } from "../src/domain/check/check.ts";
import { plantsDrill } from "../src/domain/drill/plants.ts";
import { waterDrill } from "../src/domain/drill/water.ts";
import { cleaningDrill } from "../src/domain/drill/cleaning.ts";
import { marketDrill } from "../src/domain/drill/market.ts";

const pickStep = plantsDrill.steps[0]!;
const sortStep = marketDrill.steps[1]!;
const orderStep = cleaningDrill.steps[1]!;

test("pick: right and wrong", () => {
  assert.equal(checkAnswer(pickStep, { kind: "pick", optionId: "roots" }).correct, true);
  assert.equal(checkAnswer(pickStep, { kind: "pick", optionId: "flower" }).correct, false);
});

test("pick: unknown option or wrong answer kind is an error, not a wrong answer", () => {
  assert.throws(() => checkAnswer(pickStep, { kind: "pick", optionId: "tree" }), AnswerError);
  assert.throws(() => checkAnswer(pickStep, { kind: "order", sequence: [] }), AnswerError);
});

test("sort: all right, and partial with the wrong items named", () => {
  const right = { mango: "fruits", cabbage: "vegetables", banana: "fruits", sukuma: "vegetables", orange: "fruits", carrot: "vegetables" };
  assert.deepEqual(checkAnswer(sortStep, { kind: "sort", placement: right }), { correct: true, wrongItemIds: [] });
  const r = checkAnswer(sortStep, { kind: "sort", placement: { ...right, mango: "vegetables", carrot: "fruits" } });
  assert.equal(r.correct, false);
  assert.deepEqual(r.wrongItemIds.sort(), ["carrot", "mango"]);
});

test("sort: unplaced items count as wrong; unknown ids are errors", () => {
  const r = checkAnswer(sortStep, { kind: "sort", placement: { mango: "fruits" } });
  assert.equal(r.correct, false);
  assert.equal(r.wrongItemIds.length, 5);
  assert.throws(() => checkAnswer(sortStep, { kind: "sort", placement: { mango: "soup" } }), AnswerError);
  assert.throws(() => checkAnswer(sortStep, { kind: "sort", placement: { pizza: "fruits" } }), AnswerError);
});

test("order: right, swapped pair named, and malformed sequences refused", () => {
  assert.equal(checkAnswer(orderStep, { kind: "order", sequence: ["wet", "soap", "rinse", "dry"] }).correct, true);
  const r = checkAnswer(orderStep, { kind: "order", sequence: ["soap", "wet", "rinse", "dry"] });
  assert.equal(r.correct, false);
  assert.deepEqual(r.wrongItemIds.sort(), ["soap", "wet"]);
  assert.throws(() => checkAnswer(orderStep, { kind: "order", sequence: ["wet", "soap"] }), AnswerError);
  assert.throws(() => checkAnswer(orderStep, { kind: "order", sequence: ["wet", "wet", "rinse", "dry"] }), AnswerError);
});

test("every drill can be answered correctly from its own key", () => {
  for (const d of [plantsDrill, waterDrill, cleaningDrill, marketDrill]) for (const s of d.steps) {
    const ans = s.kind === "sort" ? { kind: "sort" as const, placement: s.key }
      : s.kind === "order" ? { kind: "order" as const, sequence: s.sequence }
      : { kind: "pick" as const, optionId: s.correctId };
    assert.equal(checkAnswer(s, ans).correct, true, `${d.slug}/${s.id}`);
  }
});

test("request validation: strict shapes only", () => {
  assert.ok(AnswerSchema.safeParse({ kind: "pick", optionId: "roots" }).success);
  assert.ok(!AnswerSchema.safeParse({ kind: "pick", optionId: "roots", extra: 1 }).success);
  assert.ok(!AnswerSchema.safeParse({ kind: "order", sequence: Array(9).fill("a") }).success);
  assert.ok(!AnswerSchema.safeParse({ kind: "pick", optionId: "<script>" }).success);
});
