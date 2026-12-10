create table if not exists public.wr_accounts (
 username text primary key, salt text not null, password text not null,
 recovery text not null, session text unique, data jsonb, revision integer not null default 0
);
alter table public.wr_accounts enable row level security;
revoke all on public.wr_accounts from anon, authenticated;
