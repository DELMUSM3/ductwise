import type { Mode } from "../drill/types.ts";
import type { OrderStep, SortStep } from "../schema/drill.ts";

// Helpers for the Sort and Order screens. Pure, so they are tested without a browser.
// LOCAL ONLY (Zip 4): these read the answer key in the browser. Zip 7 moves hints and checks to the server.

/** The item ids kept in the right place at the start. Only Hint mode helps, with about half the items. */
export function hintCount(total: number, mode: Mode): number {
  return mode === "hint" ? Math.ceil(total / 2) : 0;
}

/** Sort: the items already in their right basket in Hint mode (first items as authored). */
export function hintPlacement(step: SortStep, mode: Mode): Record<string, string> {
  const n = hintCount(step.items.length, mode);
  const out: Record<string, string> = {};
  for (const item of step.items.slice(0, n)) out[item.id] = step.key[item.id] as string;
  return out;
}

/** Order: the first items already in the right slots in Hint mode. */
export function hintSequence(step: OrderStep, mode: Mode): string[] {
  return step.sequence.slice(0, hintCount(step.items.length, mode));
}

/** After a wrong check, keep the leading run of items that are already in the right slots. */
export function correctPrefix(submitted: string[], correct: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < submitted.length; i++) {
    if (submitted[i] !== correct[i]) break;
    out.push(submitted[i] as string);
  }
  return out;
}

/** After a wrong check, keep only the items that are in the right basket. */
export function keepCorrectPlacement(placement: Record<string, string>, key: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(placement).filter(([item, bin]) => key[item] === bin));
}
