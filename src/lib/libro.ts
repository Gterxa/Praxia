/**
 * Libro de Reclamaciones: guarda cada hoja en Supabase «praxia-generals»
 * (schema praxia_web, migraciones en docs/web-nueva/supabase/) y recibe su número
 * correlativo por año. La numeración la hace la base, con bloqueo por fila: dos
 * hojas a la vez nunca salen con el mismo número.
 *
 * Solo el servidor de la web puede registrar hojas: usa la llave de servicio del
 * proyecto (variable secreta SUPABASE_SERVICE_ROLE_KEY en Vercel, la misma que tiene
 * praxia-interno). La llave pública no tiene permiso sobre estas funciones.
 * Las hojas se revisan en el panel de Supabase (tabla praxia_web.libro_hojas).
 */
import { getSecret } from 'astro:env/server';

const URL_PRAXIA = 'https://jsqysebvhthnffmbjyzh.supabase.co';

const base = () => getSecret('LIBRO_SUPABASE_URL') || URL_PRAXIA;
const llave = () => getSecret('SUPABASE_SERVICE_ROLE_KEY') ?? '';

/** Sin la llave de servicio el Libro no puede guardar hojas: la página le pide a la persona que escriba al correo. */
export const libroConfigurado = () => Boolean(llave());

async function rpc(nombre: string, cuerpo: unknown): Promise<Response> {
  const k = llave();
  if (!k) throw new Error('falta SUPABASE_SERVICE_ROLE_KEY');
  return fetch(`${base()}/rest/v1/rpc/${nombre}`, {
    method: 'POST',
    headers: { apikey: k, Authorization: `Bearer ${k}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cuerpo),
    signal: AbortSignal.timeout(8000),
  });
}

export interface HojaRegistrada {
  numero: string;
  creado: Date;
  token: string;
}

/** Devuelve la hoja numerada, o null si la base no la aceptó (el motivo queda en el log, sin datos personales). */
export async function registrarHoja(datos: Record<string, string>): Promise<HojaRegistrada | null> {
  try {
    const r = await rpc('libro_registrar_hoja', { p_datos: datos });
    if (!r.ok) {
      const e = await r.json().catch(() => ({}));
      console.error('[libro] registrar', r.status, typeof e?.message === 'string' ? e.message.slice(0, 80) : '');
      return null;
    }
    const j = await r.json();
    if (typeof j?.numero !== 'string' || typeof j?.token !== 'string') return null;
    return { numero: j.numero.slice(0, 20), creado: new Date(j.creado ?? Date.now()), token: j.token };
  } catch (e) {
    console.error('[libro] registrar', e instanceof Error ? e.name : 'error');
    return null;
  }
}

/** Deja constancia en la base de que la copia salió por correo. */
export async function marcarCopiaEnviada(h: HojaRegistrada): Promise<void> {
  try {
    await rpc('libro_marcar_copia', { p_numero: h.numero, p_token: h.token });
  } catch {
    console.error('[libro] no se pudo marcar la copia', h.numero);
  }
}
