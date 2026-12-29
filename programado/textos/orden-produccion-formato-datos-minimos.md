---
nicho: manufactura
tipo: guia
titulo: "Orden de producción: formato, datos mínimos y cuándo dejar el Excel"
seoTitulo: "Orden de producción: formato con los datos mínimos"
seoDescripcion: "Formato de orden de producción con los datos mínimos para copiar, un ejemplo lleno y las señales de que ya es momento de dejar de hacerla en Excel."
respuesta: "El formato de una orden de producción debe responder qué se hace, cuánto, con qué materiales, por qué máquinas, para cuándo y qué salió realmente. Son unos quince datos. Si la hoja no tiene espacio para lo que ocurrió, solo es un pedido y no sirve para controlar."
tldr:
  - "Una orden tiene dos mitades: lo previsto y lo real. La segunda es la que casi siempre falta."
  - "El número correlativo permite unir consumos, calidad y costo."
  - "Copia el formato de este artículo y pruébalo con cinco órdenes antes de digitalizarlo."
  - "Deja el Excel cuando dos personas editen la misma orden o cuando nadie cierre las suyas."
faq:
  - pregunta: "¿Quién emite la orden?"
    respuesta: "Planificación o el jefe de producción. Lo importante es que nadie fabrique sin número, ni siquiera las urgencias."
  - pregunta: "¿Una orden por pedido o por producto?"
    respuesta: "Por producto y lote. Un pedido con tres productos genera tres órdenes enlazadas al mismo cliente."
  - pregunta: "¿Hay que guardarlas mucho tiempo?"
    respuesta: "Tanto como dure la garantía o lo exija la norma de tu rubro. En alimentos y salud conviene revisarlo con tu área de calidad."
fecha: 2027-03-13
portadaAlt: "Persona llenando un formato en una tabla"
fuentes:
  - titulo: "Vinton Steel: factores de consumo y control de inventario"
    fuente: "NIST"
    url: "https://www.nist.gov/mep/successstories/2025/revising-consumption-factors-and-inventory-control-leads-cost-savings"
---

En muchas plantas la orden de producción es un papel con el nombre del cliente y una cantidad. Alcanza para arrancar la máquina. No alcanza para responder, dos semanas después, cuánta tela se usó o por qué salieron menos piezas. Este es un formato mínimo que sí lo permite.

## El formato

| Bloque | Dato | Ejemplo |
|---|---|---|
| Identificación | Número de orden | OP-0418 |
| Identificación | Pedido y cliente | P-2210 |
| Qué | Producto y código | Mochila escolar M-15 |
| Qué | Cantidad pedida | 600 |
| Cuándo | Inicio y entrega previstos | Lunes a jueves |
| Con qué | Materiales y cantidad prevista | Tela 420 m, cierres 1,200 |
| Por dónde | Operaciones y máquina | Corte, costura, acabado |
| Real | Unidades buenas | 588 |
| Real | Rechazadas y motivo | 12, costura abierta |
| Real | Material consumido | Tela 441 m |
| Real | Horas por operación | Corte 6, costura 41 |
| Cierre | Responsable y fecha | Nombre y firma |

Los seis últimos datos son los que convierten el papel en control.

## Leer una orden cerrada

En el ejemplo, se previeron 420 metros de tela para 600 mochilas: 0.70 por unidad. Se usaron 441 metros para 588 buenas: 0.75. La diferencia parece poca. En una orden cada semana, durante un año, son cientos de metros que nadie autorizó y que nadie vio.

## Un problema más común de lo que parece

Vinton Steel, una acerera de Texas, descubrió algo similar con sus aleaciones. Trabajaba con [factores de consumo desactualizados y un Excel que no cubría todos los tamaños y grados](https://www.nist.gov/mep/successstories/2025/revising-consumption-factors-and-inventory-control-leads-cost-savings), de modo que compraba de más en algunos insumos y se quedaba corta en otros. La solución que publica el NIST empezó por recalcular cuánto material pide realmente cada producto.

Tu fábrica puede hacer lo mismo con las órdenes que ya cerró. Suma lo previsto y lo consumido de las últimas veinte de un mismo producto. Si la diferencia se repite, la receta está mal y no la gente.

## Reglas para que el formato se cumpla

- Sin número de orden no se entrega material.
- La orden se cierra el mismo día en que termina, aunque falte un dato.
- Los motivos de rechazo salen de una lista de ocho, no de la inspiración.
- Una persona revisa cada mañana las que quedaron abiertas.

## Cuándo dejar el Excel

Un archivo compartido aguanta bastante. Estas señales indican que ya no:

1. Dos personas abren la misma orden y se pisan los cambios.
2. Hay órdenes de hace un mes sin cerrar.
3. Para saber el consumo hay que abrir archivo por archivo.
4. El almacén entrega material sin que la orden se entere.

En ese punto el formato no cambia. Cambia dónde vive: la orden se abre desde el pedido, descuenta materiales al entregarse y se cierra desde la línea. Convertirlo es una [automatización de back office](/servicios/automatizacion-back-office/) relativamente corta, porque la parte difícil, decidir qué datos importan, ya la hiciste en papel. Más herramientas para planta en [manufactura](/industrias/manufactura/).
