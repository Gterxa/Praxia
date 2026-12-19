/**
 * Correos de los formularios de trypraxia.tech, con la marca de Praxia (manual v1):
 * logotipo como imagen, cuerpo en Manrope con respaldo Arial, fondo crema, horizonte
 * en la cabecera y la píldora coral del botón. Antes vivían en el flujo de n8n de la
 * web; desde el 19-dic se arman aquí y salen por el flujo de correos de la plataforma
 * (ver enviar.ts). Cada correo trae versión HTML y versión de texto.
 */
export type Idioma = 'es' | 'en' | 'pt';

const BASE = 'https://www.trypraxia.tech/correo/'; // www directo: sin la redirección del dominio sin www
const FUENTE = 'Manrope, Arial, Helvetica, sans-serif';
export const PROVEEDOR = 'Praxia Customer Growth Management S.A.C.';
export const RUC = '20616777344';
export const DOMICILIO_PROVEEDOR = 'Lima, Perú'; // Decidido por Álvaro el 19-dic: sin la dirección completa.
export const CORREO_EQUIPO = 'contacto@trypraxia.tech';

export const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x]!);

const primerNombre = (n: string) => n.trim().split(/\s+/)[0] ?? '';

interface Marco {
  idioma: Idioma;
  asunto: string;
  previa: string;
  saludo: string;
  parrafos: string[];
  boton?: { texto: string; enlace: string };
  firma: string;
  pie?: string;
}

/** Plantilla común de los correos a personas (boletín y confirmación). Todo el texto llega ya escapado. */
function marco(m: Marco): string {
  const p = m.parrafos
    .map((t, i) => `<p style="margin:0 0 ${i === m.parrafos.length - 1 ? 32 : 16}px 0;font-family:${FUENTE};font-size:16px;line-height:24px;color:${i === 0 ? '#000117' : '#55565C'};">${t}</p>`)
    .join('\n      ');
  const boton = m.boton
    ? `<tr><td class="px" style="padding:0 40px 36px 40px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td bgcolor="#F16449" style="background:#F16449;border-radius:999px;">
          <a href="${m.boton.enlace}" style="display:inline-block;padding:14px 28px;border-radius:999px;font-family:${FUENTE};font-size:15px;line-height:20px;font-weight:700;color:#000117;text-decoration:none;">${m.boton.texto} &rarr;</a>
        </td>
      </tr></table>
    </td></tr>`
    : '';
  return `<!DOCTYPE html>
<html lang="${m.idioma === 'pt' ? 'pt-BR' : m.idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${m.asunto}</title>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;700;800&display=swap" rel="stylesheet">
<style>
  body, table, td, a, p { font-family: ${FUENTE}; }
  @media (max-width: 620px) { .px { padding-left: 24px !important; padding-right: 24px !important; } }
</style>
</head>
<body style="margin:0;padding:0;background:#ECE8DB;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${m.previa}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ECE8DB" style="background:#ECE8DB;">
<tr><td align="center" style="padding:32px 12px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#FFFFFF;border:1px solid #E4E2DC;">
    <tr><td class="px" height="130" valign="top" bgcolor="#000117" background="${BASE}horizonte.jpg" style="height:130px;padding:32px 40px 0 40px;background-color:#000117;background-image:url('${BASE}horizonte.jpg');background-size:cover;background-position:left bottom;">
      <img src="${BASE}praxia-logotipo-crema.png" width="140" height="48" alt="Praxia." style="display:block;border:0;outline:none;width:140px;height:48px;color:#ECE8DB;font-family:Arial,sans-serif;font-size:26px;font-weight:600;">
    </td></tr>
    <tr><td class="px" style="padding:40px 40px 8px 40px;font-family:${FUENTE};color:#000117;">
      <p style="margin:0 0 20px 0;font-family:${FUENTE};font-size:24px;line-height:32px;font-weight:800;color:#000117;">${m.saludo}</p>
      ${p}
    </td></tr>
    ${boton}
    <tr><td class="px" style="padding:0 40px 36px 40px;font-family:${FUENTE};font-size:16px;line-height:24px;font-weight:700;color:#000117;">
      ${m.firma}
    </td></tr>
    <tr><td class="px" style="padding:24px 40px;border-top:1px solid #E4E2DC;font-family:${FUENTE};font-size:12px;line-height:18px;color:#6D6E71;">
      ${m.pie ? `${m.pie}<br><br>` : ''}
      ${PROVEEDOR} &middot; Lima, Perú &middot; <a href="https://trypraxia.tech/" style="color:#6D6E71;">trypraxia.tech</a>
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;
}

export interface Armado {
  asunto: string;
  html: string;
  texto: string;
}

const BOLETIN = {
  es: {
    asunto: 'Gracias por suscribirte al boletín de Praxia',
    previa: 'Novedades de IA y ciberseguridad aplicadas a empresas como la tuya.',
    saludo: 'Hola, ¿qué tal?',
    p1: 'Muchas gracias por suscribirte al boletín de Praxia.',
    p2: 'Te mantendremos informado con las novedades de inteligencia artificial y ciberseguridad, y con cómo se están aplicando en empresas de tu rubro: casos reales, herramientas nuevas y lo que conviene mirar antes de invertir.',
    boton: 'Leer nuestros artículos',
    enlace: 'https://trypraxia.tech/blog/',
    firma: 'El equipo de Praxia',
    baja: 'Si no te suscribiste o prefieres dejar de recibirlo, responde este correo y te damos de baja.',
  },
  en: {
    asunto: 'Thanks for subscribing to the Praxia newsletter',
    previa: 'AI and cybersecurity news, applied to companies like yours.',
    saludo: 'Hi there,',
    p1: 'Thank you for subscribing to the Praxia newsletter.',
    p2: "We'll keep you posted on what's new in artificial intelligence and cybersecurity, and on how companies in your industry are putting it to work: real cases, new tools and what to look at before you invest.",
    boton: 'Visit our website',
    enlace: 'https://trypraxia.tech/en/',
    firma: 'The Praxia team',
    baja: "If you didn't subscribe or would rather stop receiving it, just reply to this email and we'll take you off the list.",
  },
  pt: {
    asunto: 'Obrigado por assinar o boletim da Praxia',
    previa: 'Novidades de IA e cibersegurança aplicadas a empresas como a sua.',
    saludo: 'Olá, tudo bem?',
    p1: 'Muito obrigado por assinar o boletim da Praxia.',
    p2: 'Vamos manter você informado sobre as novidades de inteligência artificial e cibersegurança, e sobre como elas estão sendo aplicadas em empresas do seu setor: casos reais, ferramentas novas e o que vale a pena olhar antes de investir.',
    boton: 'Visitar nosso site',
    enlace: 'https://trypraxia.tech/pt/',
    firma: 'Equipe Praxia',
    baja: 'Se você não se inscreveu ou prefere deixar de receber, responda a este e-mail e removemos você da lista.',
  },
} as const;

export function correoBoletin(idioma: Idioma): Armado {
  const T = BOLETIN[idioma];
  return {
    asunto: T.asunto,
    html: marco({
      idioma,
      asunto: esc(T.asunto),
      previa: esc(T.previa),
      saludo: esc(T.saludo),
      parrafos: [esc(T.p1), esc(T.p2)],
      boton: { texto: esc(T.boton), enlace: T.enlace },
      firma: esc(T.firma),
      pie: esc(T.baja),
    }),
    texto: [T.saludo, '', T.p1, '', T.p2, '', `${T.boton}: ${T.enlace}`, '', T.firma, 'trypraxia.tech', '', T.baja].join('\n'),
  };
}

const CONFIRMACION = {
  es: {
    asunto: 'Recibimos tu mensaje',
    previa: 'Una persona del equipo de Praxia te responderá pronto.',
    hola: (n: string) => (n ? `Hola, ${n}:` : 'Hola:'),
    p1: 'Recibimos tu mensaje. Una persona del equipo de Praxia lo leerá y te responderá por correo o por WhatsApp.',
    p2: 'Si necesitas agregar algo, responde este correo.',
    firma: 'El equipo de Praxia',
  },
  en: {
    asunto: 'We received your message',
    previa: 'Someone on the Praxia team will get back to you soon.',
    hola: (n: string) => (n ? `Hi ${n},` : 'Hi there,'),
    p1: 'We received your message. Someone on the Praxia team will read it and get back to you by email or WhatsApp.',
    p2: 'If you want to add anything, just reply to this email.',
    firma: 'The Praxia team',
  },
  pt: {
    asunto: 'Recebemos sua mensagem',
    previa: 'Uma pessoa da equipe da Praxia vai responder em breve.',
    hola: (n: string) => (n ? `Olá, ${n}!` : 'Olá!'),
    p1: 'Recebemos sua mensagem. Uma pessoa da equipe da Praxia vai ler e responder por e-mail ou WhatsApp.',
    p2: 'Se precisar acrescentar algo, responda a este e-mail.',
    firma: 'Equipe Praxia',
  },
} as const;

/** Confirmación a quien escribió por contacto o aliados. «nombre» ya llega limpio (sin enlaces). */
export function correoConfirmacion(nombre: string, idioma: Idioma): Armado {
  const T = CONFIRMACION[idioma];
  const saludo = T.hola(primerNombre(nombre));
  return {
    asunto: T.asunto,
    html: marco({ idioma, asunto: esc(T.asunto), previa: esc(T.previa), saludo: esc(saludo), parrafos: [esc(T.p1), esc(T.p2)], firma: esc(T.firma) }),
    texto: [saludo, '', T.p1, '', T.p2, '', T.firma, 'trypraxia.tech'].join('\n'),
  };
}

/** Aviso interno al equipo. Va a nuestro propio buzón, así que puede llevar lo que escribió la persona tal cual (escapado). */
export function correoAvisoEquipo(a: { tipo: 'contacto' | 'aliado'; nombre: string; correo: string; telefono?: string; empresa?: string; nota: string; recibido: Date }): Armado {
  const asunto = `Mensaje nuevo de la web: ${a.nombre}`;
  const fecha = a.recibido.toLocaleString('es-PE', { timeZone: 'America/Lima', dateStyle: 'short', timeStyle: 'short' });
  const filas: [string, string][] = [
    ['Nombre', a.nombre],
    ['Correo', a.correo],
    ['Teléfono', a.telefono || 'no lo dejó o no se pudo leer'],
    ['Empresa', a.empresa || 'no la indicó'],
    ['Recibido', fecha],
  ];
  const texto = [
    `Llegó un mensaje por el formulario de ${a.tipo === 'aliado' ? 'aliados' : 'contacto'} de trypraxia.tech.`,
    '',
    ...filas.map(([k, v]) => `${k}: ${v}`),
    '',
    a.nota,
    '',
    `Para contestarle, escríbele a ${a.correo}.`,
  ].join('\n');
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>${esc(asunto)}</title></head>
<body style="margin:0;padding:24px;background:#ECE8DB;font-family:${FUENTE};color:#000117">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border:1px solid #E4E2DC"><tr><td style="padding:28px 32px">
<p style="margin:0 0 4px;font:700 12px/1.4 ${FUENTE};letter-spacing:.08em;text-transform:uppercase;color:#B93A22">Formulario de ${a.tipo === 'aliado' ? 'aliados' : 'contacto'}</p>
<h1 style="margin:0 0 18px;font:800 22px/1.3 ${FUENTE}">${esc(a.nombre)}</h1>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${filas
    .map(([k, v]) => `<tr><td style="padding:7px 12px 7px 0;width:30%;font:600 13px/1.45 ${FUENTE};color:#55565C;border-bottom:1px solid #E4E2DC">${esc(k)}</td><td style="padding:7px 0;font:400 14px/1.5 ${FUENTE};border-bottom:1px solid #E4E2DC">${esc(v)}</td></tr>`)
    .join('')}</table>
<p style="margin:18px 0 0;font:400 14px/1.6 ${FUENTE};white-space:pre-wrap">${esc(a.nota)}</p>
<p style="margin:22px 0 0"><a href="mailto:${encodeURIComponent(a.correo)}" style="display:inline-block;padding:12px 22px;border-radius:999px;background:#F16449;color:#000117;font:700 14px/1 ${FUENTE};text-decoration:none">Responder a ${esc(primerNombre(a.nombre) || a.correo)} &rarr;</a></p>
</td></tr></table></body></html>`;
  return { asunto, html, texto };
}

// ── Libro de Reclamaciones (D.S. 011-2011-PCM) ────────────────────────────────

/**
 * La copia va a una dirección que nadie verificó (la ley pide enviarla al instante): para que el formulario no
 * sirva para mandar enlaces, correos o teléfonos a terceros desde nuestro buzón, se quitan de todo lo que escribió
 * la persona. Primero se corta y se normaliza (NFKC convierte letras de ancho completo y variantes Unicode a su
 * forma simple; se borran los caracteres invisibles), para que «ｗｗｗ．ejemplo．com» o un punto invisible no pasen.
 * El teléfono que la persona deja en su propio campo no pasa por aquí.
 */
export const sinEnlaces = (v: unknown) =>
  String(v ?? '')
    .slice(0, 2000)
    .normalize('NFKC')
    .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF\u00AD]/g, '')
    // Todo lo que parece un punto (。．｡․﹒܁ y parecidos) cuenta como punto, para que no burle las reglas de abajo.
    .replace(/[\u3002\uFF0E\uFF61\u2024\uFE52\u0701\u0702\u06D4\u2E3C\u00B7\u2027\u22C5\u30FB]/g, '.')
    .replace(/\b(?:https?:\/\/|www\.)\S+/gi, '[enlace omitido]')
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[correo omitido]')
    .replace(/\b[\w-]+(?:\s*\.\s*[\w-]+)*\s*\.\s*(?:com|net|org|info|io|co|pe|me|ly|xyz|link|app|site|online|top|click|tk|ru|cn)\b\/?\S*/gi, '[enlace omitido]')
    .replace(/\b[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}\b\/?\S*/gi, '[enlace omitido]')
    .replace(/\+\s?\d[\d\s().-]{6,}\d/g, '[teléfono omitido]')
    .replace(/(?<!\d)9\d{2}[\s.-]?\d{3}[\s.-]?\d{3}(?!\d)/g, '[teléfono omitido]');

/** Los campos de opciones solo pueden traer una de sus opciones: cualquier otro texto se descarta. */
export const OPCIONES_LIBRO: Record<string, readonly string[]> = {
  'tipo-de-documento': ['DNI', 'Carné de extranjería', 'Pasaporte', 'RUC'],
  'tipo-de-bien': ['Servicio', 'Producto'],
  'tipo-de-reclamacion': ['Reclamo', 'Queja'],
  'como-quieres-recibir-la-respuesta': ['Correo', 'Carta a tu domicilio'],
};

/**
 * Campos de datos propios: cada uno con su forma exacta. Lo que no calce se deja en blanco (la hoja
 * se guarda igual con lo que escribió la persona en los demás campos).
 */
const FORMA_DATO: Record<string, RegExp> = {
  telefono: /^\+?[\d\s().-]{6,20}$/,
  'numero-de-documento': /^[A-Za-z0-9-]{4,20}$/,
  'monto-reclamado': /^(?:S\/|US\$|\$|USD|PEN)?\s?\d[\d.,\s]{0,14}$/i,
};
const soloDato = (k: string, v: unknown) => {
  const t = String(v ?? '').normalize('NFKC').trim().slice(0, 40);
  return FORMA_DATO[k]!.test(t) ? t : '';
};

/** Deja la hoja lista para guardar y para la copia: sin enlaces y con las opciones validadas. */
export function limpiarHoja(campos: Record<string, string>, nombre: string, correo: string): Record<string, string> {
  const c: Record<string, string> = Object.fromEntries(
    Object.entries(campos).map(([k, v]) => [k, k in FORMA_DATO ? soloDato(k, v) : sinEnlaces(v)]),
  );
  for (const [k, ops] of Object.entries(OPCIONES_LIBRO)) if (!ops.includes(c[k] ?? '')) c[k] = '';
  c.nombre = sinEnlaces(nombre).slice(0, 120);
  c.correo = correo;
  return c;
}

export function hojaLibro(numero: string, creado: Date, c: Record<string, string>): Armado {
  const fecha = creado.toLocaleString('es-PE', { timeZone: 'America/Lima', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const tipo = c['tipo-de-reclamacion'] || 'Reclamo';
  const apoderado = c['padre-madre-o-apoderado-si-eres-menor-de-edad'];
  const filas = (titulo: string, pares: [string, string | undefined][]) => `
  <tr><td colspan="2" style="padding:22px 0 8px;font:800 15px/1.3 ${FUENTE};color:#000117;border-bottom:2px solid #000117">${esc(titulo)}</td></tr>
  ${pares
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `<tr><td style="padding:9px 12px 9px 0;width:38%;vertical-align:top;font:600 13px/1.45 ${FUENTE};color:#55565C;border-bottom:1px solid #E4E2DC">${esc(k)}</td><td style="padding:9px 0;vertical-align:top;font:400 14px/1.5 ${FUENTE};color:#000117;border-bottom:1px solid #E4E2DC;white-space:pre-wrap">${esc(v || '—')}</td></tr>`)
    .join('')}`;

  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&display=swap" rel="stylesheet"><title>Hoja de reclamación ${esc(numero)}</title></head>
<body style="margin:0;background:#ECE8DB">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ECE8DB"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="640" cellpadding="0" cellspacing="0" style="max-width:640px;width:100%;background:#FFFFFF;border:1px solid #E4E2DC">
<tr><td bgcolor="#000117" style="background:#000117;padding:22px 32px"><img src="${BASE}praxia-logotipo-crema.png" width="120" height="41" alt="Praxia." style="display:block;border:0"></td></tr>
<tr><td style="padding:28px 32px 8px">
<p style="margin:0;font:600 12px/1.4 ${FUENTE};letter-spacing:.08em;text-transform:uppercase;color:#B93A22">Libro de Reclamaciones virtual</p>
<h1 style="margin:6px 0 0;font:800 24px/1.25 ${FUENTE};color:#000117">Hoja de reclamación N.° ${esc(numero)}</h1>
<p style="margin:10px 0 0;font:400 14px/1.6 ${FUENTE};color:#55565C">Esta es la copia de tu hoja. Te responderemos en un plazo máximo de 15 días hábiles, por ${esc((c['como-quieres-recibir-la-respuesta'] || 'correo').toLowerCase())}.</p>
</td></tr>
<tr><td style="padding:0 32px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${filas('Datos de la hoja', [['Fecha y hora', fecha], ['Proveedor', PROVEEDOR], ['RUC', RUC], ['Domicilio', DOMICILIO_PROVEEDOR]])}
${filas('1. Identificación de quien reclama', [['Nombre', c.nombre], [c['tipo-de-documento'] || 'Documento', c['numero-de-documento']], ['Domicilio', c.domicilio], ['Teléfono', c.telefono], ['Correo', c.correo], ['Padre, madre o apoderado', apoderado || undefined]])}
${filas('2. Identificación del bien contratado', [['Tipo de bien', c['tipo-de-bien']], ['Monto reclamado', c['monto-reclamado'] || 'No indicado'], ['Descripción', c['que-contrataste']]])}
${filas('3. Detalle de la reclamación y pedido', [['Tipo', tipo], ['Detalle', c.detalle], ['Pedido', c.pedido]])}
${filas('4. Observaciones y acciones adoptadas por el proveedor', [['Estado', 'Pendiente de respuesta']])}
</table></td></tr>
<tr><td style="padding:20px 32px 28px;font:400 12px/1.6 ${FUENTE};color:#6D6E71">
<p style="margin:0 0 8px"><b>Reclamo:</b> disconformidad relacionada con los productos o servicios. <b>Queja:</b> disconformidad no relacionada con los productos o servicios, o malestar o descontento respecto a la atención al público.</p>
<p style="margin:0 0 8px">La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante el Indecopi.</p>
<p style="margin:0">El proveedor debe dar respuesta al reclamo o queja en un plazo no mayor a quince (15) días hábiles.</p>
</td></tr>
<tr><td style="padding:16px 32px;border-top:1px solid #E4E2DC;font:400 12px/1.5 ${FUENTE};color:#6D6E71">${esc(PROVEEDOR)} · RUC ${RUC} · trypraxia.tech</td></tr>
</table></td></tr></table></body></html>`;

  const texto = [
    `Hoja de reclamación N.° ${numero}`,
    `Fecha y hora: ${fecha}`,
    `Proveedor: ${PROVEEDOR} · RUC ${RUC} · ${DOMICILIO_PROVEEDOR}`,
    '',
    '1. Identificación de quien reclama',
    `Nombre: ${c.nombre}`,
    `${c['tipo-de-documento'] || 'Documento'}: ${c['numero-de-documento'] || '—'}`,
    `Domicilio: ${c.domicilio || '—'}`,
    `Teléfono: ${c.telefono || '—'}`,
    `Correo: ${c.correo}`,
    ...(apoderado ? [`Padre, madre o apoderado: ${apoderado}`] : []),
    '',
    '2. Identificación del bien contratado',
    `Tipo de bien: ${c['tipo-de-bien'] || '—'}`,
    `Monto reclamado: ${c['monto-reclamado'] || 'No indicado'}`,
    `Descripción: ${c['que-contrataste'] || '—'}`,
    '',
    '3. Detalle de la reclamación y pedido',
    `Tipo: ${tipo}`,
    `Detalle: ${c.detalle || '—'}`,
    `Pedido: ${c.pedido || '—'}`,
    '',
    'Te responderemos en un plazo máximo de 15 días hábiles.',
    'La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es requisito previo para interponer una denuncia ante el Indecopi.',
  ].join('\n');

  return { asunto: `Hoja de reclamación N.° ${numero} · Praxia`, html, texto };
}
