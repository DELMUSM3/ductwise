/** Three steps as bars with the logo's rising arrow at the end. The arrow is used here and nowhere else. */
export function StepMarker({ current, total = 3 }: { current: number; total?: number }) {
  return (
    <div className="flex items-center gap-2" role="img" aria-label={`Step ${current} of ${total}`}>
      {Array.from({ length: total }, (_, i) => {
        const n = i + 1;
        const tone = n < current ? "bg-teal" : n === current ? "bg-orange" : "bg-surface2";
        return <span key={n} className={`h-4 flex-1 rounded-full ${tone}`} />;
      })}
      <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" className="flex-none">
        <path d="M4 22 12 12l5 5L25 5M17 4h8v8" fill="none" stroke="#FF7A0F" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
