-- Foundation for J7 Track time: people, projects, phases, rows, internal bookings,
-- time entries and change history. Rule IDs refer to docs/product/product-brief.md.

create extension if not exists btree_gist with schema extensions;

create table public.people (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users (id) on delete set null,
  name text not null,
  email text not null unique,
  weekly_hours numeric(5, 2) not null default 37.5 check (weekly_hours >= 0)
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  client_name text not null,
  default_repository text,
  status text not null default 'active' check (status in ('active', 'on_hold')),
  start_date date not null
);

create table public.phases (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  name text not null,
  position int not null,
  start_date date not null,
  end_date date not null,
  check (end_date >= start_date)
);
create index phases_project_idx on public.phases (project_id, start_date);

-- PPL-01: each role has one or more rows; a row has one person at a time, or no one.
create table public.project_rows (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  role text not null check (
    role in ('Project manager', 'UX lead', 'Designer', 'Tech lead', 'Developer', 'QA tester')
  ),
  person_id uuid references public.people (id) on delete set null,
  position int not null default 0
);
create index project_rows_project_idx on public.project_rows (project_id);
create index project_rows_person_idx on public.project_rows (person_id);

create table public.internal_bookings (
  id uuid primary key default gen_random_uuid(),
  person_id uuid not null references public.people (id) on delete cascade,
  name text not null
);

create table public.time_entries (
  id uuid primary key default gen_random_uuid(),
  person_id uuid not null references public.people (id),
  -- TIM-01: against a project row or an internal booking, never both.
  row_id uuid references public.project_rows (id),
  internal_booking_id uuid references public.internal_bookings (id),
  entry_date date not null,
  start_minutes int not null check (start_minutes >= 0 and start_minutes < 1440),
  -- TIM-03: steps of 15 minutes, from 15 minutes to 16 hours.
  length_minutes int not null check (
    length_minutes between 15 and 960 and length_minutes % 15 = 0
  ),
  category text not null check (category <> ''),
  description text,
  github_repository text,
  github_issue_number int check (github_issue_number > 0),
  -- TIM-09: saved with the entry; does not follow later plan changes.
  phase_id uuid references public.phases (id) on delete set null,
  -- TIM-14
  source text not null default 'my_work' check (source in ('my_work', 'extension')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint time_entries_one_target check (num_nonnulls(row_id, internal_booking_id) = 1),
  -- TIM-04: cannot run past midnight (ending exactly at midnight is allowed).
  constraint time_entries_within_day check (start_minutes + length_minutes <= 1440),
  -- TIM-02: a description or a GitHub issue.
  constraint time_entries_described check (
    nullif(btrim(description), '') is not null
    or (github_repository is not null and github_issue_number is not null)
  ),
  constraint time_entries_issue_complete check (
    (github_repository is null) = (github_issue_number is null)
  ),
  -- TIM-05: one person's entries cannot overlap. Half-open ranges, so 10:30 can follow 10:30.
  constraint time_entries_no_overlap exclude using gist (
    person_id with =,
    entry_date with =,
    int4range(start_minutes, start_minutes + length_minutes) with &&
  )
);
create index time_entries_row_idx on public.time_entries (row_id, entry_date);

-- HIS-01, TIM-11: every change is kept.
create table public.change_history (
  id bigint generated always as identity primary key,
  project_id uuid references public.projects (id) on delete cascade,
  person_id uuid references public.people (id),
  action text not null check (action in ('insert', 'update', 'delete')),
  entity text not null,
  entity_id uuid not null,
  before jsonb,
  after jsonb,
  changed_at timestamptz not null default now()
);
create index change_history_project_idx on public.change_history (project_id, changed_at);

create function public.touch_updated_at() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger time_entries_touch
before update on public.time_entries
for each row execute function public.touch_updated_at();

create function public.record_time_entry_change() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_row_id uuid;
  v_person uuid;
  v_id uuid;
  v_before jsonb;
  v_after jsonb;
  v_project uuid;
begin
  if tg_op = 'INSERT' then
    v_row_id := new.row_id; v_person := new.person_id; v_id := new.id;
    v_after := to_jsonb(new);
  elsif tg_op = 'UPDATE' then
    v_row_id := new.row_id; v_person := new.person_id; v_id := new.id;
    v_before := to_jsonb(old); v_after := to_jsonb(new);
  else
    v_row_id := old.row_id; v_person := old.person_id; v_id := old.id;
    v_before := to_jsonb(old);
  end if;

  select r.project_id into v_project from public.project_rows r where r.id = v_row_id;

  insert into public.change_history (project_id, person_id, action, entity, entity_id, before, after)
  values (v_project, v_person, lower(tg_op), 'time_entry', v_id, v_before, v_after);
  return null;
end;
$$;

create trigger time_entries_history
after insert or update or delete on public.time_entries
for each row execute function public.record_time_entry_change();

-- TIM-10: tracked hours for a row in a week (week named by its Monday).
create view public.tracked_hours_by_week
with (security_invoker = true) as
select
  row_id,
  date_trunc('week', entry_date)::date as week_commencing,
  sum(length_minutes) / 60.0 as hours
from public.time_entries
where row_id is not null
group by row_id, date_trunc('week', entry_date);

-- Access. Everyone who signs in is a Yalla person and can see everything internal
-- (product brief, "Who uses it"). Client contacts never sign in here. Nothing is open to anon.
alter table public.people enable row level security;
alter table public.projects enable row level security;
alter table public.phases enable row level security;
alter table public.project_rows enable row level security;
alter table public.internal_bookings enable row level security;
alter table public.time_entries enable row level security;
alter table public.change_history enable row level security;

create function public.current_person_id() returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select id from public.people where auth_user_id = (select auth.uid());
$$;

create policy "team reads people" on public.people for select to authenticated using (true);
create policy "team reads projects" on public.projects for select to authenticated using (true);
create policy "team reads phases" on public.phases for select to authenticated using (true);
create policy "team reads rows" on public.project_rows for select to authenticated using (true);
create policy "team reads internal bookings" on public.internal_bookings
  for select to authenticated using (true);
create policy "team reads time entries" on public.time_entries
  for select to authenticated using (true);
create policy "team reads change history" on public.change_history
  for select to authenticated using (true);

-- TIM-11: people add, change and delete their own entries.
create policy "own entries insert" on public.time_entries
  for insert to authenticated with check (person_id = (select public.current_person_id()));
create policy "own entries update" on public.time_entries
  for update to authenticated
  using (person_id = (select public.current_person_id()))
  with check (person_id = (select public.current_person_id()));
create policy "own entries delete" on public.time_entries
  for delete to authenticated using (person_id = (select public.current_person_id()));
