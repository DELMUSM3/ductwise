# DuctWise

Guided practice for Kenyan CBC learners, starting with Grade 1 Environmental Activities. See BRIEF.md and RULES.md.

## Run it
Needs Node 24 (Node 22.18 or newer also works locally).

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # typecheck, lint, tests
npm run build
```

After the first `npm install`, commit `package-lock.json`.

## Deploy
1. Push to GitHub (github.com/DELMUSM3/ductwise).
2. In Vercel: Add New Project, import the repo. Framework is detected as Next.js. No environment variables are needed for this zip.
3. Open the Preview URL on your phone and check the home page and /samples/plants in light and dark.

## Structure
- `src/app` routes and layout
- `src/components` brand, ui, shell, wall (the classroom-wall pieces)
- `src/domain` pure logic and curriculum data, no React, no network
- `src/styles/tokens.css` design tokens (source of truth for colours, sizes, motion)
- `docs/` PRD material, design-system/MASTER.md, the three concepts
- `tests/` run with Node's built-in test runner
