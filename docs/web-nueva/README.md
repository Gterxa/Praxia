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
- `N8N_CORREO_URL` y `N8N_CORREO_SECRETO` (secretas): las mismas, con los mismos valores, que tiene el proyecto
  `praxia-interno`. Con ellas salen los correos de los formularios y la copia del Libro (ver abajo).
- `SUPABASE_SERVICE_ROLE_KEY` (secreta): la llave de servicio de Supabase «praxia-generals», la misma de `praxia-interno`.
  Solo la usa el Libro de Reclamaciones, desde el servidor. Sin ella el Libro responde 503 y la página pide escribir al correo.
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

## Correos de los formularios (19-dic)

La web no tiene flujo propio en n8n. Arma sus correos en `src/lib/correo/plantillas.ts` y los manda por el flujo
que ya usa la plataforma interna, «Praxia · Plataforma: correos» (n8n de Praxia, SMTP de Zoho, remitente
`Praxia <contacto@trypraxia.tech>`), con `src/lib/correo/enviar.ts`. Decisión de Álvaro del 19-dic: se reutiliza
el flujo que ya funciona en vez de mantener otro. El flujo de la web que se había preparado (borrador en n8n desde
el 13-dic) ya no se usa; su JSON se quitó del repo.

| Formulario | Correos |
|---|---|
| Contacto y aliados | Aviso a contacto@trypraxia.tech (con botón para responder a la persona) y confirmación a la persona en su idioma (es, en o pt) |
| Boletín | Bienvenida a la persona en su idioma, con el botón a los artículos |
| Libro de Reclamaciones | Copia de la hoja a la persona y otra a contacto@trypraxia.tech (el flujo no tiene copia oculta) |

Los correos siguen el manual de marca v1: logotipo como imagen y horizonte en la cabecera (`public/correo/`), cuerpo
en Manrope con respaldo Arial y la píldora coral del botón. El sitio da el envío por bueno si GoHighLevel lo guardó
o si el aviso al equipo salió.

Ojo con los correos dobles: las dos automatizaciones «Web · …» del panel de GoHighLevel siguen publicadas. Hoy no
envían porque el servicio de correo de la subcuenta está vencido, pero si alguien lo reconecta, la persona recibiría
dos confirmaciones. Hay que dejarlas en borrador.

En local, `/api/contacto` no guarda ni envía nada (responde 204; el Libro devuelve `PRUEBA-LOCAL`). Para probar con
datos reales: `FORMULARIOS_REALES_EN_LOCAL=1` y las dos variables de correo en `.env`.

## Medición y cookies

Las páginas nuevas cargan GA4, el píxel de Meta y Clarity solo después de «Aceptar todas» en el aviso de cookies.
Las páginas de Astro que se conservan siguen cargándolas como antes, sin aviso (`src/scripts/analitica.ts`).

## Libro de Reclamaciones (18-dic; guardado en Supabase desde el 19-dic)

- Encendido (`LIBRO = True` en el generador). La hoja va por `/api/contacto` con `tipo: 'reclamo'`.
- Cada hoja se guarda primero en Supabase «praxia-generals», tabla `praxia_web.libro_hojas`, con su número
  correlativo por año (`000001-2026`). La numeración la hace la base (`public.libro_registrar_hoja`) con bloqueo por
  fila: dos hojas simultáneas nunca reciben el mismo número. Migración: `docs/web-nueva/supabase/`.
- Después sale la copia a la persona y a contacto@. Si la copia a la persona salió, la hoja queda con `copia_enviada`;
  si no, la página le muestra su número y le avisa que no le llegó el correo (nunca promete un correo que no salió).
- Las hojas se leen y se responden en el panel de Supabase (columnas `estado`, `respuesta`, `respondido_en`). La ley
  pide guardarlas al menos 2 años. Solo el servidor (llave de servicio) puede registrar hojas; la llave pública no tiene permiso.
- Freno de abuso: el formulario limita envíos por IP y por correo, y la base rechaza más de 20 hojas en 10 minutos. Sigue pendiente un CAPTCHA (Turnstile) si
  llega spam.
- La hoja no se guarda en GoHighLevel, para no repartir el documento de identidad.
- La dirección del proveedor en la hoja y en la política de privacidad queda como «Lima, Perú», sin la dirección
  completa (decisión de Álvaro, 19-dic). Constante `DOMICILIO_PROVEEDOR` de `src/lib/correo/plantillas.ts`.
- Antiabuso de la copia (18-dic): a todo lo que escribe la persona se le quitan enlaces, correos, dominios y teléfonos (después de normalizar el texto con NFKC y borrar caracteres invisibles), y los
  campos de opciones solo aceptan sus opciones. Así el formulario no sirve para mandar enlaces a terceros desde contacto@.
