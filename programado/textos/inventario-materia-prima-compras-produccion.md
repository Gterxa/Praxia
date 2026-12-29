---
nicho: manufactura
tipo: como
titulo: "Inventario de materia prima conectado con compras y producción"
seoTitulo: "Inventario de materia prima: compras y producción unidas"
seoDescripcion: "Cómo llevar un inventario de materia prima que compras y producción miren igual: stock reservado, punto de pedido, plazos del proveedor y unidades de medida."
respuesta: "Un inventario de materia prima sirve a compras y producción si muestra cuatro cantidades: lo que hay, lo reservado para órdenes, lo que viene en camino y lo que faltará según el plan. Con esas cuatro, la compra se dispara antes de que la línea se detenga."
tldr:
  - "El kilo que ves en almacén puede estar comprometido para la orden del jueves."
  - "El punto de pedido depende del plazo real del proveedor, no del que promete."
  - "Una conversión mal hecha entre kilos, metros y unidades arruina el mejor sistema."
  - "Compras necesita ver el plan de producción; sin él, compra mirando hacia atrás."
faq:
  - pregunta: "¿Cómo calculo el punto de pedido?"
    respuesta: "Consumo diario por los días que tarda el proveedor, más una reserva para retrasos. Con 40 kilos al día y 10 días de plazo son 400, más la reserva que decidas."
  - pregunta: "¿Debo controlar igual todos los insumos?"
    respuesta: "No. Los que detienen la línea o tardan en llegar merecen control diario. Los tornillos y las etiquetas comunes pueden ir con un mínimo simple."
  - pregunta: "¿Qué hago si el proveedor entrega con diferencias?"
    respuesta: "Registra lo recibido y no lo facturado. La diferencia se queda abierta como pendiente con el proveedor."
fecha: 2027-02-11
portadaAlt: "Sacos de materia prima apilados en un almacén"
fuentes:
  - titulo: "Vinton Steel: factores de consumo y control de inventario"
    fuente: "NIST"
    url: "https://www.nist.gov/mep/successstories/2025/revising-consumption-factors-and-inventory-control-leads-cost-savings"
---

Compras mira el sistema y ve 800 kilos de resina. No compra. Producción tiene órdenes por 950 para la semana. El jueves la línea se detiene, se paga un flete urgente y las dos áreas tienen razón: el stock decía 800, y las órdenes decían 950. Solo faltaba que alguien pusiera los dos datos en la misma pantalla.

## Cuatro cantidades por insumo

| Cantidad | Resina, lunes |
|---|---|
| En almacén | 800 kg |
| Reservado para órdenes de la semana | 950 kg |
| En camino, llega el viernes | 500 kg |
| Faltante antes de que llegue | 150 kg |

La última fila es la que nadie calcula a mano y la que evita la parada. El lunes, con cuatro días por delante, 150 kilos se resuelven con una llamada. El jueves cuestan un turno.

## El plazo que dice el proveedor y el que cumple

La ficha dice «entrega en 7 días». Las últimas ocho compras tardaron 7, 9, 12, 8, 7, 14, 9 y 10. El promedio es 9.5 y el peor caso, el doble de lo prometido. El punto de pedido se calcula con lo que ocurrió. Guardar la fecha de pedido y la de llegada de cada compra es gratis, y en seis meses tienes un argumento para negociar o cambiar.

## Las unidades de medida, el error silencioso

Compras adquiere rollos. Almacén recibe kilos. Producción consume metros. Si la conversión está en la cabeza de alguien, cada área lleva su propia cuenta. Define por insumo una unidad base y las equivalencias, y revísalas cuando cambie el proveedor o el gramaje.

Vinton Steel vivió una versión de esto. Compraba aleaciones con [proporciones de consumo desactualizadas](https://www.nist.gov/mep/successstories/2025/revising-consumption-factors-and-inventory-control-leads-cost-savings), así que algunas sobraban en el patio mientras otras faltaban en plena producción. Recalcular cuánto consume de verdad cada producto fue el punto de partida para comprar bien.

## Clasifica antes de controlar

- **Críticos:** detienen la línea o tardan más de dos semanas en llegar. Se miran a diario.
- **Importantes:** cuestan mucho o se vencen. Se revisan cada semana.
- **Comunes:** de bajo valor y fáciles de reponer. Se manejan con un mínimo y un máximo.

La mayoría de plantas medianas descubre que los críticos son pocos, quizá quince o veinte. Empezar por esos da resultados en semanas.

## Qué debe pasar solo

1. Al aprobar una orden de producción, se reservan sus insumos.
2. Si la reserva supera lo disponible más lo que viene, se avisa a compras.
3. Compras recibe una propuesta con cantidad, proveedor habitual y fecha límite.
4. Al recibir, almacén confirma lo que llegó y producción ve la nueva fecha.
5. Si algo se consume fuera de una orden, pide un motivo.

La persona de compras decide. Lo que cambia es que decide el lunes.

## Por dónde empezar

Toma tus quince insumos críticos y arma la tabla de cuatro cantidades en una hoja durante dos semanas. Si la usas todos los días, vale la pena conectarla. Si el trabajo de llenarla te cansa, ya comprobaste por qué conviene que salga de tus sistemas. Unir almacén, compras y planta es un proyecto de [integración de sistemas](/servicios/integracion-sistemas/) que puede hacerse sin cambiar los programas que usas. Puedes ver otros procesos conectados en [manufactura](/industrias/manufactura/).
