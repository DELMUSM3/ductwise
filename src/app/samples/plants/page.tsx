import type { Metadata } from "next";
import { ExerciseRunner } from "@/components/runner/ExerciseRunner";
import { plantsDrill } from "@/domain/drill/plants";

export const metadata: Metadata = { title: "Plants sample" };

export default function PlantsSamplePage() {
  return <ExerciseRunner drill={plantsDrill} />;
}
