/**
 * POST /api/contacto: recibe los formularios del sitio nuevo (contacto, aliados,
 * boletín y la hoja del Libro de Reclamaciones; ver public/sitio/sitio.js) y los guarda en GoHighLevel con
 * guardarContactoWeb de src/lib/ghl.ts. Corre en el servidor, igual que
 * /api/funnel.
 *
 * Si existe FORM_WEBHOOK_URL (variable secreta de Vercel), además reenvía el
 * mismo envío ya limpio a esa dirección: sirve para n8n o para la plataforma
 * interna, sin tocar esta función. Con FORM_WEBHOOK_SECRET, el reenvío lleva la
 * cabecera X-Praxia-Secret para que el receptor solo acepte lo que sale de acá.
 * El flujo de n8n listo para importar está en docs/web-nueva/n8n/.
 *
 * En local, sin llave ni webhook, responde 204 para poder recorrer el
 * formulario. En producción, sin ninguno de los dos, responde 503 y la página
 * le dice a la persona que escriba al correo: nunca se pierde un contacto en
 * silencio.
 */
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { guardarContactoWeb, type ContactoWeb } from '../../lib/ghl';

export const prerender = false;

const TIPOS = ['contacto', 'aliado', 'boletin', 'reclamo'] as const;
type Tipo = (typeof TIPOS)[number];

/** Texto visible de cada campo en la nota de GHL. Lo que no esté acá sale con su clave. */
const ETIQUETA: Record<string, string> = {
  empresa: 'Empresa',
  cargo: 'Cargo',
  'numero-de-sedes-o-areas': 'Sedes o áreas',
  'medio-de-contacto': 'Prefiere que lo contacten por',
  'como-podemos-ayudar': 'Cómo podemos ayudar',
  'web-o-linkedin': 'Web o LinkedIn',
  'a-que-te-dedicas': 'A qué se dedica',
  'a-quien-podrias-presentarnos': 'A quién podría presentarnos',
};
const IDENTIDAD = new Set(['nombre', 'apellido', 'nombre-completo', 'telefono']);

const texto = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/** Solo texto y casillas, con claves en minúsculas y guiones: nada más pasa. */
function limpiarCampos(v: unknown): Record<string, string> {
  const campos: Record<string, string> = {};
  if (!v || typeof v !== 'object') return campos;
  for (const [k, x] of Object.entries(v as Record<string, unknown>).slice(0, 24)) {
    if (!/^[a-z0-9-]{1,60}$/.test(k)) continue;
    if (typeof x === 'boolean') campos[k] = x ? 'Sí' : 'No';
    else if (texto(x, 2000)) campos[k] = texto(x, 2000);
  }
  return campos;
}

function limpiarOrigen(v: unknown): Record<string, string> {
  const o: Record<string, string> = {};
  if (!v || typeof v !== 'object') return o;
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'referrer']) {
    const x = texto((v as Record<string, unknown>)[k], 300);
    if (x) o[k] = x;
  }
  return o;
}

/** +51 si son 9 dígitos de celular peruano; con «+» se respeta; lo demás va solo en la nota. */
function telefonoE164(crudo: string): string | undefined {
  const d = crudo.replace(/[^\d+]/g, '');
  if (/^\+\d{8,15}$/.test(d)) return d;
  if (/^9\d{8}$/.test(d)) return `+51${d}`;
  if (/^51 ?9\d{8}$/.test(d)) return `+${d}`;
  return undefined;
}

// Freno de abuso, por instancia (best effort en serverless): máximo 5 envíos por IP
// y 3 por correo cada 10 minutos. Evita usar el formulario para mandar correos en masa.
const VENTANA = 10 * 60_000;
const vistos = new Map<string, number[]>();
const pasaLimite = (clave: string, max: number) => {
  const ahora = Date.now();
  const marcas = (vistos.get(clave) ?? []).filter((t) => ahora - t < VENTANA);
  if (marcas.length >= max) return false;
  marcas.push(ahora);
  vistos.set(clave, marcas);
  if (vistos.size > 5000) vistos.clear();
  return true;
};
// Una sola dirección, sin comas, punto y coma ni signos de cabecera.
const CORREO_OK = /^[^\s@,;<>"'()\[\]\\]{1,64}@[a-z0-9.-]{1,180}\.[a-z]{2,24}$/;
// Nombre para el correo de respuesta: solo letras, espacios, apóstrofo y guion; sin enlaces.
// El punto se quita del todo (y se cambia por espacio) para que «evil.c!om» no termine en «evil.com».
const nombreSeguro = (v: string) =>
  v
    .replace(/<[^>]*>/g, '')
    .replace(/\S*(https?:|www\.|@|\.[a-z]{2,}\/?\b)\S*/gi, '')
    .replace(/[^\p{L}\s'-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60);

export const POST: APIRoute = async (ctx) => {
  const { request, url } = ctx;
  // Solo desde el propio sitio. El navegador siempre manda Origin en un POST.
  const desde = request.headers.get('origin');
  if (!desde || new URL(desde).host !== url.host) return new Response(null, { status: 403 });

  const crudo = await request.text();
  if (crudo.length > 20_000) return new Response(null, { status: 413 });

  let b: Record<string, unknown>;
  try {
    b = JSON.parse(crudo);
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!b || typeof b !== 'object') return new Response(null, { status: 400 });

  // Campo trampa: una persona no lo ve; un bot lo llena.
  if (texto(b.web, 200)) return new Response(null, { status: 204 });

  const tipo = b.tipo as Tipo;
  if (!TIPOS.includes(tipo)) return new Response(null, { status: 400 });

  const campos = limpiarCampos(b.campos);
  const origen = limpiarOrigen(b.origen);
  const pagina = texto(b.pagina, 200);
  // Idioma en que la persona veía la web (lang del <html>): con él, n8n responde en es, en o pt.
  const idiomaWeb = texto(b.idioma, 10).toLowerCase();
  const idioma = idiomaWeb.startsWith('en') ? 'en' : idiomaWeb.startsWith('pt') ? 'pt' : 'es';

  const claveCorreo = Object.keys(campos).find((k) => k.includes('correo'));
  const correo = (claveCorreo ? campos[claveCorreo] : '').toLowerCase();
  if (!CORREO_OK.test(correo) || correo.length > 120) return new Response(null, { status: 400 });

  let ip = 'sin-ip';
  try {
    ip = request.headers.get('x-real-ip') || ctx.clientAddress || ip;
  } catch {}
  if (!pasaLimite(`ip:${ip}`, 5) || !pasaLimite(`correo:${correo}`, 3)) return new Response(null, { status: 429 });

  const nombreCrudo = (campos['nombre-completo'] ?? [campos.nombre, campos.apellido].filter(Boolean).join(' ')).slice(0, 120);
  const nombre = nombreSeguro(nombreCrudo);
  if (tipo !== 'boletin' && !nombre) return new Response(null, { status: 400 });
  if (tipo === 'contacto' && (!campos.empresa || !campos['como-podemos-ayudar'])) return new Response(null, { status: 400 });
  if (tipo === 'reclamo' && ['numero-de-documento', 'domicilio', 'tipo-de-reclamacion', 'detalle', 'pedido'].some((k) => !campos[k]))
    return new Response(null, { status: 400 });

  const lineas = [
    tipo === 'contacto' ? 'Formulario de contacto de la web' : tipo === 'aliado' ? 'Formulario de aliados de la web' : tipo === 'reclamo' ? 'Hoja del Libro de Reclamaciones' : 'Suscripción al boletín',
    ...Object.entries(campos)
      .filter(([k]) => k !== claveCorreo && !IDENTIDAD.has(k))
      .map(([k, v]) => `${ETIQUETA[k] ?? k}: ${v}`),
    nombreCrudo && nombreCrudo !== nombre ? `Nombre (como lo escribió): ${nombreCrudo}` : '',
    campos.telefono ? `Teléfono (como lo escribió): ${campos.telefono}` : '',
    pagina ? `Página: ${pagina}` : '',
    ...Object.entries(origen).map(([k, v]) => `${k}: ${v}`),
  ].filter(Boolean);

  const contacto: ContactoWeb = {
    tipo,
    nombre,
    correo,
    telefono: campos.telefono ? telefonoE164(campos.telefono) : undefined,
    empresa: campos.empresa?.slice(0, 120),
    nota: lineas.join('\n').slice(0, 5000),
  };

  const token = getSecret('GHL_TOKEN');
  const webhook = getSecret('FORM_WEBHOOK_URL');
  // La hoja del Libro necesita su número y su copia por correo, y eso lo hace n8n: sin webhook no se recibe
  // y la página le pide a la persona que escriba al correo. Tampoco se guarda en GHL, para no repartir su documento.
  if (tipo === 'reclamo' && !webhook) {
    console.warn('[api/contacto] falta FORM_WEBHOOK_URL: el Libro de Reclamaciones no puede numerar la hoja');
    return new Response(null, { status: 503 });
  }
  if (!token && !webhook) {
    console.warn('[api/contacto] faltan GHL_TOKEN y FORM_WEBHOOK_URL: no se guardó', tipo);
    return new Response(null, { status: import.meta.env.DEV ? 204 : 503 });
  }

  let guardado = false;
  let numero = '';
  if (token && tipo !== 'reclamo') {
    try {
      await guardarContactoWeb(token, contacto);
      guardado = true;
    } catch (e) {
      // Sin datos de la persona en el log: solo el tipo y el error (método, ruta y estado).
      console.error('[api/contacto] ghl', tipo, e instanceof Error ? e.message : 'error');
    }
  }
  if (webhook && /^https:\/\//.test(webhook)) {
    // Con FORM_WEBHOOK_SECRET, el receptor (n8n con «Header Auth») rechaza lo que no venga de acá.
    const secreto = getSecret('FORM_WEBHOOK_SECRET');
    try {
      const r = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(secreto ? { 'X-Praxia-Secret': secreto } : {}) },
        // Los campos de nombre van sin limpiar solo dentro de «nota» (para el equipo); acá se quitan
        // para que ninguna plantilla de correo hacia afuera los use por error.
        body: JSON.stringify({
          ...contacto,
          campos: Object.fromEntries(Object.entries(campos).filter(([k]) => !IDENTIDAD.has(k) || k === 'telefono')),
          origen,
          pagina,
          idioma,
          recibido: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (r.ok && tipo === 'reclamo') {
        // n8n responde { numero } cuando ya numeró la hoja y envió la copia.
        const n = await r.json().catch(() => ({}));
        numero = typeof n?.numero === 'string' ? n.numero.slice(0, 20) : '';
        if (numero) guardado = true;
      } else if (r.ok) guardado = true;
      else console.error('[api/contacto] webhook', tipo, r.status);
    } catch (e) {
      console.error('[api/contacto] webhook', tipo, e instanceof Error ? e.name : 'error');
    }
  }
  if (guardado && numero) return Response.json({ numero }, { status: 200 });
  return new Response(null, { status: guardado ? 204 : 502 });
};
