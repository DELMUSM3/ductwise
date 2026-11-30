"use client";

import { SpeakButton } from "@/components/wall/SpeakButton";

/** The question: a speaker button and one short sentence. Shared by every kind of step. */
export function PromptCard({ prompt, onSpeak }: { prompt: string; onSpeak: () => void }) {
  return (
    <div className="flex items-center gap-3.5 rounded-card border-[3px] border-ink bg-surface p-4">
      <SpeakButton label="Read the question aloud" onClick={onSpeak} />
      <p className="font-heading text-[26px] font-semibold leading-tight">{prompt}</p>
    </div>
  );
}
