import type { PickStep, Step } from "../schema/drill.ts";

/** Kept apart from the schema so the browser runner does not need to load Zod. */
export const isPick = (s: Step): s is PickStep => s.kind === "hotspot" || s.kind === "choice";
