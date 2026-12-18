create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  role text not null check (role in ('owner', 'editor')),
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  price numeric(12, 2),
  price_label text not null default '',
  currency text not null default '$',
  price_unit text not null default '',
  details text[] not null default '{}',
  featured boolean not null default false,
  button_label text not null default 'Réserver ce pack',
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint service_price_nonnegative check (price is null or price >= 0)
);

create table if not exists public.albums (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('portrait', 'mariage', 'evenement')),
  description text not null default '',
  date_label text not null default extract(year from now())::text,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.album_photos (
  id uuid primary key default gen_random_uuid(),
  album_id uuid not null references public.albums (id) on delete cascade,
  storage_path text not null unique,
  alt text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create or replace function public.is_content_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
      and role in ('owner', 'editor')
  );
$$;

create or replace function public.is_site_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
      and role = 'owner'
  );
$$;

revoke all on function public.is_content_admin() from public;
revoke all on function public.is_site_owner() from public;
grant execute on function public.is_content_admin() to anon, authenticated;
grant execute on function public.is_site_owner() to authenticated;

alter table public.admin_users enable row level security;
alter table public.services enable row level security;
alter table public.albums enable row level security;
alter table public.album_photos enable row level security;

drop policy if exists "Admins can view their own profile and owners can view all" on public.admin_users;
create policy "Admins can view their own profile and owners can view all"
  on public.admin_users for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_site_owner()));

drop policy if exists "Public can read active services" on public.services;
create policy "Public can read active services"
  on public.services for select to anon, authenticated
  using (active or (select public.is_content_admin()));

drop policy if exists "Admins can manage services" on public.services;
create policy "Admins can manage services"
  on public.services for all to authenticated
  using ((select public.is_content_admin()))
  with check ((select public.is_content_admin()));

drop policy if exists "Public can read published albums" on public.albums;
create policy "Public can read published albums"
  on public.albums for select to anon, authenticated
  using (published or (select public.is_content_admin()));

drop policy if exists "Admins can manage albums" on public.albums;
create policy "Admins can manage albums"
  on public.albums for all to authenticated
  using ((select public.is_content_admin()))
  with check ((select public.is_content_admin()));

drop policy if exists "Public can read photos in published albums" on public.album_photos;
create policy "Public can read photos in published albums"
  on public.album_photos for select to anon, authenticated
  using (
    exists (
      select 1 from public.albums
      where albums.id = album_photos.album_id
        and albums.published
    )
    or (select public.is_content_admin())
  );

drop policy if exists "Admins can manage album photos" on public.album_photos;
create policy "Admins can manage album photos"
  on public.album_photos for all to authenticated
  using ((select public.is_content_admin()))
  with check ((select public.is_content_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio', 'portfolio', false, 15728640, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view portfolio images" on storage.objects;
drop policy if exists "Public can view published portfolio images" on storage.objects;
create policy "Public can view published portfolio images"
  on storage.objects for select to anon, authenticated
  using (
    bucket_id = 'portfolio'
    and (
      (select public.is_content_admin())
      or exists (
        select 1
        from public.albums
        where albums.id::text = split_part(storage.objects.name, '/', 1)
          and albums.published
      )
    )
  );

drop policy if exists "Admins can upload portfolio images" on storage.objects;
create policy "Admins can upload portfolio images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio' and (select public.is_content_admin()));

drop policy if exists "Admins can update portfolio images" on storage.objects;
create policy "Admins can update portfolio images"
  on storage.objects for update to authenticated
  using (bucket_id = 'portfolio' and (select public.is_content_admin()))
  with check (bucket_id = 'portfolio' and (select public.is_content_admin()));

drop policy if exists "Admins can delete portfolio images" on storage.objects;
create policy "Admins can delete portfolio images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio' and (select public.is_content_admin()));

grant select on public.services, public.albums, public.album_photos to anon, authenticated;
grant insert, update, delete on public.services, public.albums, public.album_photos to authenticated;
grant select on public.admin_users to authenticated;

insert into public.services (
  title, description, price, price_label, currency, price_unit, details,
  featured, button_label, sort_order, active
)
select seed.title, seed.description, seed.price, seed.price_label, '$',
       seed.price_unit, seed.details, seed.featured, seed.button_label,
       seed.sort_order, true
from (values
  (
    'Séance Portrait',
    'Idéal pour réseaux sociaux, CV, anniversaire ou book personnel.',
    70::numeric, '', '/ séance',
    array['1 h 30 de prise de vue', 'Studio ou extérieur', '2 tenues au choix', '15 photos retouchées en haute définition'],
    false, 'Réserver ce pack', 1
  ),
  (
    'Événements & Grades',
    'Collation de grades, anniversaire, baptême ou événement corporate.',
    230::numeric, '', '/ demi-journée',
    array['Couverture jusqu’à 4 heures', 'Photos illimitées triées et étalonnées', '10 portraits clés retouchés en détail', 'Galerie en ligne partageable', 'Clé USB personnalisée incluse'],
    true, 'Réserver ce pack', 2
  ),
  (
    'Reportage Mariage',
    'Couverture complète des préparatifs jusqu’à la soirée.',
    null::numeric, 'Sur devis', '',
    array['Équipe de 2 photographes dédiés', 'Séance engagement offerte', 'Toutes les photos traitées en haute définition', 'Album photo prestige 30 × 30 cm'],
    false, 'Demander un devis', 3
  )
) as seed(title, description, price, price_label, price_unit, details, featured, button_label, sort_order)
where not exists (
  select 1 from public.services existing where existing.title = seed.title
);
