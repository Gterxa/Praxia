---
nicho: retail
tipo: como
titulo: "Quiebre de stock: cómo detectarlo antes que el cliente"
seoTitulo: "Quiebre de stock: la señal que aparece antes del reclamo"
seoDescripcion: "Cómo detectar un quiebre de stock antes que el cliente: tipos de quiebre, señales en las ventas, stock fantasma y una rutina diaria de quince minutos por tienda."
respuesta: "Un quiebre de stock se detecta a tiempo mirando productos que se venden todos los días y de pronto dejan de venderse, aunque el sistema diga que hay. Esa señal revela tanto lo agotado como lo que está en la tienda y nadie encuentra. Se revisa cada mañana, por tienda."
tldr:
  - "El silencio de un producto que siempre se vende es la mejor alarma."
  - "Hay tres quiebres: no hay, hay en el depósito, o el sistema cree que hay."
  - "El tercero es el peor, porque nadie repone lo que figura en stock."
  - "Quince minutos por la mañana, con una lista corta, evitan la mayoría."
faq:
  - pregunta: "¿Cómo calculo cuánto pierdo por quiebres?"
    respuesta: "Venta diaria normal por los días sin stock, por tu margen. Es una estimación, porque parte de los clientes compra otra cosa."
  - pregunta: "¿Cada cuánto debo revisar?"
    respuesta: "Los productos de mayor venta, cada mañana. Los demás, una vez por semana."
  - pregunta: "¿Tener más stock lo soluciona?"
    respuesta: "A medias. Si el producto está en el depósito o mal registrado, comprar más solo agranda el desorden."
fecha: 2027-02-13
portadaAlt: "Estante de supermercado casi vacío"
fuentes:
  - titulo: "El eslabón perdido en la operación de tiendas"
    fuente: "California Management Review"
    url: "https://cmr.berkeley.edu/2001/05/43-3-execution-the-missing-link-in-retail-operations/"
---

El cliente mira el estante, no pregunta y se va. Tú te enteras el fin de mes, si es que alguien lo nota. El quiebre de stock tiene ese defecto: no deja registro. La venta que no ocurrió no aparece en ningún reporte.

## Tres quiebres distintos

| Tipo | En la tienda | En el sistema | Solución |
|---|---|---|---|
| Real | No hay | 0 | Reponer o trasladar |
| De exhibición | Está en el depósito | 12 | Sacarlo al estante |
| Fantasma | No hay, o nadie lo encuentra | 12 | Contar y corregir |

El primero se ve en un reporte. El segundo se ve caminando. El tercero no se ve en ninguna parte, salvo que lo busques.

## El quiebre fantasma

El estudio clásico sobre este problema analizó una cadena donde el cliente pedía ayuda para encontrar un producto. En [16 % de los casos el producto estaba en la tienda y aun así no aparecía](https://cmr.berkeley.edu/2001/05/43-3-execution-the-missing-link-in-retail-operations/). Los autores calculan que estos fallos de ejecución recortan las ganancias en más de 10 %. Que el inventario diga «12» empeora todo: el sistema no pide, el encargado no mira y el estante sigue vacío durante semanas.

## La señal del silencio

Una regla fácil de programar: si un producto vende en promedio cinco unidades al día y lleva dos días en cero con stock mayor que cero, algo pasa.

Ejemplo de la lista que recibe una tienda a las ocho:

| Producto | Venta diaria normal | Días sin venta | Stock en sistema | Ir a ver |
|---|---|---|---|---|
| Agua 625 ml | 38 | 1 | 72 | Depósito |
| Pilas AA | 6 | 3 | 14 | Gancho de caja |
| Café 200 g | 9 | 2 | 0 | Pedir a otra sede |

La persona va, mira y marca: estaba en depósito, no estaba, estaba en otro lugar. Esa marca corrige el inventario y enseña a la regla.

## La rutina de quince minutos

1. Imprime o abre la lista. Nunca más de quince líneas.
2. Recorre la tienda con ella, antes de abrir.
3. Repón lo que está atrás.
4. Corrige el stock de lo que no apareció.
5. Pide lo que falta, primero a otra sede y luego al proveedor.

Si la lista pasa de quince, el umbral está muy sensible. Una lista larga se abandona.

## Pregunta en la caja

La forma más directa de medir es también la más simple: «¿Encontró todo lo que buscaba?». Con un botón para anotar el producto que faltó, en un mes tendrás datos que ningún sistema genera solo. Cuando el vendedor diga «siempre me piden X», podrás decir cuántas veces.

## De la alarma a la causa

Después de cuatro semanas agrupa los casos. Muchos en depósito indican que falta gente o un horario para reponer. Muchos fantasmas hablan de mermas, robos o recepciones sin contar. Muchos reales apuntan a compras o a plazos del proveedor. Son tres conversaciones con tres personas distintas.

Generar esa lista cada mañana, por tienda y con el resultado de vuelta en el inventario, es una [automatización de back office](/servicios/automatizacion-back-office/) pequeña con efecto visible. En [retail](/industrias/retail/) hay más rutinas que se pueden apoyar en tus propios datos.
