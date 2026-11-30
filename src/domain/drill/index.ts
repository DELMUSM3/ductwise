import { DrillSchema } from "../schema/drill.ts";
import type { Drill } from "../schema/drill.ts";
import { cleaningDrill } from "./cleaning.ts";
import { marketDrill } from "./market.ts";
import { plantsDrill } from "./plants.ts";
import { waterDrill } from "./water.ts";

/** Every drill is validated when this module loads, so a bad edit fails the build instead of reaching a child. */
export const DRILLS: Drill[] = [cleaningDrill, marketDrill, waterDrill, plantsDrill].map((d) => DrillSchema.parse(d));

export function getDrill(slug: string): Drill | undefined {
  return DRILLS.find((d) => d.slug === slug);
}
