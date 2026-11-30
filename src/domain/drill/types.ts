// Shared constants and the types derived from the schema. The schema (src/domain/schema/drill.ts) is the source of truth.
export const MODES = ["watch", "hint", "guided", "own"] as const;
export type Mode = (typeof MODES)[number];

export const ICON_NAMES = ["flower", "leaves", "stem", "roots", "water", "pull", "foot"] as const;
export type IconName = (typeof ICON_NAMES)[number];

/** Recorded audio clip ids shared by every drill. Files live at /audio/g1/<slug>/<id>.mp3 */
export const SHARED_CLIPS = ["intro", "retry", "done-exceeds", "done-meets", "done-approaches", "done-below"] as const;
export type SharedClip = (typeof SHARED_CLIPS)[number];

export function audioSrc(slug: string, clipId: string): string {
  return `/audio/g1/${slug}/${clipId}.mp3`;
}

export type { Drill, Step, PickStep, SortStep, OrderStep, Option } from "../schema/drill.ts";
