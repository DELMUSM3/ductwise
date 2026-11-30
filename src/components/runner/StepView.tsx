"use client";

import type { Drill, Step } from "@/domain/drill/types";
import { isPick } from "@/domain/drill/guards";
import { hintPlacement, hintSequence } from "@/domain/runner/arrange";
import type { Mode } from "@/domain/drill/types";
import type { Answer } from "@/domain/check/core";
import { visibleOptionIds } from "@/domain/runner/machine";
import { OrderStage } from "./OrderStage";
import { SortStage } from "./SortStage";
import { StepStage } from "./StepStage";

type Props = {
  drill: Drill;
  step: Step;
  mode: Mode;
  wrong: string[];
  wrongItems: string[];
  /** Show the right answer (help, after a right answer, or Watch). */
  reveal: boolean;
  right: boolean;
  watch?: boolean;
  onAnswer?: (answer: Answer) => void;
  onSpeak: () => void;
};

/** Picks the screen for the kind of step: tap or choose, sort into baskets, or put in order. */
export function StepView({ drill, step, mode, wrong, wrongItems, reveal, right, watch, onAnswer, onSpeak }: Props) {
  if (isPick(step)) {
    const visibleIds = watch ? step.options.map((o) => o.id) : visibleOptionIds(step, mode);
    return (
      <StepStage
        drill={drill}
        step={step}
        visibleIds={visibleIds}
        wrongIds={wrong}
        showCorrect={reveal || right}
        locked={right || Boolean(watch)}
        onPick={watch ? undefined : (optionId) => onAnswer?.({ kind: "pick", optionId })}
        onSpeak={onSpeak}
      />
    );
  }
  if (step.kind === "sort") {
    return (
      <SortStage
        key={step.id}
        step={step}
        startPlacement={watch ? {} : hintPlacement(step, mode)}
        wrongItems={wrongItems}
        wrongCount={wrong.length}
        reveal={reveal}
        locked={right}
        watch={watch}
        onCheck={(placement) => onAnswer?.({ kind: "sort", placement })}
        onSpeak={onSpeak}
      />
    );
  }
  return (
    <OrderStage
      key={step.id}
      step={step}
      startSequence={watch ? [] : hintSequence(step, mode)}
      wrongCount={wrong.length}
      reveal={reveal}
      locked={right}
      watch={watch}
      onCheck={(sequence) => onAnswer?.({ kind: "order", sequence })}
      onSpeak={onSpeak}
    />
  );
}
