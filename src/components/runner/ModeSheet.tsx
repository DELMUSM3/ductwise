"use client";

import { useEffect, useRef } from "react";
import type { Mode } from "@/domain/drill/types";
import { cn } from "@/lib/cn";

export const MODES: { id: Mode; label: string; note: string }[] = [
  { id: "watch", label: "Watch", note: "See how it is done" },
  { id: "hint", label: "Hint", note: "Fewer choices" },
  { id: "guided", label: "Guided", note: "Help if you get stuck" },
  { id: "own", label: "On my own", note: "No help" },
];

export function modeLabel(mode: Mode): string {
  return MODES.find((m) => m.id === mode)?.label ?? mode;
}

type Props = { open: boolean; current: Mode; onClose: () => void; onSelect: (mode: Mode) => void };

/** Bottom sheet built on the native dialog element: focus is trapped, Escape closes, no extra package. */
export function ModeSheet({ open, current, onClose, onSelect }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="mode-sheet-title"
      className="dw-sheet m-0 mx-auto mb-0 mt-auto w-full max-w-md rounded-t-card bg-surface p-5 text-ink backdrop:bg-black/50"
    >
      <h2 id="mode-sheet-title" className="text-2xl">How do you want to play</h2>
      <ul className="mt-4 flex flex-col gap-3">
        {MODES.map((m) => (
          <li key={m.id}>
            <button
              type="button"
              onClick={() => onSelect(m.id)}
              aria-pressed={m.id === current}
              className={cn(
                "dw-press flex min-h-18 w-full flex-col items-start justify-center rounded-control border-[3px] border-ink px-4 text-left",
                m.id === current ? "bg-teal text-[#01406D]" : "bg-surface",
              )}
            >
              <span className="font-heading text-2xl font-semibold">{m.label}</span>
              <span className="text-xl">{m.note}</span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={onClose} className="dw-press mt-4 min-h-14 w-full rounded-control border-2 border-line font-heading text-2xl font-semibold">
        Close
      </button>
    </dialog>
  );
}
