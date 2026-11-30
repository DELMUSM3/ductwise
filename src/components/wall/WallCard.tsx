import Link from "next/link";
import { cn } from "@/lib/cn";
import { SubStrandIcon } from "./SubStrandIcon";

type Props = { name: string; lessons: number; href?: string; tilt: "left" | "right" };

/** A flashcard taped to the classroom wall. Orange tape is the only decoration. */
export function WallCard({ name, lessons, href, tilt }: Props) {
  const inner = (
    <>
      <span aria-hidden="true" className="absolute -top-2.5 left-1/2 h-4 w-11 -translate-x-1/2 rounded-[3px] bg-orange" />
      <SubStrandIcon name={name} />
      <span className="font-heading text-2xl font-semibold leading-tight">{name}</span>
      <span className="text-xl text-ink2">{href ? `${lessons} lessons` : "Coming soon"}</span>
    </>
  );
  const cls = cn(
    "dw-press dw-card-hover relative flex min-h-44 flex-col items-center justify-center gap-3 rounded-card border-[3px] border-ink bg-surface px-3 pb-4 pt-5 text-center",
    tilt === "left" ? "-rotate-1" : "rotate-1",
    !href && "opacity-70",
  );
  return href ? (
    <Link href={href} className={cls}>{inner}</Link>
  ) : (
    <div className={cls} aria-disabled="true">{inner}</div>
  );
}
