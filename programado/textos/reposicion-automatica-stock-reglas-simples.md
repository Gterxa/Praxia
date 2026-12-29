---
nicho: retail
tipo: como
titulo: "Reposición automática de stock: reglas simples para no comprar a ojo"
seoTitulo: "Reposición automática de stock con reglas simples"
seoDescripcion: "Cómo configurar una reposición automática de stock con reglas simples por tienda: mínimo, máximo, plazo y excepciones, con un ejemplo que puedes copiar hoy."
respuesta: "La reposición automática de stock parte de una regla por producto y tienda: si lo disponible más lo que viene en camino baja del mínimo, se propone pedir hasta el máximo. El mínimo sale de la venta diaria por los días que tarda en llegar, más una reserva."
tldr:
  - "Mínimo = venta diaria × días de reposición + reserva."
  - "Que el sistema proponga y una persona apruebe; después de unas semanas, apruebas solo las excepciones."
  - "Sin stock confiable, la automatización repite el error cada noche."
  - "Campañas, productos nuevos y descontinuados necesitan reglas aparte."
faq:
  - pregunta: "¿Cuántos días de reserva pongo?"
    respuesta: "Empieza con dos o tres días de venta y ajusta. Más reserva para lo que se agota rápido o viene de un proveedor irregular."
  - pregunta: "¿Sirve para productos de temporada?"
    respuesta: "Con cuidado. Para ellos conviene repartir una compra inicial y mover entre tiendas, en lugar de reponer con venta pasada."
  - pregunta: "¿Necesito inteligencia artificial?"
    respuesta: "No para empezar. Las reglas simples resuelven la mayor parte. Un modelo que estime demanda ayuda después, en los productos con más variación."
fecha: 2027-03-05
portadaAlt: "Encargado acomodando verduras en una tienda"
fuentes:
  - titulo: "El eslabón perdido en la operación de tiendas"
    fuente: "California Management Review"
    url: "https://cmr.berkeley.edu/2001/05/43-3-execution-the-missing-link-in-retail-operations/"
---

El encargado pasea por la tienda, mira los huecos y escribe un pedido. Lo hace con experiencia y con prisa. Pide de más lo que se ve vacío y olvida lo que se agotó hace tanto que ya nadie nota el espacio. Una regla escrita no tiene mejor ojo que esa persona, pero no se olvida.

## La regla, con un ejemplo

Producto: detergente de 1 kg. Tienda Norte.

| Dato | Valor |
|---|---|
| Venta diaria promedio | 6 |
| Días que tarda en llegar | 4 |
| Reserva | 2 días, es decir 12 |
| Mínimo | 6 × 4 + 12 = 36 |
| Máximo | 36 + una semana de venta = 78 |
| Disponible hoy | 30 |
| En camino | 0 |
| Propuesta de pedido | 78 − 30 = 48 |

Si se compra en cajas de 12, son 4 cajas exactas. La regla también debe conocer ese dato, o propondrá 47.

## La condición previa

Todo descansa en «disponible hoy: 30». ¿Es cierto? En el estudio de una gran cadena, [la mayoría de los registros de inventario no coincidía con lo que había en la tienda](https://cmr.berkeley.edu/2001/05/43-3-execution-the-missing-link-in-retail-operations/), incluso usando la misma tecnología en todos los locales. Si el sistema cree que hay 30 y hay 4, la regla no pedirá a tiempo, todas las noches, sin que nadie se entere.

Por eso la reposición automática se enciende por familias, después de contar esa familia. Primero lo que más se vende.

## Tres semanas de aprendizaje

**Semana 1.** El sistema propone, el encargado compara con lo que él habría pedido. Se anotan las diferencias.

**Semana 2.** Se revisan. A veces el encargado sabe algo: una obra cerca, un colegio que inicia clases. A veces la regla ve algo: un producto que él había olvidado.

**Semana 3.** Se aprueba en bloque lo que está dentro del rango habitual y se mira solo lo raro.

Al mes, revisar pedidos toma minutos.

## Excepciones que debes definir

- **Campañas:** se suma una cantidad acordada con fecha de inicio y fin, para que después no quede como venta normal.
- **Producto nuevo:** se usa la venta de uno parecido durante las primeras semanas.
- **Descontinuado:** se bloquea la reposición, o seguirás comprando lo que quieres dejar.
- **Quiebre reciente:** si estuvo agotado diez días, su venta promedio es engañosa. Se calcula con los días en que hubo stock.
- **Tienda con poco espacio:** el máximo lo pone el estante, no la fórmula.

La cuarta es la que más se pasa por alto. Un producto agotado parece un producto que no se vende.

## Qué mirar para saber si sirve

1. Días sin stock en los cincuenta productos más vendidos.
2. Días de inventario por tienda.
3. Porcentaje de propuestas aprobadas sin cambios.

Si el primero baja y el segundo no sube, la regla está funcionando. Si el tercero sigue bajo tras un mes, el encargado sabe algo que falta poner en la regla. Pregúntale.

Una reposición así se puede montar sobre tu sistema actual como [automatización de back office](/servicios/automatizacion-back-office/), leyendo ventas y stock y enviando la propuesta a quien aprueba. En [retail](/industrias/retail/) explicamos cómo se relaciona con compras y traslados.
