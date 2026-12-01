# Supabase setup (Zip 5)

Do this once for your **dev** project, test it, then repeat for **prod**. Never paste keys into chat or into Git.

1. **Create the project** in Supabase (name it `ductwise-dev`). Pick the region closest to your users.
2. **Run the migration.** SQL Editor, new query, paste all of `supabase/migrations/20261201090000_init.sql`, Run. It should finish with no error.
   - If you use the Supabase CLI instead: `supabase link` then `supabase db push`.
3. **Load the sample drills.** Run `npm run db:seed` locally to regenerate `supabase/seed.sql` if you changed a drill. Then paste `supabase/seed.sql` into the SQL Editor and Run. It is safe to run again.
4. **Check security.** Paste `supabase/tests/security_check.sql` and Run. You want the message "All DuctWise security checks passed". **If you see any error, stop and send it to me.**
5. **Check the Data API settings** (Integrations, Data API). Leave only `public` exposed. Do not add `private`.
6. **Copy the keys** (Settings, API Keys): the project URL, the **publishable** key, and create one **secret** key.
7. **Set the variables** in Vercel (Project, Settings, Environment Variables):
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: Preview and Development use the dev project, Production uses the prod project.
   - `SUPABASE_SECRET_KEY`: mark it **Sensitive**, server only, same split.
   - Put the same values in a local `.env.local` for `npm run dev`. `.env.local` is already ignored by Git.
8. **Try it.** Open `/d/plants` on your Vercel preview. Then in the SQL Editor run `update public.drill_sets set publish_status = 'unpublished' where slug = 'plants';`, reload, and you should get a not-found page. Set it back to `'published'`.
9. **Try a class link.** Class lists have no screen yet (Zip 6). To test, make a teacher in Authentication (Add user), then in the SQL Editor:
   ```sql
   insert into public.classrooms (owner_id, name, grade) select id, 'Grade 1 Blue', 1 from public.profiles limit 1 returning code;
   insert into public.learners (classroom_id, first_name) select id, n from public.classrooms, unnest(array['Amina','Zawadi']) n where name = 'Grade 1 Blue';
   ```
   Copy the `code` it returns and open `/d/plants?c=THECODE`. You should see "Who is playing?".

Without the variables set, `/d/<slug>` still works from the code library, so you can test the page before the database exists.
