import { z } from "zod";
import type { Step } from "../schema/drill.ts";

const id = z.string().regex(/^[a-z0-9][a-z0-9-]{0,39}$/);
export const AnswerSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("pick"), optionId: id }).strict(),
  z.object({ kind: z.literal("sort"), placement: z.record(id, id) }).strict(),
  z.object({ kind: z.literal("order"), sequence: z.array(id).max(8) }).strict(),
]);
export type Answer = z.infer<typeof AnswerSchema>;

/** The answer does not fit the step (wrong kind, unknown ids). The server maps this to a 400. */
export class AnswerError extends Error {}

export type CheckResult = { correct: boolean; wrongItemIds: string[] };

/** Runs on the server only (from Zip 7). Takes the private step, never sent to the browser. */
export function checkAnswer(step: Step, answer: Answer): CheckResult {
  switch (step.kind) {
    case "hotspot":
    case "choice": {
      if (answer.kind !== "pick") throw new AnswerError("expected a pick answer");
      if (!step.options.some((o) => o.id === answer.optionId)) throw new AnswerError("unknown option");
      return { correct: answer.optionId === step.correctId, wrongItemIds: [] };
    }
    case "sort": {
      if (answer.kind !== "sort") throw new AnswerError("expected a sort answer");
      const itemIds = step.items.map((i) => i.id);
      const binIds = step.bins.map((b) => b.id);
      for (const [item, bin] of Object.entries(answer.placement)) {
        if (!itemIds.includes(item)) throw new AnswerError("unknown item");
        if (!binIds.includes(bin)) throw new AnswerError("unknown bin");
      }
      const wrong = itemIds.filter((i) => answer.placement[i] !== step.key[i]);
      return { correct: wrong.length === 0, wrongItemIds: wrong };
    }
    case "order": {
      if (answer.kind !== "order") throw new AnswerError("expected an order answer");
      const itemIds = step.items.map((i) => i.id);
      const seq = answer.sequence;
      if (seq.length !== itemIds.length || new Set(seq).size !== seq.length || !seq.every((x) => itemIds.includes(x)))
        throw new AnswerError("sequence must use every item once");
      const wrong = seq.filter((x, i) => x !== step.sequence[i]);
      return { correct: wrong.length === 0, wrongItemIds: wrong };
    }
  }
}
