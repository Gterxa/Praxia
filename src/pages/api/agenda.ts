/**
 * POST /api/agenda: lo que la persona elige después de enviar la ficha de
 * /contacto/ (ver public/sitio/agenda.js): agendar su diagnóstico o pedir que
 * le escriban primero. Solo con el pase que dio /api/contacto (src/lib/pase.ts)
 * y una reserva por ficha. Los turnos libres los da GET /api/funnel.
 *
 * En local responde 204 sin reservar nada, aunque haya llave.
 */
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { ErrorGhl, registrarEleccion } from '../../lib/ghl';
import { COOKIE_PASE, leerPase } from '../../lib/pase';

export const prerender = false;

const TURNO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?([+-]\d{2}:\d{2}|Z)$/;
const texto = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// Freno por instancia: 6 intentos por IP cada 10 minutos (alcanza para reintentar un turno ocupado).
const VENTANA = 10 * 60_000;
const vistos = new Map<string, number[]>();
const pasaLimite = (clave: string, max: number) => {
  const ahora = Date.now();
  const marcas = (vistos.get(clave) ?? []).filter((t) => ahora - t < VENTANA);
  if (marcas.length >= max) return false;
  vistos.set(clave, [...marcas, ahora]);
  if (vistos.size > 5000) vistos.clear();
  return true;
};

export const POST: APIRoute = async (ctx) => {
  const { request, url } = ctx;
  const desde = request.headers.get('origin');
  if (!desde || new URL(desde).host !== url.host) return new Response(null, { status: 403 });

  const crudo = await request.text();
  if (crudo.length > 2_000) return new Response(null, { status: 413 });
  let b: Record<string, unknown>;
  try {
    b = JSON.parse(crudo);
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!b || typeof b !== 'object') return new Response(null, { status: 400 });

  const accion = b.accion === 'agendar' || b.accion === 'escribir' ? b.accion : null;
  const turno = texto(b.turno, 40);
  if (!accion) return new Response(null, { status: 400 });
  if (accion === 'agendar') {
    const t = TURNO.test(turno) ? new Date(turno).getTime() : NaN;
    if (!(t > Date.now() && t < Date.now() + 31 * 86_400_000)) return new Response(null, { status: 400 });
  }

  let ip = 'sin-ip';
  try {
    ip = request.headers.get('x-real-ip') || ctx.clientAddress || ip;
  } catch {}
  if (!pasaLimite(ip, 6)) return new Response(null, { status: 429 });

  if (import.meta.env.DEV && !getSecret('FORMULARIOS_REALES_EN_LOCAL')) {
    console.info('[api/agenda] local: no se reserva', accion);
    return new Response(null, { status: 204 });
  }
  const token = getSecret('GHL_TOKEN');
  if (!token) {
    console.warn('[api/agenda] falta GHL_TOKEN');
    return new Response(null, { status: 503 });
  }
  const contactId = leerPase(token, ctx.cookies.get(COOKIE_PASE)?.value);
  if (!contactId) return new Response(null, { status: 401 });
  if (!pasaLimite(`contacto:${contactId}`, 4)) return new Response(null, { status: 429 });
  try {
    await registrarEleccion(token, { accion, contactId, turno });
    // Una ficha, una reserva: para otra hay que enviar la ficha de nuevo.
    if (accion === 'agendar') ctx.cookies.delete(COOKIE_PASE, { path: '/api/agenda' });
    return new Response(null, { status: 204 });
  } catch (e) {
    if (e instanceof ErrorGhl && e.status === 409) return new Response(null, { status: 409 });
    console.error('[api/agenda]', accion, e instanceof Error ? e.message : 'error');
    return new Response(null, { status: 502 });
  }
};
