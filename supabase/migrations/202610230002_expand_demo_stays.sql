-- Optional manual migration for the additional illustrative stays in TripGo.
-- This retains the existing bookings table, RLS policies, grants, and security-definer boundary.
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
    v_price := case p_item_id
      when 'stay-1' then 12800 when 'stay-2' then 9600 when 'stay-3' then 15400 when 'stay-4' then 11900
      when 'stay-5' then 5200 when 'stay-6' then 14200 when 'stay-7' then 1800 when 'stay-8' then 4300
      else null end;
  end if;
  if v_price is null then raise exception 'Unknown demo item'; end if;
  insert into public.bookings(user_id, reference, booking_type, item_id, total_price, currency, status, traveller_name, traveller_email)
  values (v_user_id, p_reference, p_type, p_item_id, v_price, 'INR', 'pending_demo', trim(p_name), lower(trim(p_email)));
end;
$$;
revoke all on function public.create_demo_booking(text, text, text, text, text) from public, anon;
grant execute on function public.create_demo_booking(text, text, text, text, text) to authenticated;
