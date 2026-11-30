// Drill shapes for Grade 1 picture drills. Plain types for now; Zod schemas arrive in Zip 3.
export type Mode = "watch" | "hint" | "guided" | "own";

export type IconName = "flower" | "leaves" | "stem" | "roots" | "water" | "pull" | "foot";

export type Option = { id: string; label: string; icon?: IconName };

export type Step = {
  id: string;
  /** hotspot: tap a part of the scene. choice: tap a picture card. */
  kind: "hotspot" | "choice";
  prompt: string;
  options: Option[];
  correctId: string;
  praise: string;
  showScene: boolean;
};

export type Drill = {
  slug: string;
  title: string;
  /** Curriculum node, for example "3.2". */
  subStrandCode: string;
  scene: "plant";
  steps: Step[];
  /** Words to record for the shared clips. */
  clipText: Record<SharedClip, string>;
};

/** Recorded audio clip ids. Files live at /audio/g1/<slug>/<id>.mp3 */
export const SHARED_CLIPS = ["intro", "retry", "done-exceeds", "done-meets", "done-approaches", "done-below"] as const;
export type SharedClip = (typeof SHARED_CLIPS)[number];

export function audioSrc(slug: string, clipId: string): string {
  return `/audio/g1/${slug}/${clipId}.mp3`;
}
