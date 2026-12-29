---
nicho: servicios-campo
tipo: intencion
titulo: "App para técnicos en campo: lo mínimo que debe hacer sin señal"
seoTitulo: "App para técnicos en campo: lo mínimo sin señal"
seoDescripcion: "Lo mínimo que debe hacer una app para técnicos en campo cuando no hay señal: ver la orden, registrar, sacar fotos, firmar y sincronizar sin perder ni duplicar."
respuesta: "Una app para técnicos en campo debe permitir, sin señal, ver las visitas del día con su historial, llenar el trabajo, tomar fotos, elegir repuestos y recoger la firma. Al recuperar conexión envía todo solo y avisa si algo no se pudo sincronizar."
tldr:
  - "«Funciona sin internet» se comprueba en modo avión, con una visita completa."
  - "Menos campos: cada dato que no use nadie le roba tiempo al técnico."
  - "Las fotos deben comprimirse y salir en segundo plano, o acabarán con su plan de datos."
  - "La mejor prueba es el técnico que menos se lleva con la tecnología."
faq:
  - pregunta: "¿Qué pasa si dos personas editan la misma orden sin conexión?"
    respuesta: "El sistema debe tener una regla, por ejemplo una persona responsable por orden, y mostrar el conflicto en vez de borrar en silencio."
  - pregunta: "¿Se puede perder información si se rompe el celular?"
    respuesta: "Sí, lo que no se haya enviado. Por eso conviene que sincronice cada vez que encuentra señal y muestre lo pendiente."
  - pregunta: "¿Hace falta publicarla en las tiendas de aplicaciones?"
    respuesta: "No siempre. Una aplicación web instalada en el teléfono puede cubrir muchos casos. Depende de la cámara, la ubicación y el tiempo sin conexión."
fecha: 2027-02-20
portadaAlt: "Técnicos con casco revisando un tablero eléctrico"
fuentes:
  - titulo: "Schindler y la caja de herramientas digital de sus técnicos"
    fuente: "CIO"
    url: "https://www.cio.com/article/242404/cio-is-pushing-the-right-buttons.html"
---

El técnico está en el sótano 3, junto al tablero eléctrico. La aplicación dice «conectando». Saca una foto con la cámara normal, anota las mediciones en un cartón y promete llenar todo en la noche. Así mueren la mayoría de aplicaciones de campo: funcionan en la oficina donde se aprobaron.

## Lo mínimo, sin señal

| Función | Sin conexión | Al volver la señal |
|---|---|---|
| Ver visitas del día | Descargadas en la mañana | Se actualizan cambios |
| Historial del equipo | Últimas tres visitas | Completo |
| Formulario del trabajo | Se llena y guarda | Se envía |
| Fotos | Se guardan reducidas | Suben en segundo plano |
| Repuestos | Lista de su camioneta | Se descuenta del stock |
| Firma | Se captura con hora | Se genera el informe |
| Emergencia nueva | No llega | Aviso inmediato |

La última fila es una limitación real. Si tu gente pasa horas sin señal, define cómo la ubicarás en una urgencia. Ninguna app lo resuelve.

## La prueba del modo avión

Haz esto con cualquier proveedor, en vivo:

1. Abre la app con señal y espera un minuto.
2. Activa modo avión.
3. Cierra una visita con diez fotos, dos repuestos y firma.
4. Apaga y enciende el teléfono.
5. Vuelve a conectar.
6. Busca la visita en la oficina: ¿está completa y una sola vez?

El paso cuatro descubre a muchas. Si los datos vivían en la memoria de la pantalla, desaparecieron.

## Menos es más, sobre todo con guantes

Pregunta por cada campo: ¿quién lo lee?, ¿qué decide con él? Si nadie responde, bórralo. Usa botones grandes, listas en vez de texto y dictado para las observaciones. La app ideal pide lo que cambia entre una visita y otra, y ya conoce el resto.

Schindler lo enfocó así con su personal: en vez de una aplicación gigante, [entregó varias herramientas pequeñas para tareas concretas](https://www.cio.com/article/242404/cio-is-pushing-the-right-buttons.html), como identificar repuestos o consultar información del equipo, y diferenció celulares para técnicos y tabletas para supervisores.

## Lo que suele romper el proyecto

- Diseñarla con el jefe y estrenarla con los técnicos.
- Pedir ubicación todo el día sin explicar para qué.
- Obligar a escribir párrafos.
- No tener a quién llamar cuando falla un lunes a las siete.
- Mantener el papel «por si acaso» durante meses.

Pon fecha al papel. Dos o tres semanas de convivencia bastan para corregir; más tiempo enseña que la app es opcional.

## Cómo la construimos

Partimos de una visita real. Vamos con un técnico, vemos qué anota y qué pregunta, y hacemos una primera versión para ese recorrido. Después se conecta con programación, repuestos y factura. Es [software a medida](/servicios/software-ia-medida/) con el código a nombre de tu empresa al pago total. En [servicios de campo](/industrias/servicios-campo/) puedes ver los otros documentos que la app debería generar sola.
