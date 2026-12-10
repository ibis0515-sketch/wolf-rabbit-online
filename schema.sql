create table if not exists public.wr_rooms (code text primary key, payload jsonb not null, version bigint not null default 0);
alter table public.wr_rooms enable row level security;
revoke all on public.wr_rooms from anon, authenticated;
grant select, insert, update on public.wr_rooms to service_role;
