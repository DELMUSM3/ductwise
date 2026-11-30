# Zip 4: Sort and Order screens, answer pictures, all four drills playable

Adds files and overwrites the ones listed. No new packages.

## New
- `src/components/runner/SortStage.tsx`: tap an item, then tap the basket. Wrong items go back to the tray, right ones stay.
- `src/components/runner/OrderStage.tsx`: tap steps into slots 1, 2, 3. A wrong check keeps the steps that are already right.
- `src/components/runner/StepView.tsx`: picks the screen for the kind of step (tap or choose, sort, order). Used by the runner and by Watch.
- `src/components/runner/PromptCard.tsx`, `ArrangeCard.tsx`: shared question card and item card.
- `src/components/wall/PictureIcon.tsx`: 21 simple pictures (river, table, stone, rain, drinking, borehole, washing, cooking, mango, banana, orange, cabbage, sukuma, carrot, toothbrush, comb, cup, wet, soap, rinse, dry). Our own drawings. Swap any of them later.
- `src/domain/runner/arrange.ts`: hint and clean-up helpers for sort and order (tested).
- `src/domain/check/core.ts`: the answer checker without Zod, so the browser does not download Zod.
- `src/app/samples/[slug]/page.tsx`: one route for every drill: /samples/plants, /samples/water, /samples/market, /samples/cleaning-my-body.
- `docs/decisions.md`: your decisions so far.

## Changed
- `src/domain/check/check.ts`: now only holds the Zod answer schema and re-exports the checker.
- `src/domain/runner/machine.ts`: new `submit` action for sort and order; `wrongItems` in the state.
- `src/components/runner/ExerciseRunner.tsx`, `WatchPlayer.tsx`, `StepStage.tsx`: use StepView; Watch now plays every kind of step; choices show pictures.
- `src/app/page.tsx`: all four pilot cards now open their drill.
- `tests/machine.test.ts`: 7 new tests (47 in total).

## How the modes work on sort and order steps
- **Watch:** shows the finished answer after a pause, with Pause, Back and Slow.
- **Hint:** about half of the items are already in the right place and cannot be moved.
- **Guided:** all items to place. After two wrong checks the right answer is shown and the child taps Check.
- **On my own:** no help.

## Optional clean-up
`src/app/samples/plants/page.tsx` is now redundant because `[slug]` serves Plants too. Delete it if you like. Nothing breaks if you keep it.

## Your steps
1. Unzip at the repo root and overwrite.
2. `npm run check`
3. `npm run dev`, then try all four drills at 375 px in each mode, light and dark.
4. Commit and push.

## Not done yet
- Dragging items (tap only for now; dragging belongs in the UI and UX pass).
- Server-side checking (Zip 7). Answers are still in the browser here.
- Recorded audio (the app is silent until the files are in `public/audio/g1/<drill>/`). `docs/audio-script.md` lists all 48 clips.
