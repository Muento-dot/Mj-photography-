do $$
declare
  owner_user_id uuid;
begin
  select id
  into owner_user_id
  from auth.users
  where lower(email) = lower('glorymuento100@gmail.com');

  if owner_user_id is null then
    raise exception 'Create and confirm glorymuento100@gmail.com in Supabase Auth before running this script.';
  end if;

  insert into public.admin_users (user_id, email, role)
  select id, lower(email), 'owner'
  from auth.users
  where id = owner_user_id
  on conflict (user_id) do update
  set email = excluded.email, role = 'owner';
end;
$$;
