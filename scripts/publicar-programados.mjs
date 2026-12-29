/**
 * Publica por fecha los artículos de programado/ (calendario Q1 2027).
 *
 * Corre antes de «astro build»: copia a public/ los que ya tocan y rehace el índice del blog, las páginas
 * por tema, el RSS, el mapa del sitio y la lista del sitemap. No hace commits: en Vercel los cambios viven
 * solo en ese build. Mientras calendario.json diga "activo": false, producción no cambia en nada.
 *
 *   node scripts/publicar-programados.mjs                       # en Vercel; en tu computadora solo informa
 *   node scripts/publicar-programados.mjs --hasta 2027-02-01 --en C:/copia   # prueba local sobre otra carpeta
 *   node scripts/publicar-programados.mjs --rutas-de-hoy        # rutas que salen hoy (para avisar a buscadores)
 *
 * El despliegue de prueba de una rama feat/blog-q<n>-… muestra el trimestre completo, para revisarlo antes.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const opcion = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : undefined);
const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const RAIZ = opcion('--en') ?? REPO;
const SITE = 'https://www.trypraxia.tech';
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const POR_PAGINA = 18;
const EN_PORTADA = 12;

const cal = JSON.parse(readFileSync(join(REPO, 'programado/calendario.json'), 'utf8'));
const DIA = 86400000;
const hoyLima = new Date(Date.now() - 5 * 3600000).toISOString().slice(0, 10);
const fechaDe = (i) => new Date(Date.parse(cal.inicio + 'T00:00:00Z') + Math.floor(i / cal.porDia) * DIA).toISOString().slice(0, 10);
if (!/^\d{4}-\d\d-\d\d$/.test(cal.inicio) || !(cal.porDia >= 1)) throw new Error('calendario.json: revisa «inicio» y «porDia»');

const prueba = process.env.VERCEL_ENV === 'preview' && /^feat\/blog-q\d/.test(process.env.VERCEL_GIT_COMMIT_REF ?? '');
const hasta = opcion('--hasta') ?? (prueba ? '9999-12-31' : cal.activo ? hoyLima : '');
const tocan = cal.orden.map((slug, i) => ({ slug, fecha: fechaDe(i) })).filter((a, i) => a.fecha <= hasta && (prueba || i < (cal.tope ?? Infinity)));

if (args.includes('--rutas-de-hoy')) {
  if (cal.activo) console.log(tocan.filter((a) => a.fecha === hoyLima).map((a) => `/blog/${a.slug}/`).join(' '));
  process.exit(0);
}
if (!process.env.VERCEL && !opcion('--en')) {
  console.log(`programados: ${cal.activo ? 'activo' : 'apagado'}, ${tocan.length} de ${cal.orden.length} publicados a la fecha. Fuera de Vercel no se toca public/.`);
  process.exit(0);
}
if (!tocan.length) {
  console.log('programados: nada que publicar' + (cal.activo ? '' : ' (calendario apagado)'));
  process.exit(0);
}

const pub = (...r) => join(RAIZ, 'public', ...r);
const leer = (f) => readFileSync(f, 'utf8');
const escribir = (f, s) => (mkdirSync(dirname(f), { recursive: true }), writeFileSync(f, s));
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#x27;');
/** Reemplaza y falla si la pieza no aparece una sola vez: un cambio de plantilla no puede pasar en silencio. */
function cambiar(s, re, nuevo, nombre, veces = 1) {
  const n = [...s.matchAll(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'))].length;
  if (n !== veces) throw new Error(`programados: «${nombre}» aparece ${n} veces y se esperaba ${veces}. ¿Cambió la plantilla del blog? Ver programado/README.md`);
  return s.replace(re, () => nuevo);
}
const una = (s, re, nombre) => {
  const m = s.match(re);
  if (!m) throw new Error(`programados: no encuentro «${nombre}» en una página del blog. ¿Cambió la plantilla? Ver programado/README.md`);
  return m[1];
};

/** Cabecera de una página a partir de otra ya publicada. */
function cabecera(s, { ruta, title, desc, imagen }) {
  const t = esc(title), d = esc(desc), u = SITE + ruta;
  const propia = una(s, /<link rel="canonical" href="https:\/\/www\.trypraxia\.tech([^"]*)">/, 'canonical');
  s = s.replaceAll(`<a href="${propia}" hreflang="es"`, `<a href="${ruta}" hreflang="es"`); // selector de idioma
  s = cambiar(s, /<title>[^<]*<\/title>/, `<title>${t}</title>`, 'title');
  s = cambiar(s, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${d}">`, 'description');
  s = cambiar(s, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${u}">`, 'canonical');
  s = cambiar(s, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${u}">`, 'og:url');
  for (const [a, k] of [['property', 'og'], ['name', 'twitter']]) {
    s = cambiar(s, new RegExp(`<meta ${a}="${k}:title" content="[^"]*">`), `<meta ${a}="${k}:title" content="${t}">`, k + ':title');
    s = cambiar(s, new RegExp(`<meta ${a}="${k}:description" content="[^"]*">`), `<meta ${a}="${k}:description" content="${d}">`, k + ':description');
    if (imagen) s = cambiar(s, new RegExp(`<meta ${a}="${k}:image" content="[^"]*">`), `<meta ${a}="${k}:image" content="${SITE}${imagen}">`, k + ':image');
  }
  return s;
}
const LD = /<script type="application\/ld\+json">[\s\S]*?<\/script>/;
function migas(s, items) {
  const ld = JSON.parse(s.match(LD)[0].replace(/^<script[^>]*>|<\/script>$/g, ''));
  ld['@graph'].find((x) => x['@type'] === 'BreadcrumbList').itemListElement = items.map(([name, r], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + r }));
  return cambiar(s, LD, `<script type="application/ld+json">${JSON.stringify(ld).replaceAll('</', '<\\/')}</script>`, 'datos estructurados');
}

/* ── lo que ya está publicado: orden del índice y tarjetas ── */
const { temas: temasNuevos, articulos } = JSON.parse(leer(join(REPO, 'programado/articulos.json')));
const datos = new Map(articulos.map((a) => [a.slug, a]));
const indice = leer(pub('blog/index.html'));
const paginasHoy = readdirSync(pub('blog/pagina')).map(Number).sort((a, b) => a - b);
const plantillaPagina = leer(pub('blog/pagina/2/index.html'));
const temasHoy = [...indice.matchAll(/<a class="fbtn sm" href="\/blog\/tema\/([\w-]+)\/">([^<]+)<\/a>/g)].map((m) => ({ slug: m[1], nombre: m[2] }));
const paginaTema = new Map(temasHoy.map((t) => [t.slug, leer(pub('blog/tema', t.slug, 'index.html'))]));
const TARJETA = /<li class="post">[\s\S]*?<\/li>/g;
const tarjeta = new Map();
const porTema = new Map();
for (const [slug, s] of paginaTema) {
  const lista = (s.match(TARJETA) ?? []).map((t) => [una(t, /data-u="\/blog\/([\w-]+)\/"/, 'dirección'), t]);
  porTema.set(slug, lista.map(([k]) => k));
  for (const [k, t] of lista) tarjeta.set(k, t);
}
const viejos = [...new Set([indice, ...paginasHoy.map((n) => leer(pub('blog/pagina', String(n), 'index.html')))]
  .flatMap((s) => [...s.split('<main')[1].split('</main>')[0].matchAll(/data-u="\/blog\/([\w-]+)\/"/g)].map((m) => m[1])))];
if (viejos.length !== tarjeta.size || viejos.some((k) => !tarjeta.has(k))) throw new Error(`programados: el índice tiene ${viejos.length} artículos y las páginas por tema ${tarjeta.size}`);

/* ── artículos que tocan: el más reciente primero ── */
const molde = leer(pub('blog', viejos[0], 'index.html'));
const nuevos = tocan.filter((a) => !tarjeta.has(a.slug)).reverse();
for (const { slug, fecha } of nuevos) {
  const a = datos.get(slug);
  if (!a) throw new Error('programados: falta en articulos.json ' + slug);
  const [y, m, d] = fecha.split('-').map(Number);
  const cuerpo = leer(join(REPO, 'programado/articulos', slug + '.html')).trim().replace('{{FECHA}}', `${d} ${MESES[m - 1]} ${y}`);
  let s = cabecera(molde, { ruta: `/blog/${slug}/`, title: a.title, desc: a.desc, imagen: `/portadas/blog/${slug}.jpg` });
  s = cambiar(s, LD, `<script type="application/ld+json">${a.ld.replaceAll('{{ISO}}', fecha + 'T12:00:00-05:00')}</script>`, 'datos estructurados');
  s = cambiar(s, /<main [\s\S]*?<\/main>/, cuerpo, 'main');
  if (s.split('<main')[0].includes(viejos[0]) || s.includes('{{')) throw new Error('programados: quedó un resto de la plantilla en ' + slug);
  escribir(pub('blog', slug, 'index.html'), s);
  for (const [de, a_] of [[`sitio/blog/${slug}.webp`], [`sitio/blog/${slug}-t.webp`], [`portadas/blog/${slug}.jpg`]].map((x) => [join(REPO, 'programado', x[0]), pub(x[0])])) {
    if (!existsSync(de)) throw new Error('programados: falta la foto ' + de);
    mkdirSync(dirname(a_), { recursive: true });
    cpSync(de, a_);
  }
  tarjeta.set(slug, a.tarjeta);
}
const todos = [...nuevos.map((a) => a.slug), ...viejos];
const temas = [...temasHoy];
for (const t of temasNuevos) {
  if (nuevos.some((a) => datos.get(a.slug).tema === t.slug)) temas.push(t);
}
for (const { slug } of [...nuevos].reverse()) {
  const t = datos.get(slug).tema;
  porTema.set(t, [slug, ...(porTema.get(t) ?? [])]);
}

/* ── páginas de lista ── */
const barra = (actual) => `<div class="temas"><a class="fbtn sm${actual ? '' : ' on'}" href="/blog/">Todos</a>${temas.map((t) => `<a class="fbtn sm${t.slug === actual ? ' on' : ''}" href="/blog/tema/${t.slug}/">${t.nombre}</a>`).join('')}</div>`;
const con = (slug, h) => tarjeta.get(slug).replace(/<h[23] class="([^"]*)">([\s\S]*?)<\/h[23]>/, `<${h} class="$1">$2</${h}>`);
const lista = (slugs, h) => `<ul class="cards3 mt40" style="row-gap: 55px" data-reveal-group>${slugs.map((s) => con(s, h)).join('')}</ul>`;
const TEMAS = /<div class="temas">[\s\S]*?<\/div>/, LISTA = /<ul class="cards3 mt40"[^>]*>[\s\S]*?<\/ul>/;
const campos = (slug) => {
  const t = tarjeta.get(slug);
  return {
    ruta: `/blog/${slug}/`,
    img: una(t, /(<img [^>]*>)/, 'foto'),
    cat: una(t, /<p class="t16 deep mt20">([^<]*)<\/p>/, 'rubro'),
    titulo: una(t, /<h[23] class="[^"]*"><a [^>]*>([\s\S]*?)<\/a><\/h[23]>/, 'título'),
    desc: una(t, /<p class="serif mt12">([\s\S]*?)<\/p>/, 'descripción'),
    meta: una(t, /<p class="t15 mute2">Artículo · ([^<]*)<\/p>/, 'lectura'),
    guardar: una(t, /(<button type="button" class="save"[\s\S]*?<\/button>)/, 'guardar'),
  };
};
const total = todos.length;
const paginas = 1 + Math.ceil((total - EN_PORTADA) / POR_PAGINA);
const url = (n) => (n === 1 ? '/blog/' : `/blog/pagina/${n}/`);
const paginador = (n) => `<div class="pager">${n > 1 ? `<a class="t16 deep" style="font-weight: 500; justify-self: start" href="${url(n - 1)}">‹ Página anterior</a>` : '<span></span>'}<p class="t15 mute">Página ${n} de ${paginas}</p>${n < paginas ? `<a class="t16 deep" style="font-weight: 500" href="${url(n + 1)}">Página siguiente ›</a>` : '<span></span>'}</div>`;
const PAGINADOR = /<div class="pager">[\s\S]*?<\/div>/;
const cuenta = (n) => `<div class="ins-count enter" style="--d: 2"><p>${total} artículos</p><p>Página ${n} de ${paginas}</p></div>`;
const CUENTA = /<div class="ins-count enter"[^>]*>[\s\S]*?<\/div>/;

const f = campos(todos[0]);
const destacada = f.img.replace('-t.webp', '.webp').replace('loading="lazy"', 'fetchpriority="high"');
const arriba = `<div class="ins-top"><article data-reveal><a href="${f.ruta}" class="media zoom" style="height: 442px" tabindex="-1" aria-hidden="true">${destacada}</a>
<p class="t16 mt24"><span class="deep">${f.cat}</span> <span class="mute2" style="font-weight: 400">· ${f.meta}</span></p><h2 class="t48" style="max-width: 736px; text-wrap: wrap; margin-top: 13px"><a href="${f.ruta}"><span class="ll">${f.titulo}</span></a></h2>
<p class="serif20 mt16" style="max-width: 704px">${f.desc}</p>
<div class="post-meta" style="padding-top: 14px; height: 58px; align-items: center"><p style="line-height: 29px"><a class="tri tri16" href="${f.ruta}"><span class="ll">Leer el artículo</span></a></p>${f.guardar}</div></article>
<ul class="ins-side" data-reveal-group>${todos.slice(1, 3).map(campos).map((x) => `<li><a href="${x.ruta}" class="media r169 zoom" tabindex="-1" aria-hidden="true">${x.img}</a><p class="t16 deep mt16">${x.cat}</p><h2 class="t21h mt8"><a href="${x.ruta}"><span class="ll">${x.titulo}</span></a></h2><div class="post-meta" style="padding-top: 13px; height: 39px"><p class="t15 mute2">${x.meta}</p>${x.guardar}</div></li>`).join('')}</ul></div>`;
let s = cambiar(indice, CUENTA, cuenta(1), 'cuenta');
s = cambiar(s, /<div class="ins-top">[\s\S]*?<\/ul><\/div>(?=\s*<section class="ins-more">)/, arriba, 'destacada');
s = cambiar(s, TEMAS, barra(), 'temas');
s = cambiar(s, LISTA, lista(todos.slice(3, EN_PORTADA), 'h3'), 'lista');
escribir(pub('blog/index.html'), cambiar(s, PAGINADOR, paginador(1), 'paginador'));

for (let n = 2; n <= paginas; n++) {
  const desde = EN_PORTADA + (n - 2) * POR_PAGINA;
  s = cabecera(plantillaPagina, { ruta: url(n), title: `Insights de Praxia, página ${n} de ${paginas}`, desc: `Página ${n} de ${paginas} de los artículos de Praxia sobre software e IA para empresas con varias áreas.` });
  s = migas(s, [['Inicio', '/'], ['Insights', '/blog/'], [`Página ${n}`, url(n)]]);
  s = cambiar(s, /<span aria-current="page">Página 2<\/span>/, `<span aria-current="page">Página ${n}</span>`, 'miga');
  s = cambiar(s, /(?<=--d: 1">)Página 2 de \d+\./, `Página ${n} de ${paginas}.`, 'bajada');
  s = cambiar(s, CUENTA, cuenta(n), 'cuenta');
  s = cambiar(s, TEMAS, barra(), 'temas');
  s = cambiar(s, LISTA, lista(todos.slice(desde, desde + POR_PAGINA), 'h2'), 'lista');
  escribir(pub('blog/pagina', String(n), 'index.html'), cambiar(s, PAGINADOR, paginador(n), 'paginador'));
}
for (const t of temas) {
  const slugs = porTema.get(t.slug), vieja = paginaTema.get(t.slug), ruta = `/blog/tema/${t.slug}/`;
  s = vieja ?? paginaTema.get(temasHoy[0].slug);
  if (!vieja) {
    s = cabecera(s, { ruta, title: `Insights de ${t.nombre}: software e IA para tu empresa`, desc: `Los artículos de Praxia para ${t.para}: procesos, costos, conexiones y errores frecuentes, con software e IA.` });
    s = migas(s, [['Inicio', '/'], ['Insights', '/blog/'], [t.nombre, ruta]]);
    s = cambiar(s, new RegExp(`<span aria-current="page">${temasHoy[0].nombre}</span>`), `<span aria-current="page">${t.nombre}</span>`, 'miga');
    s = cambiar(s, /(?<=<h1 [^>]*>)Insights de [^<]*(?=<\/h1>)/, `Insights de ${t.nombre}`, 'h1');
  } else {
    s = s.replace(/Los \d+ artículos de Praxia/g, `Los ${slugs.length} artículos de Praxia`);
  }
  s = cambiar(s, CUENTA, `<div class="ins-count enter" style="--d: 2"><p>${slugs.length} ${slugs.length === 1 ? 'artículo' : 'artículos'}</p><p>Tema: ${t.nombre}</p></div>`, 'cuenta');
  s = cambiar(s, TEMAS, barra(t.slug), 'temas');
  escribir(pub('blog/tema', t.slug, 'index.html'), cambiar(s, LISTA, lista(slugs, 'h2'), 'lista'));
}

/* ── RSS, mapa del sitio y sitemap ── */
const xml = (x) => x.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const items = nuevos.map(({ slug, fecha }) => {
  const a = datos.get(slug), u = `${SITE}/blog/${slug}/`;
  const cuando = new Date(fecha + 'T00:00:00Z').toUTCString().replace('00:00:00 GMT', '12:00:00 -0500');
  return `<item><title>${xml(a.titulo)}</title><link>${u}</link><guid>${u}</guid><description>${xml(a.desc)}</description><category>${xml(a.cat)}</category><pubDate>${cuando}</pubDate></item>\n`;
}).join('');
const rss = leer(pub('blog/rss.xml'));
escribir(pub('blog/rss.xml'), rss.replace('<item>', () => items + '<item>'));

const agregados = temas.filter((t) => !paginaTema.has(t.slug));
const ultimo = temasHoy.at(-1);
const mapa = leer(pub('mapa-del-sitio/index.html'));
const fila = mapa.match(new RegExp(`<li[^>]*><a [^>]*href="/blog/tema/${ultimo.slug}/">[^<]*</a></li>`))?.[0];
if (!fila) throw new Error('programados: no encuentro los temas en el mapa del sitio');
escribir(pub('mapa-del-sitio/index.html'), mapa.replace(fila, () => fila + agregados.map((t) => fila.replace(`/blog/tema/${ultimo.slug}/`, `/blog/tema/${t.slug}/`).replace(/">[^<]*<\/a>/, `">Insights de ${t.nombre}</a>`)).join('')));

const archivo = join(RAIZ, 'src/sitio-nuevo/direcciones.json');
const dirs = JSON.parse(leer(archivo));
const extra = [...nuevos.map((a) => `/blog/${a.slug}/`), ...agregados.map((t) => `/blog/tema/${t.slug}/`), ...Array.from({ length: paginas - 1 }, (_, i) => url(i + 2))].map((r) => SITE + r);
escribir(archivo, JSON.stringify([...new Set([...dirs, ...extra])], null, 0));
console.log(`programados: ${nuevos.length} artículos publicados (hasta ${tocan.at(-1).fecha}), ${total} en total, ${paginas} páginas de índice, ${agregados.length} temas nuevos`);
