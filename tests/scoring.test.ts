import { test } from "node:test";
import assert from "node:assert/strict";
import { scoreAttempt, bandForPercent, accuracyPercent, validateBands, DEFAULT_BANDS } from "../src/domain/scoring/bands.ts";

test("accuracy is a rounded percentage of first-try steps", () => {
  assert.equal(accuracyPercent([true, true, true]), 100);
  assert.equal(accuracyPercent([true, true, false]), 67);
  assert.equal(accuracyPercent([]), 0);
});

test("band thresholds at the edges", () => {
  assert.equal(bandForPercent(90), "exceeds");
  assert.equal(bandForPercent(89), "meets");
  assert.equal(bandForPercent(70), "meets");
  assert.equal(bandForPercent(69), "approaches");
  assert.equal(bandForPercent(50), "approaches");
  assert.equal(bandForPercent(49), "below");
});

test("on my own, all first-try is exceeds with three stars", () => {
  const s = scoreAttempt({ mode: "own", firstTry: [true, true, true] });
  assert.deepEqual([s.band, s.stars, s.accuracy], ["exceeds", 3, 100]);
});

test("help lowers the ceiling", () => {
  const all = [true, true, true];
  assert.equal(scoreAttempt({ mode: "guided", firstTry: all }).band, "meets");
  assert.equal(scoreAttempt({ mode: "hint", firstTry: all }).band, "approaches");
  assert.equal(scoreAttempt({ mode: "watch", firstTry: all }).band, "below");
});

test("a low score is never raised by the ceiling", () => {
  assert.equal(scoreAttempt({ mode: "guided", firstTry: [false, false, true] }).band, "below");
  assert.equal(scoreAttempt({ mode: "own", firstTry: [true, true, false] }).band, "approaches");
});

test("custom thresholds apply and bad ones are refused", () => {
  const cfg = { exceedsMin: 100, meetsMin: 60, approachesMin: 30 };
  assert.equal(scoreAttempt({ mode: "own", firstTry: [true, true, false], bands: cfg }).band, "meets");
  assert.throws(() => validateBands({ exceedsMin: 60, meetsMin: 70, approachesMin: 50 }));
  assert.doesNotThrow(() => validateBands(DEFAULT_BANDS));
});
