-- ============================================================
-- Gestor de Gastos Personales — Esquema de base de datos
-- Ejecutar en: Supabase Dashboard > SQL Editor > New query
-- ============================================================

-- Extensión necesaria para generar UUIDs
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- Tabla: expenses (gastos)
-- ------------------------------------------------------------
create table if not exists public.expenses (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  description   text not null,
  amount        numeric(12, 2) not null check (amount > 0),
  category      text not null default 'Otros',
  expense_date  date not null default current_date,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- Índice para acelerar las consultas por usuario y fecha
create index if not exists expenses_user_id_date_idx
  on public.expenses (user_id, expense_date desc);

-- ------------------------------------------------------------
-- Trigger: actualizar updated_at automáticamente
-- ------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists expenses_set_updated_at on public.expenses;
create trigger expenses_set_updated_at
  before update on public.expenses
  for each row
  execute function public.set_updated_at();

-- ------------------------------------------------------------
-- Row Level Security (RLS)
-- Cada usuario solo puede ver y modificar SUS propios gastos
-- ------------------------------------------------------------
alter table public.expenses enable row level security;

drop policy if exists "Los usuarios pueden ver sus propios gastos" on public.expenses;
create policy "Los usuarios pueden ver sus propios gastos"
  on public.expenses for select
  using (auth.uid() = user_id);

drop policy if exists "Los usuarios pueden crear sus propios gastos" on public.expenses;
create policy "Los usuarios pueden crear sus propios gastos"
  on public.expenses for insert
  with check (auth.uid() = user_id);

drop policy if exists "Los usuarios pueden actualizar sus propios gastos" on public.expenses;
create policy "Los usuarios pueden actualizar sus propios gastos"
  on public.expenses for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Los usuarios pueden borrar sus propios gastos" on public.expenses;
create policy "Los usuarios pueden borrar sus propios gastos"
  on public.expenses for delete
  using (auth.uid() = user_id);

-- ------------------------------------------------------------
-- Listo. Categorías sugeridas (se usan como texto libre, no
-- requieren tabla aparte): Comida, Transporte, Vivienda,
-- Entretenimiento, Salud, Educación, Otros
-- ------------------------------------------------------------
