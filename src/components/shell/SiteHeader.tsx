import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 pt-5 sm:px-8">
      <Link href="/" aria-label="DuctWise home" className="rounded-control">
        <Logo />
      </Link>
      <ThemeToggle />
    </header>
  );
}
