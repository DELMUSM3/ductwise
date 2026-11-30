# Zip 3: domain core (verified here)

Unzip at the repo root and overwrite. Undo: `git revert` the commit. Then run `npm install` (one new package: zod) and commit the updated package-lock.json.

## Added
- src/domain/schema/drill.ts: Zod schemas for drills. Step kinds: hotspot, choice, sort, order. Strict. Rejects exclamation marks, duplicate ids, a correct answer that is not an option, incomplete sort keys and bad sequences.
- Public projection `toPublic()`: an allowlist that drops correctId, key, sequence, praise and clipText, shuffles sort and order items (never already solved), then re-validates with strict schemas.
- src/domain/check/check.ts: `checkAnswer()` for pick, sort and order answers, plus `AnswerSchema` for validating requests. Wrong shape or unknown ids are errors, not wrong answers.
- src/domain/schema/shuffle.ts: seeded shuffle.
- src/domain/drill/guards.ts, index.ts (validates every drill when loaded), water.ts, market.ts, cleaning.ts
- docs/content-review.md: checklist for you and a teacher
- tests/schema.test.ts, check.test.ts (40 tests in total now)

## Changed
- src/domain/drill/types.ts: types now come from the schema
- src/domain/drill/plants.ts: adds `status: "draft"`
- src/domain/curriculum/grade1-environmental-activities.ts: outcome summaries (our words) and PDF page references for the four pilot sub-strands
- src/domain/runner/machine.ts, src/components/runner/*: handle the new step union. Sort and order steps show a short placeholder until Zip 4.
- scripts/audio-script.ts and docs/audio-script.md: now 48 clips across the four drills
- package.json: adds zod ^3.25.76

## Verified here
All 40 tests pass and the domain, tests and scripts pass strict type checking. Includes 500 seeds for the shuffle, a scan proving no answer field or praise text appears in the public JSON for any drill, and a check that every drill can be answered correctly from its own key.

## Not done yet
Only Plants is playable. Water, Our market and Cleaning my body need the sort and order screens (Zip 4) and art for their answers. Nothing here talks to a database yet.
