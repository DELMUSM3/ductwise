// Writes docs/audio-script.md: every clip to record, its file name and the words to say.
// Run: node --experimental-strip-types scripts/audio-script.ts
import { writeFileSync } from "node:fs";
import { DRILLS } from "../src/domain/drill/index.ts";
import { SHARED_CLIPS, audioSrc } from "../src/domain/drill/types.ts";
import type { Drill } from "../src/domain/drill/types.ts";

export function clipsFor(d: Drill): { file: string; text: string }[] {
  const rows: { file: string; text: string }[] = [];
  for (const c of SHARED_CLIPS) rows.push({ file: audioSrc(d.slug, c), text: d.clipText[c] });
  for (const s of d.steps) {
    rows.push({ file: audioSrc(d.slug, `${s.id}-prompt`), text: s.prompt });
    rows.push({ file: audioSrc(d.slug, `${s.id}-praise`), text: s.praise });
  }
  return rows;
}

if (process.argv[1]?.endsWith("audio-script.ts")) {
  const parts: string[] = [
    "# Audio to record",
    "",
    "Record each line in a calm, clear, friendly voice at a steady pace, one file per row. Save as MP3 (mono, 64 to 96 kbps) at the path shown. Files go under `public`.",
    "",
  ];
  let total = 0;
  for (const d of DRILLS) {
    const rows = clipsFor(d);
    total += rows.length;
    parts.push(`## ${d.title} (${d.subStrandCode}, ${rows.length} clips)`, "", "| # | File | Say |", "|---|------|-----|");
    rows.forEach((r, i) => parts.push(`| ${i + 1} | \`public${r.file}\` | ${r.text} |`));
    parts.push("");
  }
  writeFileSync("docs/audio-script.md", parts.join("\n"));
  console.log(`wrote docs/audio-script.md with ${total} clips`);
}
