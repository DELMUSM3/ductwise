import { z } from "zod";
import { ICON_NAMES, SHARED_CLIPS } from "../drill/types.ts";
import { shuffleDifferent, shuffleSeeded } from "./shuffle.ts";

const idSchema = z.string().regex(/^[a-z0-9][a-z0-9-]{0,39}$/, "lowercase letters, digits and hyphens");
const learnerText = (max: number) =>
  z.string().trim().min(1).max(max).refine((s) => !s.includes("!"), "no exclamation marks in learner text");
const unique = (ids: string[]) => new Set(ids).size === ids.length;

export const OptionSchema = z.object({ id: idSchema, label: learnerText(40), icon: z.enum(ICON_NAMES).optional() }).strict();
export type Option = z.infer<typeof OptionSchema>;

const base = { id: idSchema, prompt: learnerText(120), praise: learnerText(120), showScene: z.boolean() };

export const PickStepSchema = z
  .object({ ...base, kind: z.enum(["hotspot", "choice"]), options: z.array(OptionSchema).min(2).max(4), correctId: idSchema })
  .strict()
  .superRefine((s, ctx) => {
    const ids = s.options.map((o) => o.id);
    if (!unique(ids)) ctx.addIssue({ code: "custom", message: "option ids must be unique", path: ["options"] });
    if (!ids.includes(s.correctId)) ctx.addIssue({ code: "custom", message: "correctId must be one of the options", path: ["correctId"] });
  });

export const SortStepSchema = z
  .object({
    ...base,
    kind: z.literal("sort"),
    bins: z.array(OptionSchema).min(2).max(3),
    items: z.array(OptionSchema).min(2).max(6),
    /** item id -> bin id */
    key: z.record(idSchema, idSchema),
  })
  .strict()
  .superRefine((s, ctx) => {
    const binIds = s.bins.map((b) => b.id);
    const itemIds = s.items.map((i) => i.id);
    if (!unique(binIds)) ctx.addIssue({ code: "custom", message: "bin ids must be unique", path: ["bins"] });
    if (!unique(itemIds)) ctx.addIssue({ code: "custom", message: "item ids must be unique", path: ["items"] });
    const keyIds = Object.keys(s.key);
    if (keyIds.length !== itemIds.length || !itemIds.every((id) => id in s.key))
      ctx.addIssue({ code: "custom", message: "key must cover every item exactly once", path: ["key"] });
    if (!Object.values(s.key).every((b) => binIds.includes(b)))
      ctx.addIssue({ code: "custom", message: "key points to an unknown bin", path: ["key"] });
    if (!binIds.every((b) => Object.values(s.key).includes(b)))
      ctx.addIssue({ code: "custom", message: "every bin needs at least one item", path: ["key"] });
  });

export const OrderStepSchema = z
  .object({
    ...base,
    kind: z.literal("order"),
    items: z.array(OptionSchema).min(3).max(5),
    /** item ids in the correct order */
    sequence: z.array(idSchema),
  })
  .strict()
  .superRefine((s, ctx) => {
    const itemIds = s.items.map((i) => i.id);
    if (!unique(itemIds)) ctx.addIssue({ code: "custom", message: "item ids must be unique", path: ["items"] });
    if (s.sequence.length !== itemIds.length || !s.sequence.every((id) => itemIds.includes(id)) || !unique(s.sequence))
      ctx.addIssue({ code: "custom", message: "sequence must use every item once", path: ["sequence"] });
  });

export const StepSchema = z.union([PickStepSchema, SortStepSchema, OrderStepSchema]);
export type PickStep = z.infer<typeof PickStepSchema>;
export type SortStep = z.infer<typeof SortStepSchema>;
export type OrderStep = z.infer<typeof OrderStepSchema>;
export type Step = z.infer<typeof StepSchema>;

const clipText = z
  .object(Object.fromEntries(SHARED_CLIPS.map((c) => [c, learnerText(120)])) as Record<(typeof SHARED_CLIPS)[number], ReturnType<typeof learnerText>>)
  .strict();

export const DrillSchema = z
  .object({
    slug: idSchema,
    title: learnerText(40),
    /** Curriculum node, for example "3.2" */
    subStrandCode: z.string().regex(/^\d\.\d{1,2}$/),
    scene: z.enum(["plant", "none"]),
    /** draft until a teacher has checked it against the official KICD design */
    status: z.enum(["draft", "reviewed"]),
    clipText,
    steps: z.array(StepSchema).min(1).max(6),
  })
  .strict()
  .superRefine((d, ctx) => {
    if (!unique(d.steps.map((s) => s.id))) ctx.addIssue({ code: "custom", message: "step ids must be unique", path: ["steps"] });
  });
export type Drill = z.infer<typeof DrillSchema>;

// ---- Public projection: what the browser may receive. Built as an allowlist, then re-validated with strict schemas. ----
const PublicPick = z.object({ id: idSchema, kind: z.enum(["hotspot", "choice"]), prompt: z.string(), showScene: z.boolean(), options: z.array(OptionSchema) }).strict();
const PublicSort = z.object({ id: idSchema, kind: z.literal("sort"), prompt: z.string(), showScene: z.boolean(), bins: z.array(OptionSchema), items: z.array(OptionSchema) }).strict();
const PublicOrder = z.object({ id: idSchema, kind: z.literal("order"), prompt: z.string(), showScene: z.boolean(), items: z.array(OptionSchema) }).strict();
export const PublicDrillSchema = z
  .object({
    slug: idSchema,
    title: z.string(),
    subStrandCode: z.string(),
    scene: z.enum(["plant", "none"]),
    steps: z.array(z.union([PublicPick, PublicSort, PublicOrder])),
  })
  .strict();
export type PublicDrill = z.infer<typeof PublicDrillSchema>;

/** Field names that must never appear anywhere in a public drill. Tested by scanning the output. */
export const SECRET_KEYS = ["correctId", "key", "sequence", "praise", "clipText"] as const;

export function toPublic(drill: Drill): PublicDrill {
  const steps = drill.steps.map((s) => {
    const seed = `${drill.slug}:${s.id}`;
    const common = { id: s.id, prompt: s.prompt, showScene: s.showScene };
    switch (s.kind) {
      case "hotspot":
      case "choice":
        return { ...common, kind: s.kind, options: s.options.map((o) => ({ ...o })) };
      case "sort":
        return { ...common, kind: s.kind, bins: s.bins.map((b) => ({ ...b })), items: shuffleSeeded(s.items, seed).map((i) => ({ ...i })) };
      case "order":
        return { ...common, kind: s.kind, items: shuffleDifferent(s.items, seed, (a, b) => a.id === b.id).map((i) => ({ ...i })) };
    }
  });
  // Order puzzles must not already be in the correct order: shuffleDifferent compares to authored order, which equals the key order.
  return PublicDrillSchema.parse({ slug: drill.slug, title: drill.title, subStrandCode: drill.subStrandCode, scene: drill.scene, steps });
}
