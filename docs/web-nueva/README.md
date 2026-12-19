# Sitio nuevo de Praxia (dic 2026)

Las páginas principales del sitio (inicio, servicios, industrias, resultados, insights, nosotros, equipos, contacto
y las demás) ya no son páginas de Astro: son HTML armado por un generador y copiado a `public/`.
Astro sigue construyendo lo que no se rehízo (soluciones, comparativas, calculadoras, ciudades, legal, privacidad,
autor, funnel) y las funciones del servidor.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Generador (fuera de este repo) | `EK/consultoria/praxia/web-replica-jtsolutions/generador/copia/` |
| Páginas nuevas | `public/` (lista exacta en `src/sitio-nuevo/archivos.txt`) |
| CSS, JS, fuentes, fotos y logos del sitio nuevo | `public/sitio/` |
| Página 404 | `src/sitio-nuevo/404.html`, servida por `src/pages/404.astro` |
| Direcciones para el sitemap | `src/sitio-nuevo/direcciones.json` (`customPages` en `astro.config.mjs`) |
| Formularios (contacto, aliados, boletín) | `src/pages/api/contacto.ts` y `guardarContactoWeb` en `src/lib/ghl.ts` |
| Redirecciones | `/casos` → `/resultados/` e `/insights` → `/blog/`, en `astro.config.mjs` |

## Cambiar un texto o una página

No se edita el HTML de `public/` a mano: se pisa en la siguiente integración.

1. Cambiar el contenido en el generador (`build_copia.py`, `publicar.py`, `contenido/*.py`).
   Los artículos del blog se siguen escribiendo en `src/content/blog/` de este repo: el generador los lee de `origin/master`.
2. `python -I publicar.py "<…>/sitio-local" "<…>/publicar"` y luego `python -I iconos.py "<…>/publicar"`.
3. `python -I integrar.py "<…>/publicar" "<raíz de este repo>"`.
4. `npx astro check` y `npm run build`.

## Ver el sitio en local

`astro dev` no abre las páginas nuevas por su dirección limpia (no sirve `public/<carpeta>/index.html`).
Para verlas: `npm run build` y servir `.vercel/output/static` con cualquier servidor de archivos.
`astro dev` sí sirve para probar `/api/contacto`.

## Variables de Vercel

- `GHL_TOKEN` (ya existe): la integración privada necesita poder crear contactos, ponerles etiquetas y notas.
- `FORM_WEBHOOK_URL` (opcional, secreta): si existe, cada envío se reenvía además a esa dirección https.
- Los ID de medición (GA4, píxel de Meta y Clarity) van fijos en `public/sitio/sitio.js`; salen de `publicar.py`.

## Formularios y GoHighLevel

`/api/contacto` (`src/pages/api/contacto.ts`) valida el envío y llama a `guardarContactoWeb` (`src/lib/ghl.ts`):
busca o crea el contacto, guarda lo escrito como nota y al final pone la etiqueta del formulario. Si el contacto ya
existía, quita la etiqueta y la vuelve a poner, porque el disparador «Tag added» solo salta cuando la etiqueta no
estaba. En el boletín no se repite.

| Etiqueta | Automatización en el panel (publicadas el 13-dic-2026) |
|---|---|
| `web-contacto`, `web-aliado` | «Web · Contacto y aliados: aviso y confirmación»: correo interno a todos los usuarios y correo a la persona |
| `web-boletin` | «Web · Boletín: confirmación de suscripción»: correo a la persona |

Si se cambia el nombre de una etiqueta en el código, hay que cambiarlo también en el disparador del panel.

Prueba del 13-dic-2026 con un contacto de prueba: las dos automatizaciones se disparan con su etiqueta, pero ningún
correo sale. El panel dice «Configured email service is expired»: el servicio de correo de la subcuenta está vencido
y los avisos del funnel fallan por lo mismo desde el 17-nov. Hay que reconectarlo en Settings → Email Services.

## Formularios por n8n (sin depender del correo del panel)

`docs/web-nueva/n8n/praxia-web-formularios.json` es un flujo listo para importar: recibe el mismo envío por webhook,
avisa al equipo, responde al sitio y le confirma a la persona; el boletín solo recibe su confirmación. Validado con
el validador de n8n (7 nodos, 0 errores); no se ha ejecutado en un n8n real.
Desde el 18-dic el correo de bienvenida al boletín sale en HTML con versión de texto (para los correos que no muestran
HTML) y en el idioma en que la persona veía la web: `/api/contacto` manda `idioma` (es, en o pt) y el nodo
«Boletín: armar correo (idioma)» elige el texto. Ese cambio no pasó por el validador de n8n.
El correo sigue el manual de marca v1: logotipo como imagen y horizonte en la cabecera (`public/correo/`,
servidos desde https://trypraxia.tech/correo/, así que se ven recién cuando esta rama esté en producción), cuerpo en
Manrope con respaldo Arial y la píldora coral del botón.

1. En n8n: Import from file. Crear la credencial SMTP del buzón que envía y la credencial «Header Auth» del webhook
   (nombre `X-Praxia-Secret`, valor largo al azar). Activar el flujo.
2. En los tres nodos de correo, el remitente debe ser el buzón de esa credencial SMTP (o un alias suyo). El aviso
   al equipo sale a `contacto@trypraxia.tech`: agregar más direcciones separadas por coma si hace falta.
3. En Vercel: `FORM_WEBHOOK_URL` con la dirección de producción del webhook y `FORM_WEBHOOK_SECRET` con el mismo valor.
4. Si el correo del panel vuelve a funcionar, dejar en borrador las dos automatizaciones «Web · …» para no enviar doble.

El sitio da el envío por bueno si GoHighLevel o el webhook lo aceptan. El flujo responde recién después de enviar el
aviso al equipo: si ese correo falla, n8n devuelve error y la página le pide a la persona que escriba al correo.

## Medición y cookies

Las páginas nuevas cargan GA4, el píxel de Meta y Clarity solo después de «Aceptar todas» en el aviso de cookies.
Las páginas de Astro que se conservan siguen cargándolas como antes, sin aviso (`src/scripts/analitica.ts`).

## Libro de Reclamaciones (18-dic)

- Encendido (`LIBRO = True` en el generador). La hoja va por `/api/contacto` con `tipo: 'reclamo'`.
- Solo se recibe si existe `FORM_WEBHOOK_URL`: n8n numera la hoja (`000001-2026`, correlativo por año guardado en el flujo) y envía la copia en HTML a la persona, con copia oculta a contacto@trypraxia.tech. Sin n8n, la página pide escribir al correo.
- La hoja no se guarda en GoHighLevel, para no repartir el documento de identidad. El registro es el correo que llega a contacto@.
- La dirección del proveedor en la hoja y en la política de privacidad queda como «Lima, Perú», sin la dirección completa (decisión de Álvaro, 19-dic). Constante `DOMICILIO_PROVEEDOR` del nodo «Libro: numerar y armar la hoja».
- El contador solo se guarda en ejecuciones de producción (flujo activo), no en pruebas manuales.
- Antiabuso de la copia (18-dic): a todo lo que escribe la persona se le quitan enlaces, correos y dominios, y los campos de opciones solo aceptan sus opciones. Así el formulario no sirve para mandar enlaces a terceros desde contacto@.
- Pendiente antes de mucho volumen: el contador vive en los datos del flujo y dos hojas exactamente simultáneas podrían recibir el mismo número. La solución es un contador atómico (secuencia en Supabase «praxia-generals») y guardar cada hoja antes de enviar el correo. También falta un límite de envíos persistente o un CAPTCHA (Turnstile) para el Libro: el freno actual es por instancia.
