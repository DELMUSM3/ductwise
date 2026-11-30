const common = { viewBox: "0 0 48 48", width: 56, height: 56, "aria-hidden": true } as const;

export function SubStrandIcon({ name }: { name: string }) {
  switch (name) {
    case "Plants":
      return (
        <svg {...common}>
          <path d="M24 42V22" stroke="#2F8F5B" strokeWidth="4" strokeLinecap="round" />
          <path d="M24 28C14 28 8 22 7 14c9 0 16 4 17 14Z" fill="#3FA76B" />
          <path d="M24 22c9 0 15-5 17-12-9 0-16 4-17 12Z" fill="#3FA76B" />
        </svg>
      );
    case "Our market":
      return (
        <svg {...common}>
          <path d="M8 20h32l-4 20H12L8 20Z" fill="#FF7A0F" />
          <path d="M15 20c0-9 18-9 18 0" fill="none" stroke="#C25100" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="19" cy="28" r="3" fill="#FFC83D" />
          <circle cx="29" cy="30" r="3" fill="#2F8F5B" />
        </svg>
      );
    case "Cleaning my body":
      return (
        <svg {...common}>
          <rect x="6" y="28" width="32" height="8" rx="4" fill="#01B4BA" />
          <path d="M34 28V16h4v12M30 28V18h3v10M26 28V20h3v8" style={{ stroke: "var(--dw-wm)" }} strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="14" cy="14" r="4" fill="#fff" stroke="#01B4BA" strokeWidth="2.5" />
          <circle cx="22" cy="9" r="2.5" fill="#fff" stroke="#01B4BA" strokeWidth="2" />
        </svg>
      );
    case "Water":
      return (
        <svg {...common}>
          <path d="M24 5C16 16 11 22 11 29a13 13 0 0 0 26 0c0-7-5-13-13-24Z" fill="#01B4BA" />
          <path d="M18 30a6 6 0 0 0 5 6" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    default:
      return <svg {...common}><circle cx="24" cy="24" r="14" style={{ fill: "var(--dw-surface-2)" }} /></svg>;
  }
}
