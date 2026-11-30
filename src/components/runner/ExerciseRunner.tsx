"use client";

import { useEffect, useMemo, useReducer, useState } from "react";
import Link from "next/link";
import type { Drill } from "@/domain/drill/types";
import { isPick } from "@/domain/drill/guards";
import { initialState, reduce, shouldReveal, visibleOptionIds } from "@/domain/runner/machine";
import type { Action, RunnerState } from "@/domain/runner/machine";
import { scoreAttempt } from "@/domain/scoring/bands";
import { Button, ButtonLink } from "@/components/ui/Button";
import { PlantScene } from "@/components/wall/PlantScene";
import { StepMarker } from "@/components/wall/StepMarker";
import { ModeSheet, modeLabel } from "./ModeSheet";
import { ResultPoster } from "./ResultPoster";
import { StepStage } from "./StepStage";
import { WatchPlayer } from "./WatchPlayer";
import { loadSaved, saveResult, useAudio } from "./hooks";
import type { Saved } from "./hooks";

export function ExerciseRunner({ drill }: { drill: Drill }) {
  const [state, dispatch] = useReducer((s: RunnerState, a: Action) => reduce(drill, s, a), initialState("guided"));
  const [sheet, setSheet] = useState(false);
  const [saved, setSaved] = useState<Saved | null>(null);
  const { play, stop } = useAudio(drill.slug);

  useEffect(() => setSaved(loadSaved(drill.slug)), [drill.slug]);

  const step = drill.steps[state.stepIndex];
  const playing = state.phase === "playing" && state.mode !== "watch";
  const score = useMemo(
    () => (state.phase === "done" ? scoreAttempt({ mode: state.mode, firstTry: state.firstTry }) : null),
    [state.phase, state.mode, state.firstTry],
  );

  // Read the prompt aloud when a step opens, except on my own (the speaker button still works).
  useEffect(() => {
    if (playing && step && state.mode !== "own") play(`${step.id}-prompt`);
  }, [playing, step, state.mode, play]);

  // Right answer: praise. Wrong answer: a gentle retry clip.
  useEffect(() => {
    if (!playing || !step) return;
    if (state.feedback === "right") play(`${step.id}-praise`);
    if (state.feedback === "wrong") play("retry");
  }, [state.feedback, state.wrong.length, playing, step, play]);

  // Save the result once, on finishing.
  useEffect(() => {
    if (!score) return;
    const value = { mode: state.mode, band: score.band, label: score.label, accuracy: score.accuracy };
    saveResult(drill.slug, value);
    setSaved(value);
    play(`done-${score.band}`);
  }, [score, state.mode, drill.slug, play]);

  const modeButton = (
    <button
      type="button"
      onClick={() => setSheet(true)}
      className="dw-press flex min-h-14 items-center gap-2 rounded-control border-[3px] border-ink px-4 font-heading text-2xl font-semibold"
    >
      <span className="text-ink2 font-body text-xl font-normal">Mode</span> {modeLabel(state.mode)}
    </button>
  );

  const sheetEl = (
    <ModeSheet
      open={sheet}
      current={state.mode}
      onClose={() => setSheet(false)}
      onSelect={(mode) => {
        stop();
        setSheet(false);
        dispatch({ type: "setMode", mode });
      }}
    />
  );

  if (state.phase === "intro") {
    return (
      <div className="mx-auto max-w-md pb-4 pt-6">
        <h1 className="text-[32px] leading-tight">{drill.title}</h1>
        {drill.scene === "plant" && <div className="mt-4 overflow-hidden rounded-card border-[3px] border-ink"><PlantScene /></div>}
        <div className="mt-4">{modeButton}</div>
        <Button className="mt-4 w-full" onClick={() => { play("intro"); dispatch({ type: "start", mode: state.mode }); }}>
          {state.mode === "watch" ? "Watch" : "Start"}
        </Button>
        {saved && <p className="mt-4 text-base text-ink2">Last time on this device: {saved.label}, {saved.accuracy}% first try</p>}
        <ButtonLink href="/" variant="outline" className="mt-4 w-full">Back to the wall</ButtonLink>
        {sheetEl}
      </div>
    );
  }

  if (state.phase === "done" && score) {
    return (
      <div className="mx-auto max-w-md pb-4 pt-6">
        <ResultPoster title={drill.title} score={score} />
        <Button className="mt-5 w-full" onClick={() => dispatch({ type: "start", mode: state.mode })}>Play again</Button>
        <Button variant="outline" className="mt-3 w-full" onClick={() => setSheet(true)}>Try another mode</Button>
        <Link href="/" className="dw-press mt-3 inline-flex min-h-14 w-full items-center justify-center rounded-control border-2 border-line font-heading text-2xl font-semibold">Back to the wall</Link>
        <p className="mt-6 text-base text-ink2">Practice result. Not an official KNEC grade. Saved on this device only.</p>
        {sheetEl}
      </div>
    );
  }

  if (state.mode === "watch") {
    return (
      <div className="mx-auto max-w-md pb-4 pt-6">
        <div className="flex justify-end">{modeButton}</div>
        <WatchPlayer drill={drill} playClip={play} stopAudio={stop} onDone={() => dispatch({ type: "start", mode: "guided" })} />
        {sheetEl}
      </div>
    );
  }

  if (!step) return null;
  if (!isPick(step)) {
    // Sort and order activities get their screens in Zip 4.
    return <p className="mx-auto max-w-md pt-6 text-2xl">This kind of activity arrives in the next update.</p>;
  }
  const visibleIds = visibleOptionIds(step, state.mode);
  const right = state.feedback === "right";
  const showCorrect = right || shouldReveal(state.mode, state.wrong.length);

  return (
    <div className="mx-auto max-w-md pb-4 pt-6">
      <div className="flex items-center justify-between gap-3">
        {modeButton}
      </div>
      <div className="mt-5"><StepMarker current={state.stepIndex + 1} total={drill.steps.length} /></div>

      <StepStage
        drill={drill}
        step={step}
        visibleIds={visibleIds}
        wrongIds={state.wrong}
        showCorrect={showCorrect}
        locked={right}
        onPick={(id) => dispatch({ type: "tap", optionId: id })}
        onSpeak={() => play(`${step.id}-prompt`)}
      />

      <div aria-live="polite" className="mt-4 min-h-16 text-2xl">
        {right ? step.praise : state.feedback === "wrong" ? "Not that one. Try again." : ""}
      </div>

      {right && (
        <Button className="mt-2 w-full" onClick={() => dispatch({ type: "next" })}>
          {state.stepIndex === drill.steps.length - 1 ? "Finish" : "Next"}
        </Button>
      )}
      {sheetEl}
    </div>
  );
}
