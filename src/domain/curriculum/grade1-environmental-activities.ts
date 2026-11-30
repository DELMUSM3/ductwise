// Our own short summaries for alignment. Not KICD wording. Confirm against the official design before publishing a drill.
// Pilot sub-strands are flagged. Lesson counts per the Grade 1 design.
export type SubStrand = {
  code: string; strand: string; name: string; lessons: number; pilot: boolean; engine: "picture-choice" | "sort" | "order" | "label";
};
export const GRADE1_ENV: SubStrand[] = [
  { code: "1.1", strand: "Social environment", name: "Cleaning my body", lessons: 13, pilot: true, engine: "order" },
  { code: "1.2", strand: "Social environment", name: "Our home", lessons: 8, pilot: false, engine: "picture-choice" },
  { code: "1.3", strand: "Social environment", name: "Family needs", lessons: 13, pilot: false, engine: "sort" },
  { code: "1.4", strand: "Social environment", name: "Our school", lessons: 9, pilot: false, engine: "picture-choice" },
  { code: "1.5", strand: "Social environment", name: "Our market", lessons: 9, pilot: true, engine: "sort" },
  { code: "2.1", strand: "Natural environment", name: "Weather and the sky", lessons: 12, pilot: false, engine: "picture-choice" },
  { code: "2.2", strand: "Natural environment", name: "Soil", lessons: 10, pilot: false, engine: "order" },
  { code: "2.3", strand: "Natural environment", name: "Sound", lessons: 12, pilot: false, engine: "picture-choice" },
  { code: "3.1", strand: "Resources in our environment", name: "Water", lessons: 14, pilot: true, engine: "picture-choice" },
  { code: "3.2", strand: "Resources in our environment", name: "Plants", lessons: 10, pilot: true, engine: "label" },
  { code: "3.3", strand: "Resources in our environment", name: "Animals", lessons: 10, pilot: false, engine: "sort" },
];
export const PERFORMANCE_LEVELS = ["Exceeds expectations", "Meets expectations", "Approaches expectations", "Below expectations"] as const;
