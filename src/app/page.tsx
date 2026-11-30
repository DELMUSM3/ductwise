import { GRADE1_ENV } from "@/domain/curriculum/grade1-environmental-activities";
import { WallCard } from "@/components/wall/WallCard";
import { DRILLS } from "@/domain/drill";

/** A card links to its drill once that drill exists. */
const drillHref = (code: string) => {
  const d = DRILLS.find((x) => x.subStrandCode === code);
  return d ? `/samples/${d.slug}` : undefined;
};


export default function HomePage() {
  const pilot = GRADE1_ENV.filter((s) => s.pilot);
  const later = GRADE1_ENV.filter((s) => !s.pilot);
  return (
    <>
      <section className="pt-8">
        <h1 className="text-[32px] leading-tight sm:text-5xl">Environmental Activities</h1>
        <p className="mt-2 text-2xl text-ink2">Grade 1</p>
      </section>

      <section aria-label="Sub-strands to practise" className="grid grid-cols-2 gap-4 py-8 sm:gap-6 lg:grid-cols-4">
        {pilot.map((s, i) => (
          <WallCard key={s.code} name={s.name} lessons={s.lessons} href={drillHref(s.code)} tilt={i % 2 === 0 ? "left" : "right"} />
        ))}
      </section>

      <section aria-label="Coming next" className="rounded-card border border-line bg-surface p-5">
        <h2 className="text-xl">Coming next</h2>
        <p className="mt-1 text-base text-ink2">
          {later.map((s) => s.name).join(", ")}. Grades 2 and 3 follow once the full curriculum design is added.
        </p>
      </section>
    </>
  );
}
