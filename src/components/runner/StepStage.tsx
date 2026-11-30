"use client";

import type { Drill, PickStep } from "@/domain/drill/types";
import { OptionIcon } from "@/components/wall/OptionIcon";
import { PictureIcon, hasPicture } from "@/components/wall/PictureIcon";
import { PlantScene } from "@/components/wall/PlantScene";
import { SpeakButton } from "@/components/wall/SpeakButton";
import { cn } from "@/lib/cn";

type Props = {
  drill: Drill;
  step: PickStep;
  visibleIds: string[];
  wrongIds: string[];
  /** Ring or tick the right answer (help, after a right tap, or Watch). */
  showCorrect: boolean;
  locked: boolean;
  onPick?: (optionId: string) => void;
  onSpeak: () => void;
};

/** One step: prompt card, picture, answers. Used by the live runner and by Watch. */
export function StepStage({ step, visibleIds, wrongIds, showCorrect, locked, onPick, onSpeak }: Props) {
  const interactive = Boolean(onPick) && !locked;
  const ringed = showCorrect ? step.correctId : null;

  return (
    <div className="mt-5">
      <div className="flex items-center gap-3.5 rounded-card border-[3px] border-ink bg-surface p-4">
        <SpeakButton label="Read the question aloud" onClick={onSpeak} />
        <p className="font-heading text-[26px] font-semibold leading-tight">{step.prompt}</p>
      </div>

      {step.showScene && (
        <div className="mt-4 overflow-hidden rounded-card border-[3px] border-ink">
          <PlantScene
            onPick={step.kind === "hotspot" && interactive ? (part) => onPick?.(part) : undefined}
            active={step.kind === "hotspot" ? visibleIds : undefined}
            wrong={step.kind === "hotspot" ? wrongIds : []}
            ringed={step.kind === "hotspot" ? ringed : null}
          />
        </div>
      )}

      {step.kind === "choice" && (
        <div className={cn("mt-4 grid gap-3", visibleIds.length === 2 ? "grid-cols-2" : "grid-cols-3")} role="group" aria-label="Answers">
          {step.options
            .filter((o) => visibleIds.includes(o.id))
            .map((o) => {
              const isWrong = wrongIds.includes(o.id);
              const isRight = showCorrect && o.id === step.correctId;
              return (
                <button
                  key={o.id}
                  type="button"
                  disabled={!interactive || isWrong}
                  onClick={() => onPick?.(o.id)}
                  className={cn(
                    "dw-press flex min-h-24 flex-col items-center justify-center gap-1 rounded-card border-[3px] border-ink p-2 font-heading text-2xl font-semibold leading-tight",
                    isRight ? "bg-teal text-[#01406D] ring-4 ring-orange" : "bg-surface text-ink",
                    isWrong && "opacity-30",
                  )}
                >
                  {o.icon ? <OptionIcon name={o.icon} /> : hasPicture(o.id) ? <PictureIcon id={o.id} /> : null}
                  <span>{o.label}</span>
                </button>
              );
            })}
        </div>
      )}
    </div>
  );
}
