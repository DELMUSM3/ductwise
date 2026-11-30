import type { Score } from "@/domain/scoring/bands";

function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 48 48" width="64" height="64" aria-hidden="true">
      <path d="M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2 6-13Z" fill={filled ? "#FF7A0F" : "var(--dw-surface-2)"} />
    </svg>
  );
}

/** The one expressive moment: the poster settles in once. */
export function ResultPoster({ title, score }: { title: string; score: Score }) {
  return (
    <div className="dw-settle mt-8 rounded-card border-[3px] border-ink bg-surface px-5 py-8 text-center">
      <h2 className="text-[32px]">{title} done</h2>
      <div className="my-5 flex justify-center gap-2.5" role="img" aria-label={`${score.stars} of 3 stars`}>
        {[0, 1, 2].map((i) => <Star key={i} filled={i < score.stars} />)}
      </div>
      <p className="font-heading text-2xl font-semibold tabular-nums">{score.accuracy}% first try</p>
      <p className="mt-2 font-heading text-2xl font-semibold text-teal-ink">{score.label}</p>
    </div>
  );
}
