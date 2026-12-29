---
nicho: retail
tipo: como
titulo: "Arqueo de caja en varias tiendas: cómo se hace y cómo se cuadra solo"
seoTitulo: "Arqueo de caja: cómo se hace en varias tiendas"
seoDescripcion: "Cómo se hace un arqueo de caja en varias tiendas, con un ejemplo resuelto, reglas para las diferencias y qué parte puede cuadrar sola tu sistema cada noche."
respuesta: "El arqueo de caja compara lo que debería haber con lo que hay: fondo inicial más ventas en efectivo, menos retiros y gastos, contra el conteo físico. Se cuenta antes de ver el resultado esperado, se registra la diferencia con motivo y otra persona lo valida."
tldr:
  - "Efectivo esperado = fondo + ventas en efectivo + ingresos − retiros − gastos − devoluciones."
  - "El cajero cuenta primero y ve el esperado después, nunca al revés."
  - "Cuadrar no es solo efectivo: tarjetas y billeteras digitales también tienen su diferencia."
  - "Los arqueos sorpresa y los de cierre cumplen funciones distintas; haz ambos."
faq:
  - pregunta: "¿Qué diferencia se considera normal?"
    respuesta: "Define un rango pequeño por turno y mira la tendencia. Una caja que siempre falla por poco y hacia el mismo lado merece atención aunque esté dentro del rango."
  - pregunta: "¿Quién debe hacer el arqueo sorpresa?"
    respuesta: "Alguien que no opera esa caja: el supervisor o administración. Se registra con las dos personas presentes."
  - pregunta: "¿Qué hago si sobra dinero?"
    respuesta: "Regístralo igual que un faltante. Un sobrante suele ser un vuelto mal dado o una venta que no se ingresó."
fecha: 2027-02-16
portadaAlt: "Mano usando una caja registradora"
fuentes:
  - titulo: "Automatización de tareas de oficina en Telefónica O2"
    fuente: "London School of Economics"
    url: "https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf"
---

«Cuadró», escribe el encargado a las diez y veinte. ¿Cuadró de verdad o se acomodó? En una tienda, el dueño lo sabe porque estuvo ahí. En siete, solo tiene un mensaje. Un arqueo bien hecho reemplaza la confianza ciega por un procedimiento que protege también al cajero honesto.

## El arqueo, resuelto

| Concepto | Unidades monetarias |
|---|---|
| Fondo inicial | 200 |
| + Ventas en efectivo | 1,840 |
| − Devoluciones en efectivo | 60 |
| − Gasto menor con comprobante | 35 |
| − Retiro parcial a caja fuerte | 1,200 |
| **Esperado** | **745** |
| Contado | 738 |
| **Diferencia** | **−7** |

La diferencia por sí sola no acusa a nadie. Si esa caja falla por 7 el lunes, por 6 el martes y por 8 el miércoles, siempre hacia abajo, hay un patrón. Si un día falta y otro sobra, probablemente son vueltos.

## El procedimiento en siete pasos

1. Se cierra la caja en el sistema. Ya no entran ventas.
2. El cajero cuenta billetes y monedas y escribe la cantidad, sin ver el esperado.
3. Se cuentan los vales y comprobantes de gasto.
4. Se compara el total de tarjetas con el del terminal.
5. Se compara el total de billeteras digitales con lo recibido en la cuenta.
6. El sistema muestra las diferencias y pide un motivo.
7. El encargado valida con su propio usuario.

El paso dos es el más importante. Mostrar el esperado antes de contar convierte el arqueo en un acto de escritura.

## Tres cuadres, no uno

Muchas tiendas cuadran el efectivo y dan por bueno lo demás. Los pagos con tarjeta y billetera tienen sus propios errores: un cobro registrado como tarjeta que se pagó en efectivo, una transferencia que nunca llegó, un voucher anulado en el terminal y no en el sistema. Si se cuadran por separado, el error se encuentra esa noche.

## Qué parte puede cuadrar sola

El sistema ya sabe cuánto se vendió por medio de pago. Con las conexiones correctas puede traer el total del terminal y el de la cuenta, y dejar para la persona lo único que no puede hacer: contar billetes. Lo mismo ocurrió en Telefónica O2, que automatizó [tareas administrativas repetitivas y con reglas claras](https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf), y dejó a su equipo las excepciones. Tu cuadre nocturno tiene justo esas características.

Lo que recibe administración cambia de forma:

- De siete mensajes con «cuadró» a una tabla con siete diferencias.
- De revisar todo a revisar las dos que se salieron del rango.
- De preguntar mañana a preguntar mientras la persona sigue en la tienda.

## Reglas que cuidan a todos

- Una caja, un cajero, un turno. Si dos personas comparten, nadie responde.
- Los retiros parciales se hacen a una hora irregular y con dos firmas.
- El fondo inicial se cuenta al recibir, no se asume.
- Las anulaciones y descuentos grandes piden autorización.
- El arqueo sorpresa se hace en todas las cajas, no solo en la sospechosa.

Montar el cuadre de varias tiendas, con sus tres comparaciones y sus avisos, es una [automatización de back office](/servicios/automatizacion-back-office/) que se conecta con el punto de venta que ya tienes. Hay otros controles de tienda en [retail](/industrias/retail/).
