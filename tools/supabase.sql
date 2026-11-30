-- Leonida Guide : base de données pour les comptes et la synchronisation de l'avancement.
-- À coller une fois dans Supabase : SQL Editor > New query > Run.

-- Une ligne par compte : la liste des cases cochées.
create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  checks     jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  constraint progress_checks_is_small_array check (jsonb_typeof(checks) = 'array' and jsonb_array_length(checks) <= 5000)
);

-- Sécurité : chacun ne peut lire et modifier que sa propre ligne.
alter table public.progress enable row level security;

drop policy if exists "progress_select_own" on public.progress;
drop policy if exists "progress_insert_own" on public.progress;
drop policy if exists "progress_update_own" on public.progress;
drop policy if exists "progress_delete_own" on public.progress;
create policy "progress_select_own" on public.progress for select to authenticated using (auth.uid() = user_id);
create policy "progress_insert_own" on public.progress for insert to authenticated with check (auth.uid() = user_id);
create policy "progress_update_own" on public.progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "progress_delete_own" on public.progress for delete to authenticated using (auth.uid() = user_id);

revoke all on public.progress from anon;
grant select, insert, update, delete on public.progress to authenticated;

-- Bouton « Supprimer mon compte » : supprime le compte de la personne connectée (et sa ligne, par cascade).
create or replace function public.delete_my_account()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = auth.uid();
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
