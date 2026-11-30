# Zip 2: Exercise Runner (Plants drill, four modes)

Unzip at the repo root and overwrite. Undo: `git revert` the commit.

## Added
- src/domain/drill/types.ts, plants.ts: drill shapes and the Plants drill (3 steps, our own wording)
- src/domain/scoring/bands.ts: first-try accuracy, four performance bands, mode ceilings
- src/domain/runner/machine.ts: the runner state machine (pure, no React)
- src/components/runner/: ExerciseRunner, StepStage, WatchPlayer, ModeSheet, ResultPoster, hooks (audio, reduced motion, local save)
- src/components/wall/OptionIcon.tsx
- scripts/audio-script.ts and docs/audio-script.md: the 15 clips to record, with file names and words
- public/audio/README.txt
- tests/scoring.test.ts, machine.test.ts, drill.test.ts (22 tests in total with Zip 1's)

## Changed
- src/components/wall/PlantScene.tsx: parts are now tap targets (keyboard works too)
- src/components/wall/SpeakButton.tsx: plays audio when tapped
- src/app/samples/plants/page.tsx: now runs the live drill
- src/app/globals.css: sheet and result motion (transform and opacity only, off for reduced motion)

## How the modes work
- Watch: steps run by themselves with the answer shown. Pause, Back and Slow. With reduced motion it waits for Next.
- Hint: the right answer plus one wrong one.
- Guided: all choices. After two wrong taps the right answer is ringed.
- On my own: all choices, no auto read-aloud, no pointing at the answer.
- Band ceilings: On my own can reach Exceeds, Guided Meets, Hint Approaches. Watch is not scored. Thresholds (90, 70, 50) are placeholders for teachers to confirm.

## Known limits (by design, fixed in later zips)
- Answers are checked in the browser here. Zip 7 moves checking to the server.
- No recorded audio exists yet, so every clip is silent. Missing files are ignored. Record from docs/audio-script.md.
- Results are saved on this device only. No code or receipt yet (Zip 7).
- Mode sheet does not drag yet. That comes in the UI and UX pass.

No new packages, no environment variables.
