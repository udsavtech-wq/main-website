-- UDSAV Techsoft website: database + private resume storage.
-- Safe to run once on a new Supabase project (SQL Editor, or `supabase db push`).
--
-- Security model: every table has Row Level Security enabled and NO policies,
-- and public roles have no grants. Only the website's server (secret key) can
-- read or write. The browser never talks to these tables directly.

create table public.jobs (
  id              uuid primary key default gen_random_uuid(),
  title           text not null check (char_length(title) between 1 and 150),
  technology      text not null check (char_length(technology) between 1 and 200),
  experience      text not null check (char_length(experience) between 1 and 100),
  location        text not null check (char_length(location) between 1 and 150),
  employment_type text not null check (char_length(employment_type) between 1 and 80),
  description     text not null check (char_length(description) between 1 and 8000),
  published       boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create table public.enquiries (
  id               uuid primary key default gen_random_uuid(),
  full_name        text not null,
  company_name     text not null,
  business_email   text not null,
  contact_number   text not null,
  designation      text not null,
  country          text not null,
  service          text not null,
  description      text not null,
  resource_count   integer check (resource_count between 1 and 10000),
  expected_start   date,
  status           text not null default 'new' check (status in ('new', 'in_progress', 'closed')),
  created_at       timestamptz not null default now()
);

create table public.applications (
  id                    uuid primary key default gen_random_uuid(),
  job_id                uuid references public.jobs (id) on delete set null,
  job_title             text,
  full_name             text not null,
  email                 text not null,
  mobile                text not null,
  current_location      text not null,
  total_experience      text not null,
  relevant_experience   text not null,
  primary_skills        text not null,
  employment_status     text not null,
  preferred_location    text not null,
  expected_compensation text,
  notice_period         text not null,
  linkedin_url          text,
  resume_path           text not null unique,
  consented_at          timestamptz not null,
  status                text not null default 'new' check (status in ('new', 'reviewed', 'shortlisted', 'rejected')),
  created_at            timestamptz not null default now()
);

-- One-time permission to attach an uploaded file to an application.
create table public.upload_tickets (
  id         uuid primary key default gen_random_uuid(),
  path       text not null unique,
  created_at timestamptz not null default now()
);

-- Fixed-window counters used to limit repeated submissions.
create table public.rate_limits (
  key          text primary key,
  window_start timestamptz not null,
  hits         integer not null
);

create index jobs_published_idx on public.jobs (published, created_at desc);
create index enquiries_created_idx on public.enquiries (created_at desc);
create index applications_created_idx on public.applications (created_at desc);

create function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger jobs_set_updated_at before update on public.jobs
for each row execute function public.set_updated_at();

-- Returns true while the caller is within `p_max` hits per window.
create function public.check_rate_limit(p_key text, p_max integer, p_window_seconds integer)
returns boolean
language plpgsql set search_path = '' as $$
declare
  current_hits integer;
begin
  delete from public.rate_limits where window_start < now() - interval '1 day';

  insert into public.rate_limits as r (key, window_start, hits)
  values (p_key, now(), 1)
  on conflict (key) do update set
    hits = case when r.window_start < now() - make_interval(secs => p_window_seconds) then 1 else r.hits + 1 end,
    window_start = case when r.window_start < now() - make_interval(secs => p_window_seconds) then now() else r.window_start end
  returning r.hits into current_hits;

  return current_hits <= p_max;
end $$;

alter table public.jobs           enable row level security;
alter table public.enquiries      enable row level security;
alter table public.applications   enable row level security;
alter table public.upload_tickets enable row level security;
alter table public.rate_limits    enable row level security;

revoke all on public.jobs, public.enquiries, public.applications, public.upload_tickets, public.rate_limits
  from anon, authenticated;
grant all on public.jobs, public.enquiries, public.applications, public.upload_tickets, public.rate_limits
  to service_role;

revoke execute on function public.check_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.check_rate_limit(text, integer, integer) to service_role;

-- Private bucket: PDF only, 5 MB maximum.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resumes', 'resumes', false, 5242880, array['application/pdf'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
