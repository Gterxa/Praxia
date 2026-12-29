---
nicho: transversal
tipo: guia
titulo: "OCR para facturas: cómo leer comprobantes y registrar la compra"
seoTitulo: "OCR para facturas: de la foto al registro sin errores"
seoDescripcion: "OCR para facturas en una empresa peruana: cuándo conviene leer el XML, cómo validar lo extraído, qué hacer con recibos y cómo medir aciertos campo por campo."
respuesta: "El OCR convierte la imagen o PDF de una factura en datos. Para comprobantes electrónicos peruanos conviene usar primero el archivo XML, que ya trae los datos exactos, y dejar la lectura para recibos, comprobantes extranjeros o papeles. En ambos casos, valida RUC, totales y duplicados antes de registrar."
tldr:
  - "Si existe el XML, no leas la imagen."
  - "Leer no es validar: comprueba sumas, RUC y orden de compra."
  - "Mide aciertos por campo, no por factura."
  - "Lo dudoso va a una persona, con la zona marcada."
faq:
  - pregunta: "¿Qué diferencia hay entre OCR e IA?"
    respuesta: "El OCR reconoce letras. La IA entiende qué es cada dato, aunque el formato cambie. Las herramientas actuales combinan ambos."
  - pregunta: "¿Sirve con boletas arrugadas o térmicas?"
    respuesta: "A medias. Pide la foto apenas se recibe el papel y establece un mínimo de calidad para aceptarla."
  - pregunta: "¿Puede registrar directamente en mi sistema contable?"
    respuesta: "Sí, si permite conexión o importación. Empieza creando borradores que alguien confirma."
fecha: 2027-03-04
portadaAlt: "Manos sosteniendo una factura"
fuentes:
  - titulo: "Condena por facturas falsas enviadas a Google y Facebook"
    fuente: "SecurityWeek"
    url: "https://www.securityweek.com/lithuanian-man-sentenced-prison-over-bec-scheme-targeting-facebook-google/"
---

Llegan 600 comprobantes al mes. La mayoría son facturas electrónicas que alguien imprime, firma, escanea y vuelve a escribir. Es decir: un dato perfecto se convierte en papel, el papel en imagen, y la imagen en un dato con errores.

## Primero, el XML

La factura electrónica existe como archivo de datos. El PDF es su retrato. Pide a tus proveedores que envíen ambos, o consíguelos por los medios que SUNAT habilita. Con el XML tienes RUC, ítems, impuestos y totales exactos, sin adivinar nada.

El OCR queda para:

- Recibos de servicios y documentos sin XML a la mano.
- Comprobantes del exterior.
- Tickets de gastos menores.
- Guías firmadas, vales, papeles antiguos.

## Leer, comprobar, registrar

| Comprobación | Si falla |
|---|---|
| La suma de ítems da el subtotal | Revisar |
| Impuesto coherente con la base | Revisar |
| RUC válido y proveedor registrado | Detener |
| Serie y número no repetidos | Detener |
| Orden de compra existente | Pedir al área |
| Cuenta bancaria igual a la registrada | Detener y llamar |

La última protege de un engaño conocido. Google y Facebook llegaron a [pagar facturas falsas de alguien que se hacía pasar por su proveedor](https://www.securityweek.com/lithuanian-man-sentenced-prison-over-bec-scheme-targeting-facebook-google/). Una lectura perfecta de una factura falsa sigue siendo una factura falsa.

## Medir por campo

Prueba con 100 comprobantes que ya registraste a mano. Compara:

| Campo | Aciertos |
|---|---|
| RUC | 99 |
| Número | 98 |
| Total | 97 |
| Fecha | 95 |
| Detalle de ítems | 82 |

Es un ejemplo; el tuyo saldrá distinto. Con esos números decidirías aceptar solos los primeros cuatro y revisar siempre el detalle. Decir «tiene 94 % de precisión» no permite decidir nada.

## Qué pasa con lo dudoso

La pantalla de revisión debe mostrar la imagen al lado, con la zona marcada, y el dato propuesto. La persona confirma con una tecla. Si hay que abrir el PDF aparte y buscar, el ahorro desaparece.

## Antes de la herramienta

1. Un solo correo o portal para recibir comprobantes.
2. Orden de compra obligatoria a partir de cierto monto.
3. Catálogo de proveedores limpio, con cuenta verificada.
4. Reglas de cuenta contable para los veinte proveedores más frecuentes.

Con estas cuatro, buena parte del trabajo se reduce incluso antes de leer la primera imagen.

## Resultado razonable

No esperes cero personas. Espera que quien registraba 600 revise 90 y use el resto de su tiempo en negociar plazos o detectar cobros indebidos.

La lectura, las comprobaciones y el registro se arman como una [automatización de back office](/servicios/automatizacion-back-office/) conectada a tu sistema contable. El paso siguiente es la aprobación y el pago, que también puedes ver en las guías para [empresas medianas y grandes](/empresas-medianas-y-grandes/).
