"use client";

import { useEffect, useState } from "react";
import type { Drill } from "@/domain/drill/types";
import { isPick } from "@/domain/drill/guards";
import { Button } from "@/components/ui/Button";
import { StepMarker } from "@/components/wall/StepMarker";
import { StepStage } from "./StepStage";
import { usePrefersReducedMotion } from "./hooks";

type Props = { drill: Drill; playClip: (id: string) => void; stopAudio: () => void; onDone: () => void };

/** Watch mode: the steps run by themselves with the answer shown. Pause, back and slow controls because it runs long.
 *  With reduced motion it does not auto-run; the child moves on with Next. */
export function WatchPlayer({ drill, playClip, stopAudio, onDone }: Props) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [slow, setSlow] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const steps = drill.steps.filter(isPick);
  const total = steps.length;
  const step = steps[index];
  const auto = playing && !reduced;
  const factor = slow ? 2 : 1;

  useEffect(() => {
    setRevealed(reduced);
    if (!step) return;
    playClip(`${step.id}-prompt`);
    if (!auto) return;
    const t1 = setTimeout(() => {
      setRevealed(true);
      playClip(`${step.id}-praise`);
    }, 2500 * factor);
    const t2 = setTimeout(() => setIndex((i) => i + 1), 6000 * factor);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [index, auto, factor, reduced, step, playClip]);

  useEffect(() => stopAudio, [stopAudio]);

  if (!step) {
    return (
      <div className="mt-8 rounded-card border-[3px] border-ink bg-surface p-6 text-center">
        <h2 className="text-[32px]">Now you try</h2>
        <Button className="mt-6 w-full" onClick={onDone}>Start</Button>
        <Button variant="outline" className="mt-3 w-full" onClick={() => setIndex(0)}>Watch again</Button>
      </div>
    );
  }

  const ids = step.options.map((o) => o.id);
  return (
    <>
      <div className="mt-5"><StepMarker current={index + 1} total={total} /></div>
      <StepStage drill={drill} step={step} visibleIds={ids} wrongIds={[]} showCorrect={revealed} locked onSpeak={() => playClip(`${step.id}-prompt`)} />
      {revealed && <p className="mt-4 text-2xl" aria-live="polite">{step.praise}</p>}

      <div className="mt-5 grid grid-cols-3 gap-3" role="group" aria-label="Watch controls">
        <Button variant="outline" className="px-2" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>Back</Button>
        {reduced ? (
          <Button className="px-2" onClick={() => setIndex((i) => i + 1)}>Next</Button>
        ) : (
          <Button className="px-2" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>{playing ? "Pause" : "Play"}</Button>
        )}
        <Button variant="outline" className="px-2" onClick={() => setSlow((s) => !s)} aria-pressed={slow}>{slow ? "Normal" : "Slow"}</Button>
      </div>
    </>
  );
}
