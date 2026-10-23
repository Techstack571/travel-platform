-- Required only for authenticated demo booking records. Run manually in Supabase SQL Editor.
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  reference text not null unique,
  booking_type text not null check (booking_type in ('flight', 'hotel')),
  item_id text not null,
  total_price integer not null check (total_price > 0),
  currency text not null default 'INR',
  status text not null default 'pending_demo' check (status = 'pending_demo'),
  traveller_name text not null check (char_length(traveller_name) between 2 and 100),
  traveller_email text not null check (char_length(traveller_email) <= 254),
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;
create index if not exists bookings_user_created_at_idx on public.bookings (user_id, created_at desc);
drop policy if exists "Users can read their own demo bookings" on public.bookings;
create policy "Users can read their own demo bookings" on public.bookings
  for select to authenticated using ((select auth.uid()) = user_id);
revoke all on public.bookings from anon;
revoke insert, update, delete on public.bookings from authenticated;
grant select on public.bookings to authenticated;

-- Prices and item IDs are checked inside PostgreSQL; callers cannot submit a total.
create or replace function public.create_demo_booking(
  p_type text, p_item_id text, p_name text, p_email text, p_reference text
) returns void
language plpgsql security definer set search_path = public, auth
as $$
declare
  v_price integer;
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then raise exception 'Authentication required'; end if;
  if char_length(trim(p_name)) not between 2 and 100 or char_length(trim(p_email)) not between 3 and 254 then raise exception 'Invalid guest details'; end if;
  if p_type = 'flight' then
    v_price := case p_item_id when 'TG101' then 18400 when 'TG202' then 22100 when 'TG303' then 29750 when 'TG404' then 42800 else null end;
  elsif p_type = 'hotel' then
    v_price := case p_item_id when 'stay-1' then 12800 when 'stay-2' then 9600 when 'stay-3' then 15400 when 'stay-4' then 11900 else null end;
  end if;
  if v_price is null then raise exception 'Unknown demo item'; end if;
  insert into public.bookings(user_id, reference, booking_type, item_id, total_price, currency, status, traveller_name, traveller_email)
  values (v_user_id, p_reference, p_type, p_item_id, v_price, 'INR', 'pending_demo', trim(p_name), lower(trim(p_email)));
end;
$$;
revoke all on function public.create_demo_booking(text, text, text, text, text) from public, anon;
grant execute on function public.create_demo_booking(text, text, text, text, text) to authenticated;
