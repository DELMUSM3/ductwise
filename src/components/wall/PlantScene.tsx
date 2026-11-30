"use client";

import type { KeyboardEvent } from "react";

type Part = "flower" | "leaves" | "stem" | "roots";

const NAMES: Record<Part, string> = { flower: "Flower", leaves: "Leaves", stem: "Stem", roots: "Roots" };
// Ring centre and radii for the orange marker around a part.
const RING: Record<Part, { cx: number; cy: number; rx: number; ry: number }> = {
  flower: { cx: 120, cy: 38, rx: 36, ry: 34 },
  leaves: { cx: 120, cy: 84, rx: 70, ry: 34 },
  stem: { cx: 120, cy: 98, rx: 18, ry: 44 },
  roots: { cx: 124, cy: 176, rx: 62, ry: 62 },
};

type Props = {
  /** When set, parts become tap targets. Only ids in `active` can be tapped. */
  onPick?: (part: Part) => void;
  active?: string[];
  wrong?: string[];
  /** Part to ring in orange (the answer, shown as help or after a right tap). */
  ringed?: string | null;
};

/** Flat plant illustration. Replaceable later; keep the viewBox and the four part ids. */
export function PlantScene({ onPick, active, wrong = [], ringed = null }: Props) {
  const pickable = Boolean(onPick);
  const state = (part: Part) => {
    const off = pickable && active && !active.includes(part);
    const isWrong = wrong.includes(part);
    return { off, isWrong, dim: off || isWrong };
  };
  const hit = (part: Part) => {
    const { off, isWrong } = state(part);
    const enabled = pickable && !off && !isWrong;
    return {
      role: pickable ? ("button" as const) : undefined,
      tabIndex: enabled ? 0 : undefined,
      "aria-label": pickable ? NAMES[part] : undefined,
      "aria-disabled": pickable && !enabled ? true : undefined,
      onClick: enabled ? () => onPick?.(part) : undefined,
      onKeyDown: enabled
        ? (e: KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onPick?.(part);
            }
          }
        : undefined,
      style: { cursor: enabled ? "pointer" : "default", opacity: state(part).dim ? 0.3 : 1, transition: "opacity var(--dw-dur-base) var(--dw-ease)" },
    };
  };
  const ring = ringed && ringed in RING ? RING[ringed as Part] : null;

  return (
    <svg viewBox="0 0 240 240" role={pickable ? "group" : "img"} aria-label="A plant with a flower, leaves, a stem and roots in the soil" className="block w-full select-none bg-[#F5FEFE]">
      <rect x="0" y="130" width="240" height="110" fill="#8A5A3B" />
      <rect x="0" y="130" width="240" height="8" fill="#6F4529" />

      <g id="roots" {...hit("roots")}>
        <g stroke="#F2D9B8" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d="M120 134 C118 165 100 180 82 205" />
          <path d="M120 134 C122 170 128 190 126 222" />
          <path d="M120 134 C130 160 160 175 176 200" />
          <path d="M104 168 C92 170 80 168 70 160" />
        </g>
        {pickable && <circle cx="124" cy="176" r="58" fill="transparent" />}
      </g>

      <g id="stem" {...hit("stem")}>
        <path d="M120 132 L120 62" stroke="#2F8F5B" strokeWidth="9" strokeLinecap="round" />
        {pickable && <rect x="100" y="60" width="40" height="72" fill="transparent" />}
      </g>

      <g id="leaves" {...hit("leaves")}>
        <g fill="#3FA76B">
          <path d="M120 112 C90 112 68 96 62 74 C88 74 112 88 120 112Z" />
          <path d="M120 96 C150 96 172 80 178 58 C152 58 128 72 120 96Z" />
        </g>
        {pickable && (
          <>
            <circle cx="88" cy="94" r="30" fill="transparent" />
            <circle cx="152" cy="78" r="30" fill="transparent" />
          </>
        )}
      </g>

      <g id="flower" {...hit("flower")}>
        <g fill="#FF7A0F">
          <circle cx="120" cy="36" r="14" /><circle cx="104" cy="48" r="14" /><circle cx="136" cy="48" r="14" />
          <circle cx="104" cy="28" r="14" /><circle cx="136" cy="28" r="14" />
        </g>
        <circle cx="120" cy="38" r="11" fill="#FFC83D" />
        {pickable && <circle cx="120" cy="38" r="34" fill="transparent" />}
      </g>

      {ring && (
        <ellipse cx={ring.cx} cy={ring.cy} rx={ring.rx} ry={ring.ry} fill="none" stroke="#FF7A0F" strokeWidth="6" strokeDasharray="2 12" strokeLinecap="round" pointerEvents="none" />
      )}
    </svg>
  );
}
