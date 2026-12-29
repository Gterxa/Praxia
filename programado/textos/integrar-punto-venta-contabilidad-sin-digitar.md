---
nicho: retail
tipo: como
titulo: "Integrar el punto de venta con contabilidad sin volver a digitar"
seoTitulo: "Integrar el punto de venta con contabilidad sin digitar"
seoDescripcion: "Pasos para integrar el punto de venta con contabilidad sin volver a digitar: qué datos pasan, con qué detalle, cómo tratar anulaciones y qué probar antes."
respuesta: "Integrar el punto de venta con contabilidad es definir qué pasa, con qué detalle y qué cuenta recibe cada tipo de operación. Se envían ventas, notas de crédito, medios de pago y costo de lo vendido. Antes de encenderlo se prueba un mes completo en paralelo."
tldr:
  - "La parte difícil es acordar reglas contables, no conectar programas."
  - "Decide el detalle: por comprobante, por día o por turno; cambia todo lo demás."
  - "Anulaciones, vales y propinas son los casos que rompen una integración."
  - "Un mes en paralelo, conciliado, es la única prueba que cuenta."
faq:
  - pregunta: "¿Qué pasa si mi punto de venta no tiene conexión?"
    respuesta: "A veces permite exportar archivos programados o consultar su base de datos. Conviene revisarlo antes de cambiar de caja."
  - pregunta: "¿Se puede enviar solo el resumen del día?"
    respuesta: "Sí, si tu contador lo acepta y el detalle queda disponible para consulta. Reduce volumen, aunque dificulta buscar una operación puntual."
  - pregunta: "¿Quién mantiene la integración?"
    respuesta: "Debe quedar definido en el contrato. Cuando cambia una regla tributaria o una versión del programa, alguien tiene que ajustarla."
fecha: 2027-03-18
portadaAlt: "Mano sosteniendo un lector de pagos"
fuentes:
  - titulo: "Astroselling: conector entre Shopify y marketplaces"
    fuente: "Shopify App Store"
    url: "https://apps.shopify.com/astroselling?locale=es"
---

Cada mañana, alguien imprime el cierre de ayer y lo escribe en el programa contable. Boletas, facturas, notas de crédito, tarjetas. Dos horas por día, seis días a la semana. La persona es cuidadosa y aun así, una vez al mes, un número queda al revés.

## Empieza por la mesa, no por el cable

Reúne a quien maneja las cajas y a tu contador, con esta tabla en blanco. Cada fila necesita una respuesta antes de tocar tecnología.

| Operación | ¿Se envía? | ¿Con qué detalle? | ¿A qué cuenta? |
|---|---|---|---|
| Boletas | Sí | Resumen diario por tienda | Ventas |
| Facturas | Sí | Una por una | Ventas y cliente |
| Notas de crédito | Sí | Una por una | Devoluciones |
| Pago con tarjeta | Sí | Por día y marca | Por cobrar al operador |
| Comisión de la tarjeta | Sí | Al liquidar | Gasto |
| Vale o tarjeta de regalo | Sí | Al vender y al usar | Obligación, no venta |
| Costo de lo vendido | Sí | Por día y familia | Costo |

La fila del vale confunde a casi todos. Cuando vendes una tarjeta de regalo aún no hay venta: hay una deuda con el cliente. Si la integración no lo distingue, la venta se cuenta dos veces.

## Las cuatro formas de conectar

1. **Directa.** Los dos programas ofrecen conexión. Es lo ideal.
2. **Por archivo.** Uno exporta de noche y el otro importa. Simple y confiable si hay quien vigile.
3. **Por una pieza intermedia.** Un programa pequeño lee de uno, traduce y escribe en el otro. Útil cuando no se entienden.
4. **Por conector del mercado.** Existen aplicaciones que unen canales de venta con programas de facturación. Astroselling, por ejemplo, anuncia conexión entre [mercados en línea y sistemas como Siigo, Alegra o Bsale](https://apps.shopify.com/astroselling?locale=es). Revisa siempre qué datos pasan y cuáles no.

## Los casos que hay que probar

- Una venta pagada mitad en efectivo y mitad con tarjeta.
- Una anulación hecha al día siguiente.
- Un cambio de prenda con diferencia de precio.
- Un comprobante rechazado por la autoridad tributaria.
- Un día sin internet que se sincroniza tarde.
- Una tienda que cierra después de medianoche.

Si la integración pasa estos seis, pasará casi todo. Si solo te muestran una venta normal, todavía no has visto nada.

## El mes en paralelo

Durante un mes, la persona sigue digitando como siempre y la conexión trabaja a su lado. Cada viernes se comparan los totales por tienda y por tipo. Las primeras semanas habrá diferencias, y son buenas noticias: aparecen mientras todavía existe el método anterior.

Se apaga la digitación cuando dos semanas seguidas cuadran sin explicación pendiente.

## Qué hace después esa persona

La pregunta aparece siempre y conviene responderla antes. Esas doce horas semanales pueden ir a conciliar tarjetas, revisar márgenes por tienda o perseguir comprobantes observados. Son tareas que hoy nadie hace por falta de tiempo y que rinden más que copiar.

Este tipo de proyecto lo tratamos como [integración de sistemas](/servicios/integracion-sistemas/): primero las reglas con tu contador, después la conexión, después el paralelo. Con eso resuelto, el paso natural es unir inventario y compras; lo contamos en [retail](/industrias/retail/).
