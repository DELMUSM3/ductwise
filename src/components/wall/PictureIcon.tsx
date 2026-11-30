import type { ReactNode } from "react";

// Simple flat pictures for answers, drawn on a 48 by 48 grid in the Concept A style:
// flat fills from the palette and a navy outline (light in dark mode via --dw-wm). Our own drawings; swap any file or path later.
const O = { stroke: "var(--dw-wm)", strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const G = "#3FA76B", BR = "#8A5A3B", TE = "#01B4BA", OR = "#FF7A0F", YE = "#FFC83D", GR = "#9AA7B1";

const ART: Record<string, ReactNode> = {
  river: <><path d="M4 12c6-3 10 3 16 0s10 3 16 0 6-2 8-1v8H4Z" fill={G} {...O} /><path d="M4 22c6-4 10 4 16 0s10 4 16 0 6-2 8-1v18H4Z" fill={TE} {...O} /></>,
  table: <><rect x="6" y="14" width="36" height="7" rx="2" fill={BR} {...O} /><path d="M11 21v18M37 21v18" {...O} fill="none" strokeWidth={3} /></>,
  stone: <path d="M7 36c-2-9 5-19 15-19 11 0 20 7 19 19Z" fill={GR} {...O} />,
  rain: <><path d="M13 27a7 7 0 0 1 1-14 9 9 0 0 1 17-1 7 7 0 0 1 3 15Z" fill={GR} {...O} /><path d="M15 33l-2 6M24 33l-2 6M33 33l-2 6" stroke={TE} strokeWidth={3} strokeLinecap="round" /></>,
  drinking: <><path d="M13 9h22l-3 31H16Z" fill="#fff" {...O} /><path d="M14.5 21h19l-1.5 19H16Z" fill={TE} /><path d="M13 9h22l-3 31H16Z" fill="none" {...O} /></>,
  borehole: <><rect x="8" y="34" width="22" height="7" fill={GR} {...O} /><path d="M16 34V12h8v22" fill={TE} {...O} /><path d="M16 14h-8l-2 6" fill="none" {...O} strokeWidth={3} /><path d="M24 17h9" fill="none" {...O} strokeWidth={3} /><path d="M37 22c-2 3-2 6 0 6s2-3 0-6Z" fill={TE} /></>,
  washing: <><path d="M6 24h36c0 9-5 15-18 15S6 33 6 24Z" fill={TE} {...O} /><circle cx="17" cy="15" r="5" fill="#fff" {...O} /><circle cx="28" cy="11" r="4" fill="#fff" {...O} /><circle cx="35" cy="18" r="3" fill="#fff" {...O} /></>,
  cooking: <><path d="M10 22h28v10c0 5-4 8-14 8s-14-3-14-8Z" fill={GR} {...O} /><path d="M7 22h34" {...O} strokeWidth={3} /><path d="M18 17c-2-3 2-4 0-7M26 17c-2-3 2-4 0-7M34 17c-2-3 2-4 0-7" stroke={GR} strokeWidth={2.5} fill="none" strokeLinecap="round" /></>,
  mango: <><path d="M9 30C7 18 17 8 30 10c10 2 11 16 5 25-7 9-24 8-26-5Z" fill="#FFB02E" {...O} /><path d="M30 11c9 3 9 16 4 24 2-9 0-17-4-24Z" fill="#E4572E" /><path d="M31 10c-1-4 2-6 6-6 0 4-2 6-6 6Z" fill={G} {...O} /></>,
  banana: <path d="M9 12c1 17 12 28 32 26-2 4-9 6-17 5C10 41 4 28 6 13Z" fill={YE} {...O} />,
  orange: <><circle cx="24" cy="27" r="14" fill={OR} {...O} /><path d="M24 13c1-5 5-6 8-5-1 4-4 6-8 5Z" fill={G} {...O} /></>,
  cabbage: <><circle cx="24" cy="25" r="16" fill={G} {...O} /><path d="M24 9c-6 8-6 22 0 32M24 25c-6 0-11 4-13 9M24 25c6 0 11 4 13 9" fill="none" {...O} strokeWidth={1.8} /></>,
  sukuma: <><path d="M24 42V24" {...O} strokeWidth={3} /><path d="M24 26C13 26 7 19 7 9c10 0 17 7 17 17Z" fill={G} {...O} /><path d="M24 26c11 0 17-7 17-17-10 0-17 7-17 17Z" fill="#2F8F5B" {...O} /><path d="M24 36c-8 0-12-5-12-11 7 0 12 4 12 11Z" fill={G} {...O} /></>,
  carrot: <><path d="M36 14 10 40c-2 2-3 0-2-2l10-24c3-5 14-5 18 0Z" fill={OR} {...O} /><path d="M36 14c3-3 4-7 4-9M36 14c3 0 7 0 9-2M36 14c1 3 1 6 0 8" stroke={G} strokeWidth={3} strokeLinecap="round" /></>,
  toothbrush: <><rect x="4" y="30" width="36" height="7" rx="3.5" fill={TE} {...O} /><rect x="30" y="18" width="12" height="12" rx="2" fill="#fff" {...O} /><path d="M33 18v-6M37 18v-6M41 18v-6" {...O} /></>,
  comb: <><rect x="5" y="12" width="38" height="12" rx="3" fill={OR} {...O} /><path d="M10 24v12M16 24v12M22 24v12M28 24v12M34 24v12M40 24v12" {...O} /></>,
  cup: <><path d="M10 12h24v16c0 7-5 11-12 11s-12-4-12-11Z" fill={TE} {...O} /><path d="M34 16h4c4 0 4 9 0 9h-5" fill="none" {...O} strokeWidth={3} /></>,
  wet: <><path d="M8 8h26v8H8Z" fill={GR} {...O} /><path d="M34 12h6v8" fill="none" {...O} strokeWidth={3} /><path d="M14 22c-2 4-2 8 0 8s2-4 0-8ZM21 24c-2 4-2 8 0 8s2-4 0-8ZM28 22c-2 4-2 8 0 8s2-4 0-8Z" fill={TE} /><path d="M6 40c4-6 10-6 14-2h18c4 0 4 6 0 6H12Z" fill={YE} {...O} /></>,
  soap: <><rect x="6" y="24" width="30" height="16" rx="6" fill={YE} {...O} /><circle cx="30" cy="14" r="6" fill="#fff" {...O} /><circle cx="19" cy="10" r="4" fill="#fff" {...O} /><circle cx="41" cy="26" r="3" fill="#fff" {...O} /></>,
  rinse: <><path d="M6 36c0-10 8-16 18-16s18 6 18 16Z" fill={YE} {...O} /><path d="M24 4v8M16 6v8M32 6v8" stroke={TE} strokeWidth={3.5} strokeLinecap="round" /><path d="M14 42c3-2 6-2 10 0s7 2 10 0" stroke={TE} strokeWidth={3} fill="none" strokeLinecap="round" /></>,
  dry: <><rect x="8" y="10" width="32" height="28" rx="3" fill={OR} {...O} /><path d="M8 18h32M14 38v-6M22 38v-6M30 38v-6" {...O} strokeWidth={1.8} /></>,
};

export const PICTURE_IDS = Object.keys(ART);
export const hasPicture = (id: string) => id in ART;

export function PictureIcon({ id, size = 56 }: { id: string; size?: number }) {
  const art = ART[id];
  if (!art) return null;
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="shrink-0">
      {art}
    </svg>
  );
}
