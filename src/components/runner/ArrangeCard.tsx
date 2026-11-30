"use client";

import { PictureIcon, hasPicture } from "@/components/wall/PictureIcon";
import { cn } from "@/lib/cn";

type Props = {
  id: string;
  label: string;
  onClick?: () => void;
  selected?: boolean;
  /** Fixed in place by a hint or already right. Not tappable. */
  locked?: boolean;
  /** Small version used inside a basket or a slot. */
  compact?: boolean;
  hint?: string;
};

/** One item: its picture when we have one, and always its label (the picture never carries the meaning alone). */
export function ArrangeCard({ id, label, onClick, selected, locked, compact, hint }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick || locked}
      aria-pressed={selected}
      aria-label={hint ? `${label}. ${hint}` : label}
      className={cn(
        "dw-press flex items-center gap-2 rounded-control border-[3px] border-ink bg-surface text-left font-heading font-semibold leading-tight",
        compact ? "min-h-14 px-2 text-xl" : "min-h-24 flex-col justify-center px-2 py-2 text-center text-2xl",
        selected && "ring-4 ring-orange",
        locked && "border-teal bg-teal/20",
      )}
    >
      {hasPicture(id) && <PictureIcon id={id} size={compact ? 40 : 56} />}
      <span>{label}</span>
    </button>
  );
}
