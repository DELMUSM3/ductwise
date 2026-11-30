# Rules for the AI coding tool

Read BRIEF.md and docs/design-system/MASTER.md first. Follow them.

## Stack
Next.js App Router, TypeScript strict, Tailwind, Node runtime on Vercel (vercel.ts, no vercel.json), Supabase Postgres and Auth, Prisma for typed queries, Zod for every boundary, AI SDK through Vercel AI Gateway. Fonts through next/font. Icons: Lucide, no emoji.

## Always
- Small slices. One slice per request. Say what you changed and how to undo it.
- `src/domain` imports nothing from React, Next or the database.
- Components never import server code. Only server code sees answer keys.
- Every table in `public` has RLS on. The answer key table is in a private schema.
- Browser code uses the publishable Supabase key only. Never prefix a secret NEXT_PUBLIC.
- Validate with Zod at every API route. Rate limit attempt routes.
- Never invent a package. If you need a new one, name it and ask.
- Never paste or log secrets, learner names or result codes.
- Motion: transform and opacity only, tokens for duration and easing, honour prefers-reduced-motion.
- Learner screens: 24 px minimum text, 56 px minimum targets, audio on every prompt.

## Never
- Scoring in the browser. Answer keys in any client bundle or public table.
- Free-text input for learners.
- Copying KICD wording, textbook questions or publisher content.
- Gradients across hues, glows, gradient text, uppercase tracked labels.
- Claims that DuctWise predicts exam results or measures practical skills.

## Done means
Typecheck, lint and tests pass, the page works at 375, 768 and 1440 px in light and dark, tap targets measured, and CHANGES.md lists every file touched.
