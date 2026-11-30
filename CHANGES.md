# Zip 1: foundation (concept A, classroom wall)

Unzip at the repo root and overwrite. Undo: `git revert` the commit.

## Added
- package.json, tsconfig.json, next-env.d.ts, next.config.ts (security headers and CSP), postcss.config.mjs, eslint.config.mjs, vercel.ts, .env.example, README.md
- src/app: layout.tsx (fonts, theme, shell), page.tsx (home wall), samples/plants/page.tsx (static drill preview), not-found.tsx, globals.css, icon.svg
- src/components/brand: Mark, Wordmark, Logo (theme-aware vector logo)
- src/components/ui: Button, ButtonLink, ThemeToggle
- src/components/shell: SiteHeader, SiteFooter
- src/components/wall: WallCard, StepMarker, SpeakButton, PlantScene, SubStrandIcon
- src/lib/cn.ts
- tests/curriculum.test.ts

## Changed
- src/styles/tokens.css: renamed to --dw-* names, dark theme logo colours added (replaces the Zip 0 draft)
- docs/design-system/MASTER.md: records concept A as chosen

## Packages (verify each before installing)
next, react, react-dom, tailwindcss, @tailwindcss/postcss, typescript, eslint, eslint-config-next, @eslint/eslintrc, @types/node, @types/react, @types/react-dom. Tailwind is v4 (CSS-based config, no tailwind.config file).

## Not in this zip
Audio, taps, scoring (Zip 2 and later), database, sign-in, Lucide icons (added when a slice needs them).
