"use client";

import { useEffect, useRef, useState } from "react";
import type { SortStep } from "@/domain/drill/types";
import { keepCorrectPlacement } from "@/domain/runner/arrange";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { ArrangeCard } from "./ArrangeCard";
import { PromptCard } from "./PromptCard";

type Props = {
  step: SortStep;
  /** Items already in the right basket (Hint mode). They stay put. */
  startPlacement: Record<string, string>;
  /** Items that were in the wrong basket at the last wrong check. */
  wrongItems: string[];
  wrongCount: number;
  /** Show the right answer: after two wrong checks in a helped mode, or in Watch. */
  reveal: boolean;
  /** Right answer given: nothing can change. */
  locked: boolean;
  /** Watch mode: no checking, just the picture of the answer. */
  watch?: boolean;
  onCheck: (placement: Record<string, string>) => void;
  onSpeak: () => void;
};

/** Tap an item, then tap the basket it belongs in. Tap an item in a basket to take it back. Dragging comes in the design pass. */
export function SortStage({ step, startPlacement, wrongItems, wrongCount, reveal, locked, watch, onCheck, onSpeak }: Props) {
  const [placement, setPlacement] = useState<Record<string, string>>(startPlacement);
  const [selected, setSelected] = useState<string | null>(null);
  const seenWrong = useRef(0);

  // A wrong check sends the wrong items back to the tray and keeps the right ones.
  useEffect(() => {
    if (wrongCount > seenWrong.current && wrongItems.length > 0) setPlacement((p) => keepCorrectPlacement(p, step.key));
    seenWrong.current = wrongCount;
  }, [wrongCount, wrongItems, step.key]);

  const shown = reveal ? step.key : placement;
  const frozen = locked || watch || reveal; // no more moving items
  const canCheck = !locked && !watch;
  const tray = step.items.filter((i) => !(i.id in shown));
  const allPlaced = tray.length === 0;

  const put = (bin: string) => {
    if (frozen || !selected) return;
    setPlacement((p) => ({ ...p, [selected]: bin }));
    setSelected(null);
  };
  const takeBack = (item: string) => {
    if (frozen || item in startPlacement) return;
    setPlacement((p) => Object.fromEntries(Object.entries(p).filter(([k]) => k !== item)));
  };

  return (
    <div className="mt-5">
      <PromptCard prompt={step.prompt} onSpeak={onSpeak} />

      <div className="mt-4 grid grid-cols-2 gap-3" role="group" aria-label="Pictures to sort">
        {tray.map((i) => (
          <ArrangeCard key={i.id} id={i.id} label={i.label} selected={selected === i.id} onClick={frozen ? undefined : () => setSelected(selected === i.id ? null : i.id)} />
        ))}
        {tray.length === 0 && !frozen && <p className="col-span-2 py-2 text-center text-2xl text-ink2">All sorted. Tap Check.</p>}
      </div>

      <div className={cn("mt-4 grid gap-3", step.bins.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
        {step.bins.map((b) => (
          <div key={b.id} className="rounded-card border-[3px] border-ink bg-surface p-2">
            <button
              type="button"
              onClick={() => put(b.id)}
              disabled={frozen || !selected}
              className={cn("dw-press min-h-14 w-full rounded-control font-heading text-2xl font-semibold leading-tight", selected && !frozen ? "bg-orange text-[#01406D]" : "bg-teal text-[#01406D]")}
            >
              {b.label}
            </button>
            <div className="mt-2 flex min-h-24 flex-col gap-2">
              {step.items
                .filter((i) => shown[i.id] === b.id)
                .map((i) => (
                  <ArrangeCard key={i.id} id={i.id} label={i.label} compact locked={frozen || i.id in startPlacement} hint="Tap to take it back" onClick={() => takeBack(i.id)} />
                ))}
            </div>
          </div>
        ))}
      </div>

      {canCheck && (
        <Button className="mt-4 w-full" disabled={!allPlaced} onClick={() => onCheck(shown)}>
          Check
        </Button>
      )}
    </div>
  );
}
