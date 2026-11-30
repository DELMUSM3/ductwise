import type { IconName } from "@/domain/drill/types";

const p = { viewBox: "0 0 48 48", width: 56, height: 56, "aria-hidden": true } as const;

export function OptionIcon({ name }: { name: IconName }) {
  switch (name) {
    case "leaves":
      return (
        <svg {...p}><path d="M24 40V24" stroke="#2F8F5B" strokeWidth="3" strokeLinecap="round" /><path d="M24 30C14 30 8 24 7 15c9 0 16 5 17 15Z" fill="#3FA76B" /><path d="M24 24c9 0 15-5 17-13-9 0-16 5-17 13Z" fill="#3FA76B" /></svg>
      );
    case "roots":
      return (
        <svg {...p}><rect x="4" y="6" width="40" height="6" fill="#8A5A3B" /><g stroke="#8A5A3B" strokeWidth="3.5" strokeLinecap="round" fill="none"><path d="M24 12v28" /><path d="M24 20c-6 3-10 8-12 14" /><path d="M24 20c6 3 10 8 12 14" /><path d="M24 28c-4 2-6 5-7 8" /></g></svg>
      );
    case "flower":
      return (
        <svg {...p}><g fill="#FF7A0F"><circle cx="24" cy="12" r="7" /><circle cx="14" cy="20" r="7" /><circle cx="34" cy="20" r="7" /><circle cx="18" cy="30" r="7" /><circle cx="30" cy="30" r="7" /></g><circle cx="24" cy="21" r="6" fill="#FFC83D" /></svg>
      );
    case "stem":
      return <svg {...p}><path d="M24 6v36" stroke="#2F8F5B" strokeWidth="6" strokeLinecap="round" /></svg>;
    case "water":
      return (
        <svg {...p}><rect x="10" y="20" width="22" height="16" rx="4" fill="#01B4BA" /><path d="M32 26l9-7" stroke="#01B4BA" strokeWidth="4" strokeLinecap="round" /><path d="M10 24c-5 0-5 8 0 8" stroke="#01B4BA" strokeWidth="3" fill="none" strokeLinecap="round" /><g fill="#01B4BA"><circle cx="43" cy="26" r="1.8" /><circle cx="42" cy="32" r="1.8" /><circle cx="46" cy="30" r="1.8" /></g></svg>
      );
    case "pull":
      return (
        <svg {...p}><path d="M24 40V18" stroke="#2F8F5B" strokeWidth="3.5" strokeLinecap="round" /><path d="M24 24c-6 0-10-3-11-8 6 0 10 3 11 8Z" fill="#3FA76B" /><path d="M24 40c-3 2-5 4-6 6M24 40c3 2 5 4 6 6" stroke="#8A5A3B" strokeWidth="3" strokeLinecap="round" fill="none" /><path d="M36 20V6m-6 6 6-6 6 6" stroke="#C25100" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
      );
    case "foot":
      return (
        <svg {...p}><ellipse cx="24" cy="32" rx="9" ry="11" style={{ fill: "var(--dw-wm)" }} /><g style={{ fill: "var(--dw-wm)" }}><circle cx="14" cy="16" r="3.2" /><circle cx="21" cy="12" r="3.2" /><circle cx="28" cy="12" r="3.2" /><circle cx="35" cy="16" r="3.2" /></g></svg>
      );
  }
}
