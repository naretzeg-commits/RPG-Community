-- RPG Community · Supabase PostgreSQL Şeması & Güvenlik Kuralları (RLS)
-- Bu dosyayı Supabase Dashboard → SQL Editor içine yapıştırıp "Run" düğmesine bas.
-- Güvenlik ilkeleri:
--   1. Her kullanıcı için yalnızca 1 satır (PRIMARY KEY = user_id)
--   2. Maksimum 64 KB JSON veri sınırı (kota şişirme / spam koruması)
--   3. Zorunlu RLS: Herkes yalnızca kendi satırını okuyabilir, yazabilir, silebilir

create table if not exists public.kullanici_verisi (
  user_id uuid primary key references auth.users(id) on delete cascade,
  veri jsonb not null default '{}'::jsonb,
  guncelleme timestamptz not null default now(),
  constraint veri_boyut_siniri check (octet_length(veri::text) <= 65536),
  constraint veri_nesne_olmali check (jsonb_typeof(veri) = 'object')
);

alter table public.kullanici_verisi enable row level security;
alter table public.kullanici_verisi force row level security;

-- Mevcut politikaları temizle (tekrar çalıştırmaya karşı güvenli)
drop policy if exists "kendi_verisini_oku" on public.kullanici_verisi;
drop policy if exists "kendi_verisini_ekle" on public.kullanici_verisi;
drop policy if exists "kendi_verisini_guncelle" on public.kullanici_verisi;
drop policy if exists "kendi_verisini_sil" on public.kullanici_verisi;

-- Yalnızca oturum açan kullanıcı kendi satırına erişebilir
create policy "kendi_verisini_oku"
  on public.kullanici_verisi for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "kendi_verisini_ekle"
  on public.kullanici_verisi for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "kendi_verisini_guncelle"
  on public.kullanici_verisi for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "kendi_verisini_sil"
  on public.kullanici_verisi for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- Güncelleme zaman damgasını otomatik yenile
create or replace function public.guncelleme_zamani_yenile()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.guncelleme = now();
  return new;
end;
$$;

revoke all on function public.guncelleme_zamani_yenile() from public, anon, authenticated;

drop trigger if exists trg_kullanici_verisi_guncelleme on public.kullanici_verisi;
create trigger trg_kullanici_verisi_guncelleme
  before update on public.kullanici_verisi
  for each row execute function public.guncelleme_zamani_yenile();

-- Yetkileri en dar seviyede tut (anon rolü tabloya hiç dokunamaz)
revoke all on public.kullanici_verisi from anon, public;
grant select, insert, update, delete on public.kullanici_verisi to authenticated;
