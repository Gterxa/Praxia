/**
 * Rutas de los rubros ocultos (ver RUBROS_ACTIVOS en procesos.ts), para sacarlas
 * del sitemap. astro.config no puede leer las colecciones de contenido, así que
 * el rubro de blog, comparativas y calculadoras se lee del frontmatter. Solo
 * para la configuración: usa node:fs.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { rubroActivo } from './procesos';

const CON_RUBRO = { blog: '/blog/', comparativas: '/comparativas/', calculadoras: '/calculadoras/' } as const;

function rutasConRubroOculto(): Set<string> {
  const rutas = new Set<string>();
  for (const [carpeta, base] of Object.entries(CON_RUBRO)) {
    for (const archivo of readdirSync(`src/content/${carpeta}`)) {
      if (!archivo.endsWith('.md')) continue;
      const frontmatter = readFileSync(`src/content/${carpeta}/${archivo}`, 'utf8').split(/^---$/m)[1] ?? '';
      const nicho = frontmatter.match(/^nicho:\s*["']?([a-z-]+)["']?\s*$/m)?.[1];
      if (nicho && !rubroActivo(nicho)) rutas.add(base + archivo.replace(/\.md$/, ''));
    }
  }
  return rutas;
}

/** true si la URL es de un rubro oculto: /soluciones/<rubro>[/...] o una página con ese rubro. */
export function esDeRubroOculto(): (url: string) => boolean {
  const ocultas = rutasConRubroOculto();
  return (url) => {
    const ruta = new URL(url).pathname.replace(/\/$/, '');
    const rubro = ruta.match(/^\/soluciones\/([^/]+)/)?.[1];
    return (rubro !== undefined && !rubroActivo(rubro)) || ocultas.has(ruta);
  };
}
