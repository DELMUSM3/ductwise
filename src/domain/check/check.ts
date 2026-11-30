import { z } from "zod";
import type { Answer } from "./core.ts";

export { AnswerError, checkAnswer } from "./core.ts";
export type { Answer, CheckResult } from "./core.ts";

const id = z.string().regex(/^[a-z0-9][a-z0-9-]{0,39}$/);
/** Validates an answer arriving over the network. Server only. */
export const AnswerSchema: z.ZodType<Answer> = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("pick"), optionId: id }).strict(),
  z.object({ kind: z.literal("sort"), placement: z.record(id, id) }).strict(),
  z.object({ kind: z.literal("order"), sequence: z.array(id).max(8) }).strict(),
]);
