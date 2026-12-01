import type { Drill } from "../schema/drill.ts";

/** What the server keeps privately for a drill. Never sent to a browser. */
export type AnswerKey = {
  clipText: Record<string, string>;
  steps: Record<string, { kind: string; praise: string; correctId?: string; key?: Record<string, string>; sequence?: string[] }>;
};

export function answerKeyFor(drill: Drill): AnswerKey {
  const steps: AnswerKey["steps"] = {};
  for (const s of drill.steps) {
    if (s.kind === "sort") steps[s.id] = { kind: s.kind, praise: s.praise, key: { ...s.key } };
    else if (s.kind === "order") steps[s.id] = { kind: s.kind, praise: s.praise, sequence: [...s.sequence] };
    else steps[s.id] = { kind: s.kind, praise: s.praise, correctId: s.correctId };
  }
  return { clipText: { ...drill.clipText }, steps };
}
