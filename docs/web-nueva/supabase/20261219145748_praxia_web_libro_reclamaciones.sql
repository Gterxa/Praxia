-- Aplicada el 19-dic-2026 en Supabase «praxia-generals» (ref jsqysebvhthnffmbjyzh),
-- versión 20261219145748. Se guarda aquí como registro; no se vuelve a correr.
--
-- Libro de Reclamaciones de trypraxia.tech (D.S. 011-2011-PCM).
-- Cada hoja se guarda aquí con su número correlativo por año, antes de enviar la copia por correo.
-- La web (servidor) llama a public.libro_registrar_hoja con la llave pública (anon); nadie puede leer
-- las hojas con esa llave: se revisan en el panel de Supabase o con la llave de servicio.
create schema if not exists praxia_web;
revoke all on schema praxia_web from public, anon, authenticated;

create table praxia_web.libro_contador (
  anio int primary key,
  ultimo int not null default 0
);

create table praxia_web.libro_hojas (
  id bigint generated always as identity primary key,
  anio int not null,
  correlativo int not null,
  numero text not null unique,
  creado timestamptz not null default now(),
  tipo text not null check (tipo in ('Reclamo', 'Queja')),
  datos jsonb not null,
  token uuid not null default gen_random_uuid(),
  copia_enviada timestamptz,
  estado text not null default 'pendiente' check (estado in ('pendiente', 'respondido')),
  respuesta text,
  respondido_en timestamptz,
  unique (anio, correlativo)
);
comment on table praxia_web.libro_hojas is 'Hojas del Libro de Reclamaciones virtual de trypraxia.tech. Se conservan al menos 2 años (D.S. 011-2011-PCM). Plazo de respuesta: 15 días hábiles.';

alter table praxia_web.libro_contador enable row level security;
alter table praxia_web.libro_hojas enable row level security;
revoke all on all tables in schema praxia_web from public, anon, authenticated;

-- Registra una hoja y devuelve su número. El contador se bloquea por fila: dos hojas a la vez nunca
-- reciben el mismo número.
create or replace function public.libro_registrar_hoja(p_datos jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_anio int := extract(year from (now() at time zone 'America/Lima'))::int;
  v_corr int;
  v_numero text;
  v_tipo text := p_datos->>'tipo-de-reclamacion';
  v_fila praxia_web.libro_hojas;
  k text;
begin
  if p_datos is null or jsonb_typeof(p_datos) <> 'object' or length(p_datos::text) > 20000 then
    raise exception 'hoja inválida' using errcode = '22023';
  end if;
  foreach k in array array['nombre', 'correo', 'numero-de-documento', 'domicilio', 'detalle', 'pedido'] loop
    if coalesce(btrim(p_datos->>k), '') = '' then
      raise exception 'falta %', k using errcode = '22023';
    end if;
  end loop;
  if v_tipo is null or v_tipo not in ('Reclamo', 'Queja') then
    raise exception 'tipo inválido' using errcode = '22023';
  end if;
  -- Freno contra envíos en masa con la llave pública: más de 20 hojas en 10 minutos no es normal.
  if (select count(*) from praxia_web.libro_hojas where creado > now() - interval '10 minutes') >= 20 then
    raise exception 'demasiadas hojas seguidas' using errcode = '53400';
  end if;

  insert into praxia_web.libro_contador as c (anio, ultimo) values (v_anio, 1)
  on conflict (anio) do update set ultimo = c.ultimo + 1
  returning ultimo into v_corr;
  v_numero := lpad(v_corr::text, 6, '0') || '-' || v_anio;

  insert into praxia_web.libro_hojas (anio, correlativo, numero, tipo, datos)
  values (v_anio, v_corr, v_numero, v_tipo, p_datos)
  returning * into v_fila;

  return jsonb_build_object('numero', v_fila.numero, 'creado', v_fila.creado, 'token', v_fila.token);
end;
$$;

-- Marca que la copia ya salió por correo. Solo quien registró la hoja tiene su token.
create or replace function public.libro_marcar_copia(p_numero text, p_token uuid)
returns boolean
language sql
security definer
set search_path = ''
as $$
  with u as (
    update praxia_web.libro_hojas set copia_enviada = now()
    where numero = p_numero and token = p_token and copia_enviada is null
    returning 1
  )
  select exists (select 1 from u);
$$;

revoke all on function public.libro_registrar_hoja(jsonb) from public;
revoke all on function public.libro_marcar_copia(text, uuid) from public;
grant execute on function public.libro_registrar_hoja(jsonb) to anon, service_role;
grant execute on function public.libro_marcar_copia(text, uuid) to anon, service_role;
