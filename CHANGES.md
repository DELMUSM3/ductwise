# Zip 5: database, sharing links and class lists

Adds files and overwrites the ones listed. No new packages. Needs a Supabase project (see `docs/supabase-setup.md`).

## What changed from the plan
The plan said Prisma. I could not test Prisma here (no internet), and the Supabase security rules favour plain SQL migrations with row level security, so Zip 5 uses SQL migrations and plain `fetch` to the Supabase REST API. That adds no packages. We can add a query library later if we need one.

## New
- `supabase/migrations/20261201090000_init.sql`: teachers, classes, learners, curriculum, drills, the private answer-key table, row level security on every table, and one public view of published drills (no answers).
- `supabase/seed.sql` (generated): the 11 Grade 1 sub-strands and the four sample drills, with the answer key kept apart in the private schema.
- `supabase/tests/security_check.sql`: run it in the SQL Editor. It stops with an error if anything is unsafe.
- `src/app/d/[slug]/page.tsx`: the shared link, `/d/plants`, `/d/plants?c=CLASSCODE`. Unlisted, kept out of search engines.
- `src/components/play/DrillEntry.tsx`: "Who is playing?" name picker, then the drill.
- `src/server/`: `env.ts`, `published-drill.ts`, `roster.ts` (server-side reads; keys go on the `apikey` header only).
- `src/domain/drill/answer-key.ts`, `scripts/build-seed.ts`, `tests/db.test.ts` (15 new tests, 62 in total).
- `docs/supabase-setup.md`.

## Changed
- `package.json`: adds the `db:seed` script. `.env.example`: adds the Supabase variables.

## How privacy works here
- `anon` has no access to any table. The only public door is the `published_drills` view: published rows, public columns, no answers.
- Children's first names are read only on the server with the secret key, by class code. They never go through the public view. A class code is 10 hex characters (40 bits) from a secure random source.
- The browser stores only the learner's id for the session, never the name.

## Known limits
- **Answers are still in the browser** while you play (the page uses the code library after the database confirms the drill is published). Zip 7 moves checking to the server and plays the public drill.
- **No teacher screens yet.** Sign-in, class lists and publishing are Zip 6. Until then you create test classes in the SQL Editor (step 9 of the setup guide).
- **Not rate limited yet:** the class lookup needs a rate limit (Zip 7).
- **The sandbox here has no Postgres,** so I could not run the SQL. I checked it statically (15 tests) and wrote `security_check.sql` for you to run. Please run it and tell me the result.
- **Child data:** class lists hold children's names. The lawyer check under Kenya's Data Protection Act must happen before any pilot.

## Your steps
1. Unzip at the repo root and overwrite. Run `npm run check`.
2. Follow `docs/supabase-setup.md` for your dev project.
3. Commit and push. Open `/d/plants` on the preview.
