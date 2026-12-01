"use client";

import { useState } from "react";
import type { Drill } from "@/domain/drill/types";
import { ExerciseRunner } from "@/components/runner/ExerciseRunner";
import { Button } from "@/components/ui/Button";

type Props = {
  drill: Drill;
  /** Present when the link carries a valid class code. */
  roster: { className: string; learners: { id: string; firstName: string }[] } | null;
  /** The link had a class code, but we could not find the class. */
  classProblem: boolean;
};

const key = (slug: string) => `dw:learner:${slug}`;

/** The shared link: pick your name from the class list (if there is one), then play. Saving results to a learner comes in Zip 7. */
export function DrillEntry({ drill, roster, classProblem }: Props) {
  const [learnerId, setLearnerId] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(false);

  const choose = (id: string) => {
    try {
      sessionStorage.setItem(key(drill.slug), id); // the id only, never the name
    } catch {
      /* storage can be blocked */
    }
    setLearnerId(id);
  };

  if (roster && !learnerId) {
    return (
      <div className="mx-auto max-w-md pb-4 pt-6">
        <h1 className="text-[32px] leading-tight">Who is playing?</h1>
        <p className="mt-2 text-2xl text-ink2">{roster.className}</p>
        <ul className="mt-5 grid grid-cols-2 gap-3">
          {roster.learners.map((l) => (
            <li key={l.id}>
              <button type="button" onClick={() => choose(l.id)} className="dw-press min-h-16 w-full rounded-control border-[3px] border-ink bg-surface px-3 font-heading text-2xl font-semibold">
                {l.firstName}
              </button>
            </li>
          ))}
        </ul>
        {roster.learners.length === 0 && <p className="mt-4 text-2xl">Your teacher has not added names yet.</p>}
        <Button variant="outline" className="mt-5 w-full" onClick={() => setSkipped(true)}>My name is not here</Button>
        {skipped && <p className="mt-3 text-xl text-ink2">Ask your teacher to add your name. You can still play now.</p>}
        {skipped && <Button className="mt-3 w-full" onClick={() => setLearnerId("none")}>Play now</Button>}
      </div>
    );
  }

  return (
    <>
      {classProblem && (
        <p className="mx-auto mb-2 max-w-md rounded-card border-[3px] border-orange bg-surface p-3 text-xl">
          This class link is not working. Ask your teacher for a new one. You can still play.
        </p>
      )}
      <ExerciseRunner drill={drill} />
    </>
  );
}
