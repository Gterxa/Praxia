# Blog programado (Q1 2027)

219 artículos listos y **sin publicar**. Nada de esta carpeta se sirve en la web hasta que llega su fecha y el calendario está encendido.

| Archivo | Qué es |
|---|---|
| `calendario.json` | El interruptor (`activo`), la fecha de inicio, cuántos por día y el orden |
| `textos/*.md` | Los artículos: lo que se edita |
| `articulos/*.html`, `articulos.json` | Las páginas ya armadas (las genera `pub_programado.py`, no se editan a mano) |
| `sitio/blog/`, `portadas/blog/` | Fotos (Pexels) e imágenes para redes |

## Cómo se publica

`npm run build` corre primero `scripts/publicar-programados.mjs`. Ese script mira la fecha de Lima, copia a `public/` los artículos que
ya tocan y rehace el índice, las páginas por tema, el RSS, el mapa del sitio y la lista del sitemap. Los cambios viven solo en ese build
de Vercel, no hay commits diarios. `vercel.json` fija `buildCommand` (los ajustes del
proyecto tenían `astro build` y se saltaban el script) e `ignoreCommand: exit 1` (construir siempre, aunque el commit sea el mismo). Todo artículo ya publicado sigue saliendo en cada build.

Cada día a las 6:00 a. m. (Lima) la acción `Blog programado` pide a Vercel una construcción nueva y avisa a los buscadores por IndexNow.

## Encenderlo (una sola vez)

1. En Vercel, proyecto de la web → Settings → Git → Deploy Hooks: crear uno para `master`.
2. En GitHub, Settings → Secrets and variables → Actions: guardar esa dirección como `VERCEL_DEPLOY_HOOK`.
3. En `calendario.json` poner `"activo": true` y llevarlo a `master`.

## Cambiar el ritmo

- **Más lento o más tarde, antes de empezar:** cambiar `porDia` o `inicio`. Las fechas de todos se recalculan.
- **Ya empezado:** no cambiar `inicio` ni `porDia`, porque movería la fecha de los artículos publicados. Primero pasar los publicados al
  blog fijo (carpeta `src/content/blog` y regenerar), o pausar.
- **Pausar:** no poner `activo: false` si ya hay artículos publicados, porque los retiraría. Desactivar la acción en GitHub y usar
  `"tope": <número de artículos>` para congelar el calendario en ese punto.

## Editar un artículo

Cambiar su `.md` en `textos/` y regenerar con `pub_programado.py` (generador del sitio, carpeta `web-replica-jtsolutions/generador/copia`).
Si se cambia el diseño del blog, el script falla con un mensaje claro en lugar de publicar páginas rotas.
