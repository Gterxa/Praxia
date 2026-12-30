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
import { ErrorGhl, etiquetarCuentaDelDm } from '../../lib/ghl';

export const prerender = false;

const ID = /^[A-Za-z0-9]{15,30}$/;

// Freno por instancia cada 10 minutos. El general va primero: sin él, ids
// inventados gastarían la cuota de la API de GHL.
const VENTANA = 10 * 60_000;
const vistos = new Map<string, number[]>();
const pasaLimite = (clave: string, max: number) => {
  const ahora = Date.now();
  const marcas = (vistos.get(clave) ?? []).filter((t) => ahora - t < VENTANA);
  if (marcas.length >= max) return false;
  if (vistos.size > 5000) vistos.clear();
  vistos.set(clave, [...marcas, ahora]);
  return true;
};

export const POST: APIRoute = async (ctx) => {
  const { request } = ctx;
  let ip = 'sin-ip';
  try {
    ip = request.headers.get('x-real-ip') || ctx.clientAddress || ip;
  } catch {}
  if (!pasaLimite(`ip:${ip}`, 40) || !pasaLimite('todos', 120)) return new Response(null, { status: 429 });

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
  if (!pasaLimite(id, 5)) return new Response(null, { status: 429 });

  if (import.meta.env.DEV) return new Response(null, { status: 204 });
  const token = getSecret('GHL_TOKEN');
  if (!token) return new Response(null, { status: 503 });
  try {
    console.info('[api/dm-cuenta]', await etiquetarCuentaDelDm(token, id));
    return new Response(null, { status: 204 });
  } catch (e) {
    console.error('[api/dm-cuenta]', e instanceof Error ? e.message : 'error');
    // Solo el código de GHL (401, 404…), para saber qué falló sin abrir los logs.
    return new Response(null, { status: 502, headers: e instanceof ErrorGhl ? { 'x-ghl': String(e.status) } : {} });
  }
};
