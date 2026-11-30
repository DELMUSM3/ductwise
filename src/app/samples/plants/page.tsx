import type { Metadata } from "next";
import { Button, ButtonLink } from "@/components/ui/Button";
import { PlantScene } from "@/components/wall/PlantScene";
import { SpeakButton } from "@/components/wall/SpeakButton";
import { StepMarker } from "@/components/wall/StepMarker";

export const metadata: Metadata = { title: "Plants sample" };

const OPTIONS = ["Flower", "Roots", "Leaves"] as const;

// Static design preview. Taps, audio and scoring arrive in Zip 2 (runner) and Zip 7 (server scoring).
export default function PlantsSamplePage() {
  return (
    <div className="mx-auto max-w-md pb-4 pt-6">
      <StepMarker current={2} />

      <div className="mt-5 flex items-center gap-3.5 rounded-card border-[3px] border-ink bg-surface p-4">
        <SpeakButton label="Read the question aloud" />
        <p className="font-heading text-[26px] font-semibold leading-tight">Tap the roots of the plant</p>
      </div>

      <div className="mt-4 overflow-hidden rounded-card border-[3px] border-ink">
        <PlantScene />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3" role="group" aria-label="Answers">
        {OPTIONS.map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={label === "Roots"}
            className={`dw-press min-h-22 rounded-card border-[3px] border-ink p-2 font-heading text-2xl font-semibold ${
              label === "Roots" ? "bg-teal text-[#01406D]" : "bg-surface text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <Button className="mt-5 w-full">Check</Button>
      <ButtonLink href="/" variant="outline" className="mt-3 w-full">Back to the wall</ButtonLink>

      <p className="mt-6 text-base text-ink2">Design preview. Answers are not scored yet.</p>
    </div>
  );
}
