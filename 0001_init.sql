-- Student Opportunity Hub: initial schema with Row Level Security.

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create table public.opportunities (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('scholarship','internship','job','course','competition')),
  title text not null,
  organization text not null,
  description text not null,
  eligibility text,
  deadline date,                       -- null = rolling
  source_url text check (source_url is null or source_url ~* '^https?://'),
  apply_url text check (apply_url is null or apply_url ~* '^https?://'),
  verified_on date,
  status text not null default 'active' check (status in ('active','flagged')),
  is_published boolean not null default false,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- A listing cannot be called verified without an official source.
  constraint verified_needs_source check (verified_on is null or source_url is not null)
);
create index opportunities_deadline_idx on public.opportunities (deadline);
create index opportunities_type_idx on public.opportunities (type);

create table public.saved_opportunities (
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  opportunity_id uuid not null references public.opportunities on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, opportunity_id)
);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  opportunity_id uuid references public.opportunities on delete set null,
  status text not null default 'planned'
    check (status in ('planned','in_progress','submitted','interview','offer','rejected','withdrawn')),
  notes text,
  applied_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.opportunities enable row level security;
alter table public.saved_opportunities enable row level security;
alter table public.applications enable row level security;

-- Users may edit their name only; role changes happen via the dashboard or service role.
revoke update on public.profiles from authenticated;
grant update (full_name) on public.profiles to authenticated;

create policy "profiles: read own or admin" on public.profiles for select
  using (id = auth.uid() or public.is_admin());
create policy "profiles: update own" on public.profiles for update
  using (id = auth.uid()) with check (id = auth.uid());

create policy "opportunities: read published" on public.opportunities for select
  using (is_published or public.is_admin());
create policy "opportunities: admin insert" on public.opportunities for insert
  with check (public.is_admin());
create policy "opportunities: admin update" on public.opportunities for update
  using (public.is_admin()) with check (public.is_admin());
create policy "opportunities: admin delete" on public.opportunities for delete
  using (public.is_admin());

create policy "saved: owner all" on public.saved_opportunities for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "applications: owner all" on public.applications for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
