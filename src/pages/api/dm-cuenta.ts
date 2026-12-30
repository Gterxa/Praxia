/**
 * POST /api/dm-cuenta: lo llama el workflow de GHL «IG - DM entrante praxia al
 * funnel» cuando alguien escribe PRAXIA por DM. Averigua a qué cuenta de
 * Instagram le escribió y etiqueta el contacto (ver etiquetarCuentaDelDm).
 *
 * Es público, así que no devuelve ningún dato y solo actúa si ese contacto
 * mandó un DM en los últimos 15 minutos. En local no toca GHL.
 */
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { etiquetarCuentaDelDm } from '../../lib/ghl';

export const prerender = false;

const ID = /^[A-Za-z0-9]{15,30}$/;

// Freno por instancia: 5 llamadas por contacto cada 10 minutos.
const VENTANA = 10 * 60_000;
const vistos = new Map<string, number[]>();
const pasaLimite = (clave: string) => {
  const ahora = Date.now();
  const marcas = (vistos.get(clave) ?? []).filter((t) => ahora - t < VENTANA);
  if (marcas.length >= 5) return false;
  if (vistos.size > 5000) vistos.clear();
  vistos.set(clave, [...marcas, ahora]);
  return true;
};

export const POST: APIRoute = async ({ request }) => {
  const crudo = await request.text();
  // GHL manda la ficha entera del contacto además de los datos propios.
  if (crudo.length > 100_000) return new Response(null, { status: 413 });
  let b: { contact_id?: unknown; customData?: { contactId?: unknown } } | null;
  try {
    b = JSON.parse(crudo);
  } catch {
    return new Response(null, { status: 400 });
  }
  const id = b?.customData?.contactId ?? (b as { contactId?: unknown } | null)?.contactId ?? b?.contact_id;
  if (typeof id !== 'string' || !ID.test(id)) return new Response(null, { status: 400 });
  if (!pasaLimite(id)) return new Response(null, { status: 429 });

  if (import.meta.env.DEV) return new Response(null, { status: 204 });
  const token = getSecret('GHL_TOKEN');
  if (!token) return new Response(null, { status: 503 });
  try {
    console.info('[api/dm-cuenta]', await etiquetarCuentaDelDm(token, id));
    return new Response(null, { status: 204 });
  } catch (e) {
    console.error('[api/dm-cuenta]', e instanceof Error ? e.message : 'error');
    return new Response(null, { status: 502 });
  }
};
