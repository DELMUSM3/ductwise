"use client";

import { useEffect, useRef, useState } from "react";
import type { OrderStep } from "@/domain/drill/types";
import { correctPrefix } from "@/domain/runner/arrange";
import { Button } from "@/components/ui/Button";
import { ArrangeCard } from "./ArrangeCard";
import { PromptCard } from "./PromptCard";

type Props = {
  step: OrderStep;
  /** The first slots already filled correctly (Hint mode). They stay put. */
  startSequence: string[];
  wrongCount: number;
  reveal: boolean;
  locked: boolean;
  watch?: boolean;
  onCheck: (sequence: string[]) => void;
  onSpeak: () => void;
};

/** Tap the steps in the order they happen. They fill slots 1, 2, 3. Tap a placed step to take it and the ones after it back. */
export function OrderStage({ step, startSequence, wrongCount, reveal, locked, watch, onCheck, onSpeak }: Props) {
  const [sequence, setSequence] = useState<string[]>(startSequence);
  const seenWrong = useRef(0);

  // A wrong check keeps the steps that are already in the right slots, up to the first mistake.
  useEffect(() => {
    if (wrongCount > seenWrong.current) setSequence((s) => correctPrefix(s, step.sequence));
    seenWrong.current = wrongCount;
  }, [wrongCount, step.sequence]);

  const shown = reveal ? step.sequence : sequence;
  const frozen = locked || watch || reveal; // no more moving steps
  const canCheck = !locked && !watch;
  const label = (id: string) => step.items.find((i) => i.id === id)?.label ?? id;
  const tray = step.items.filter((i) => !shown.includes(i.id));

  return (
    <div className="mt-5">
      <PromptCard prompt={step.prompt} onSpeak={onSpeak} />

      <ol className="mt-4 flex flex-col gap-2" aria-label="Your order">
        {step.items.map((_, n) => {
          const id = shown[n];
          return (
            <li key={n} className="flex items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-ink font-heading text-2xl font-semibold" aria-hidden="true">{n + 1}</span>
              {id ? (
                <div className="flex-1">
                  <ArrangeCard id={id} label={label(id)} compact locked={frozen || n < startSequence.length} hint="Tap to take it back" onClick={() => setSequence((s) => s.slice(0, n))} />
                </div>
              ) : (
                <div className="min-h-14 flex-1 rounded-control border-[3px] border-dashed border-line" />
              )}
            </li>
          );
        })}
      </ol>

      {!frozen && (
        <div className="mt-4 grid grid-cols-2 gap-3" role="group" aria-label="Steps to put in order">
          {tray.map((i) => (
            <ArrangeCard key={i.id} id={i.id} label={i.label} onClick={() => setSequence((s) => [...s, i.id])} />
          ))}
        </div>
      )}
      {canCheck && (
        <Button className="mt-4 w-full" disabled={tray.length > 0} onClick={() => onCheck(shown)}>
          Check
        </Button>
      )}
    </div>
  );
}
