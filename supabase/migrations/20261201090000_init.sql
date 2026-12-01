-- DuctWise Zip 5: tables, row level security and the public drill view.
-- Rules: every table has RLS on; anon has no table access; answer keys live in the private schema, which is never exposed.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- ---------- Teachers ----------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '' check (length(display_name) <= 80),
  role text not null default 'teacher' check (role in ('teacher', 'admin')),
  created_at timestamptz not null default now()
);

-- A new sign-up gets a teacher profile. The role is stored here, never read from user metadata.
create function private.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id) on conflict do nothing;
  return new;
end $$;
revoke all on function private.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function private.handle_new_user();

-- ---------- Classes and learners (children's first names: handle with care) ----------
create table public.classrooms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  name text not null check (length(name) between 1 and 60),
  grade smallint check (grade between 1 and 12),
  -- 10 hex characters from a secure random source (40 bits). Not a secret, but hard to guess.
  code text not null unique default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)) check (code ~ '^[0-9A-F]{10}$'),
  created_at timestamptz not null default now()
);
create index classrooms_owner_id_idx on public.classrooms (owner_id);

create table public.learners (
  id uuid primary key default gen_random_uuid(),
  classroom_id uuid not null references public.classrooms (id) on delete cascade,
  first_name text not null check (length(first_name) between 1 and 40),
  created_at timestamptz not null default now(),
  unique (classroom_id, first_name)
);
create index learners_classroom_id_idx on public.learners (classroom_id);

-- ---------- Curriculum ----------
create table public.curriculum_nodes (
  code text primary key check (code ~ '^\d\.\d{1,2}$'),
  grade smallint not null check (grade between 1 and 12),
  learning_area text not null,
  strand text not null,
  name text not null,
  lessons smallint not null check (lessons > 0),
  -- Our own short summaries, not KICD wording.
  outcome_summaries text[] not null default '{}',
  kicd_pdf_pages int[] not null default '{}'
);

-- ---------- Drills ----------
create table public.drill_sets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles (id) on delete cascade, -- null = platform sample
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{0,39}$'),
  title text not null check (length(title) between 1 and 40),
  sub_strand_code text not null references public.curriculum_nodes (code),
  source text not null default 'manual' check (source in ('platform', 'manual', 'ai')),
  review_status text not null default 'draft' check (review_status in ('draft', 'reviewed')),
  publish_status text not null default 'unpublished' check (publish_status in ('unpublished', 'published')),
  schema_version smallint not null default 1,
  public_payload jsonb not null, -- the drill as a child may see it: no answers, no praise lines
  created_at timestamptz not null default now(),
  published_at timestamptz
);
create index drill_sets_owner_id_idx on public.drill_sets (owner_id);
create index drill_sets_sub_strand_idx on public.drill_sets (sub_strand_code);
create index drill_sets_published_idx on public.drill_sets (slug) where publish_status = 'published';

-- The answer key. Not reachable through the Data API.
create table private.drill_answer_keys (
  drill_set_id uuid primary key references public.drill_sets (id) on delete cascade,
  answers jsonb not null,
  updated_at timestamptz not null default now()
);

-- ---------- Row level security ----------
alter table public.profiles enable row level security;
alter table public.classrooms enable row level security;
alter table public.learners enable row level security;
alter table public.curriculum_nodes enable row level security;
alter table public.drill_sets enable row level security;
alter table private.drill_answer_keys enable row level security;

-- Start from nothing, then grant only what each role needs.
revoke all on public.profiles, public.classrooms, public.learners, public.curriculum_nodes, public.drill_sets from public, anon, authenticated;
revoke all on private.drill_answer_keys from public, anon, authenticated;

-- profiles: a teacher reads their own row and may change only the display name (never the role).
grant select on public.profiles to authenticated;
grant update (display_name) on public.profiles to authenticated;
create policy profiles_select_own on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy profiles_update_own on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- classrooms: the owner only.
grant select, insert, update, delete on public.classrooms to authenticated;
create policy classrooms_select_own on public.classrooms for select to authenticated using (owner_id = (select auth.uid()));
create policy classrooms_insert_own on public.classrooms for insert to authenticated with check (owner_id = (select auth.uid()));
create policy classrooms_update_own on public.classrooms for update to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy classrooms_delete_own on public.classrooms for delete to authenticated using (owner_id = (select auth.uid()));

-- learners: only through a classroom the teacher owns.
grant select, insert, update, delete on public.learners to authenticated;
create policy learners_select_own on public.learners for select to authenticated
  using (exists (select 1 from public.classrooms c where c.id = classroom_id and c.owner_id = (select auth.uid())));
create policy learners_insert_own on public.learners for insert to authenticated
  with check (exists (select 1 from public.classrooms c where c.id = classroom_id and c.owner_id = (select auth.uid())));
create policy learners_update_own on public.learners for update to authenticated
  using (exists (select 1 from public.classrooms c where c.id = classroom_id and c.owner_id = (select auth.uid())))
  with check (exists (select 1 from public.classrooms c where c.id = classroom_id and c.owner_id = (select auth.uid())));
create policy learners_delete_own on public.learners for delete to authenticated
  using (exists (select 1 from public.classrooms c where c.id = classroom_id and c.owner_id = (select auth.uid())));

-- curriculum: signed-in teachers may read it. Only the server (secret key) writes it.
grant select on public.curriculum_nodes to authenticated;
create policy curriculum_read on public.curriculum_nodes for select to authenticated using (true);

-- drills: a teacher reads platform samples and their own, and changes only their own.
-- (Publishing and answer keys are written by the server with the secret key in a later zip.)
grant select, insert, update, delete on public.drill_sets to authenticated;
create policy drills_select on public.drill_sets for select to authenticated
  using (owner_id is null or owner_id = (select auth.uid()));
create policy drills_insert_own on public.drill_sets for insert to authenticated with check (owner_id = (select auth.uid()));
create policy drills_update_own on public.drill_sets for update to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy drills_delete_own on public.drill_sets for delete to authenticated using (owner_id = (select auth.uid()));

-- ---------- The one public door: published drills, public columns only ----------
-- A view runs with its owner's rights, so it can read drill_sets for anon. That is intended here:
-- it exposes published rows and the answer-free payload only. It never touches the private schema.
create view public.published_drills with (security_invoker = false) as
  select slug, title, sub_strand_code, review_status, public_payload
  from public.drill_sets
  where publish_status = 'published';
revoke all on public.published_drills from public, anon, authenticated;
grant select on public.published_drills to anon, authenticated;
