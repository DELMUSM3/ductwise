import { Mark } from "./Mark";
import { Wordmark } from "./Wordmark";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Mark className="h-10 w-auto" aria-hidden="true" role="presentation" />
      {compact ? <span className="sr-only">DuctWise</span> : <Wordmark className="h-8 w-auto" />}
    </span>
  );
}
