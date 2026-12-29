/**
 * POST /api/contacto: recibe los formularios del sitio nuevo (contacto, aliados,
 * boletín y la hoja del Libro de Reclamaciones; ver public/sitio/sitio.js).
 *
 * - Contacto, aliados y boletín se guardan en GoHighLevel (guardarContactoWeb de
 *   src/lib/ghl.ts) y mandan sus correos: aviso al equipo y confirmación a la
 *   persona, o la bienvenida al boletín, en el idioma en que veía la web.
 * - La hoja del Libro se guarda en Supabase con su número (src/lib/libro.ts) y su
 *   copia sale al instante a la persona y al equipo. No va a GHL, para no repartir
 *   su documento.
 *
 * Los correos salen por el flujo de n8n que ya usa la plataforma interna
 * (src/lib/correo/enviar.ts; variables N8N_CORREO_URL y N8N_CORREO_SECRETO).
 *
 * En local responde 204 sin guardar ni enviar nada, para poder recorrer los
 * formularios (el Libro devuelve el número PRUEBA-LOCAL). En producción, si no
 * se pudo guardar ni avisar, responde 502 o 503 y la página le pide a la persona
 * que escriba al correo: nunca se pierde un contacto en silencio.
 */
import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { guardarContactoWeb, type ContactoWeb } from '../../lib/ghl';
import { correoConfigurado, enviarCorreo } from '../../lib/correo/enviar';
import { CORREO_EQUIPO, correoAvisoEquipo, correoBoletin, correoConfirmacion, hojaLibro, limpiarHoja } from '../../lib/correo/plantillas';
import { COOKIE_PASE, DURACION_PASE, crearPase } from '../../lib/pase';
import { libroConfigurado, marcarCopiaEnviada, registrarHoja } from '../../lib/libro';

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
  // Viene del link del DM de Instagram (lo agrega public/sitio/agenda.js). No va en la nota.
  const cid = /^[A-Za-z0-9]{10,40}$/.test(campos.cid ?? '') ? campos.cid : undefined;
  delete campos.cid;
  const origen = limpiarOrigen(b.origen);
  const pagina = texto(b.pagina, 200);
  // Idioma en que la persona veía la web (lang del <html>): los correos a la persona salen en es, en o pt.
  const idiomaWeb = texto(b.idioma, 10).toLowerCase();
  const idioma: 'es' | 'en' | 'pt' = idiomaWeb.startsWith('en') ? 'en' : idiomaWeb.startsWith('pt') ? 'pt' : 'es';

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
    ...(tipo === 'contacto' && cid ? { cid } : {}),
  };

  const recibido = new Date();

  // En local no se guarda ni se envía nada real: así se recorren los formularios sin tocar GHL ni el Libro.
  if (import.meta.env.DEV && !getSecret('FORMULARIOS_REALES_EN_LOCAL')) {
    console.info('[api/contacto] local: no se guarda ni se envía', tipo);
    return tipo === 'reclamo' ? Response.json({ numero: 'PRUEBA-LOCAL', copia: true }) : new Response(null, { status: 204 });
  }

  // ── Libro de Reclamaciones ─────────────────────────────────────────────────
  if (tipo === 'reclamo') {
    if (!libroConfigurado()) {
      console.warn('[api/contacto] falta SUPABASE_SERVICE_ROLE_KEY: el Libro no puede guardar la hoja');
      return new Response(null, { status: 503 });
    }
    const hoja = limpiarHoja(campos, nombre, correo);
    const registrada = await registrarHoja(hoja);
    // Sin número no hay hoja: la página le pide a la persona que escriba al correo.
    if (!registrada) return new Response(null, { status: 502 });
    const copia = hojaLibro(registrada.numero, registrada.creado, hoja);
    const [aPersona] = await Promise.all([
      enviarCorreo({ para: correo, ...copia, categoria: 'libro' }),
      enviarCorreo({ para: CORREO_EQUIPO, ...copia, asunto: `[Equipo] ${copia.asunto}`, categoria: 'libro' }),
    ]);
    if (aPersona) await marcarCopiaEnviada(registrada);
    else console.error('[api/contacto] la copia del Libro no salió', registrada.numero);
    // La hoja ya quedó guardada; «copia» le dice a la página si debe prometer el correo o no.
    return Response.json({ numero: registrada.numero, copia: aPersona }, { status: 200 });
  }

  // ── Contacto, aliados y boletín ────────────────────────────────────────────
  const token = getSecret('GHL_TOKEN');
  if (!token && !correoConfigurado()) {
    console.warn('[api/contacto] faltan GHL_TOKEN y N8N_CORREO_URL: no se guardó', tipo);
    return new Response(null, { status: 503 });
  }

  let enGhl = false;
  if (token) {
    try {
      const { contactId } = await guardarContactoWeb(token, contacto);
      enGhl = true;
      if (tipo === 'contacto')
        ctx.cookies.set(COOKIE_PASE, crearPase(token, contactId), { path: '/api/agenda', httpOnly: true, secure: true, sameSite: 'strict', maxAge: DURACION_PASE });
    } catch (e) {
      // Sin datos de la persona en el log: solo el tipo y el error (método, ruta y estado).
      console.error('[api/contacto] ghl', tipo, e instanceof Error ? e.message : 'error');
    }
  }

  let avisado = false;
  if (tipo === 'boletin') {
    avisado = await enviarCorreo({ para: correo, ...correoBoletin(idioma), categoria: 'boletin' });
  } else {
    const [equipo] = await Promise.all([
      enviarCorreo({
        para: CORREO_EQUIPO,
        ...correoAvisoEquipo({ tipo, nombre, correo, telefono: contacto.telefono ?? campos.telefono, empresa: contacto.empresa, nota: contacto.nota, recibido }),
        categoria: tipo,
      }),
      enviarCorreo({ para: correo, ...correoConfirmacion(nombre, idioma), categoria: tipo }),
    ]);
    avisado = equipo;
  }

  // Basta con que haya quedado en GHL o que el equipo lo haya recibido por correo.
  return new Response(null, { status: enGhl || avisado ? 204 : 502 });
};
