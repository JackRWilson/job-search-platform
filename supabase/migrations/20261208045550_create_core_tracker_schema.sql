-- ============================================================
-- Shared helper: keep updated_at current on every UPDATE
-- ============================================================
create function public.set_updated_at_timestamp()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================
-- profiles: one row per auth user (auth.users is managed by Supabase)
-- ============================================================
create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger set_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at_timestamp();

-- Create a profile automatically whenever someone signs up
create function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (user_id, email, name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'name');
  return new;
end;
$$;

create trigger create_profile_after_user_signup
after insert on auth.users
for each row execute function public.create_profile_for_new_user();

-- Backfill: users who signed up before this migration existed
insert into public.profiles (user_id, email, name)
select id, email, raw_user_meta_data ->> 'name'
from auth.users
on conflict (user_id) do nothing;

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
on public.profiles for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can update their own profile"
on public.profiles for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

-- ============================================================
-- application_statuses: lookup table (configurable, not an enum)
-- ============================================================
create table public.application_statuses (
  status_key text primary key,
  label text not null,
  sort_order smallint not null unique,
  is_active boolean not null default true
);

insert into public.application_statuses (status_key, label, sort_order) values
  ('interested',           'Interested',           1),
  ('bookmarked',           'Bookmarked',           2),
  ('preparing_application','Preparing Application',3),
  ('ready_to_apply',       'Ready to Apply',       4),
  ('applied',              'Applied',              5),
  ('under_review',         'Under Review',         6),
  ('recruiter_contacted',  'Recruiter Contacted',  7),
  ('interview_scheduled',  'Interview Scheduled',  8),
  ('interviewing',         'Interviewing',         9),
  ('assessment',           'Assessment',           10),
  ('offer_received',       'Offer Received',       11),
  ('accepted',             'Accepted',             12),
  ('rejected',             'Rejected',             13),
  ('withdrawn',            'Withdrawn',            14),
  ('no_response_archived', 'No Response / Archived', 15);

alter table public.application_statuses enable row level security;

create policy "Authenticated users can read statuses"
on public.application_statuses for select to authenticated
using (true);

-- ============================================================
-- applications
-- job_id / resume_id / cover_letter_id are plain uuids for now;
-- foreign keys get added in the migrations that create those tables.
-- ============================================================
create table public.applications (
  application_id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  job_id uuid,
  resume_id uuid,
  cover_letter_id uuid,

  job_title text not null,
  company_name text not null,
  location text,
  employment_type text
    check (employment_type in ('full_time','part_time','contract','internship','temporary','other')),
  work_arrangement text
    check (work_arrangement in ('remote','hybrid','on_site')),
  salary_min numeric(12, 2),
  salary_max numeric(12, 2),
  salary_frequency text
    check (salary_frequency in ('hourly','daily','weekly','monthly','yearly')),
  job_description text,
  job_url text,
  job_source text,

  status_key text not null default 'interested'
    references public.application_statuses (status_key),
  application_date date,
  notes text,

  contact_name text,
  contact_email text,
  last_contact_date date,
  next_follow_up_date date,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint applications_salary_range_valid
    check (salary_min is null or salary_max is null or salary_min <= salary_max)
);

create index applications_user_status_idx
  on public.applications (user_id, status_key);
create index applications_user_application_date_idx
  on public.applications (user_id, application_date desc);
create index applications_user_follow_up_idx
  on public.applications (user_id, next_follow_up_date)
  where next_follow_up_date is not null;

-- Prevent saving the same posting URL twice for one user
create unique index applications_user_job_url_unique
  on public.applications (user_id, job_url)
  where job_url is not null;

create trigger set_applications_updated_at
before update on public.applications
for each row execute function public.set_updated_at_timestamp();

alter table public.applications enable row level security;

create policy "Users can view their own applications"
on public.applications for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create their own applications"
on public.applications for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own applications"
on public.applications for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their own applications"
on public.applications for delete to authenticated
using ((select auth.uid()) = user_id);

-- ============================================================
-- application_status_history: written only by a trigger
-- ============================================================
create table public.application_status_history (
  history_id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications (application_id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  previous_status_key text references public.application_statuses (status_key),
  new_status_key text not null references public.application_statuses (status_key),
  changed_at timestamptz not null default now()
);

create index application_status_history_application_idx
  on public.application_status_history (application_id, changed_at);

create function public.log_application_status_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    insert into public.application_status_history
      (application_id, user_id, previous_status_key, new_status_key)
    values
      (new.application_id, new.user_id, null, new.status_key);
  elsif new.status_key is distinct from old.status_key then
    insert into public.application_status_history
      (application_id, user_id, previous_status_key, new_status_key)
    values
      (new.application_id, new.user_id, old.status_key, new.status_key);
  end if;
  return new;
end;
$$;

create trigger log_status_change_after_insert_or_update
after insert or update of status_key on public.applications
for each row execute function public.log_application_status_change();

alter table public.application_status_history enable row level security;

-- Read-only for users: no insert/update/delete policies exist, so only the
-- trigger (security definer) can write history.
create policy "Users can view their own status history"
on public.application_status_history for select to authenticated
using ((select auth.uid()) = user_id);