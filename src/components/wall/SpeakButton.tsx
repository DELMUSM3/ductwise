/** Read-aloud button. In Zip 1 it is a visual placeholder; recorded audio is wired in Zip 2. */
export function SpeakButton({ label = "Read aloud" }: { label?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="dw-press grid size-14 flex-none place-items-center rounded-control border-[3px] border-ink text-ink"
    >
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M18.5 5.5a9 9 0 0 1 0 13" />
      </svg>
    </button>
  );
}
