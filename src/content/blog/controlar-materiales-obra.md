---
nicho: "constructoras"
proceso: "reportes"
tipo: "como"
titulo: "Cómo controlar los materiales de obra para que no aparezcan faltantes al cierre"
seoTitulo: "Cómo controlar materiales de obra y evitar faltantes"
seoDescripcion: "Pasos para controlar pedidos, recepción y consumo de materiales en tus obras: guía con foto, cantidades contra pedido y alertas de lo que se está acabando."
respuesta: "Para controlar los materiales de obra, registra cada pedido con lo que se pidió, cada recepción con la foto de la guía y las cantidades que realmente llegaron, y cada salida o consumo por partida; compara recepción contra pedido el mismo día y consumo contra presupuesto cada semana. Los faltantes casi siempre vienen de entregas incompletas que nadie verificó."
tldr:
  - "El faltante que descubres al cierre empezó en una entrega que nadie contó contra el pedido."
  - "La foto de la guía de remisión, con las cantidades recibidas, es el registro mínimo."
  - "Comparar consumo contra presupuesto por partida te avisa de desperdicios a tiempo."
  - "El pedido de reposición sale antes de que el material se acabe y pare la cuadrilla."
  - "Con varios almacenes de obra, un sistema une pedido, guía y consumo, y avisa antes de que falte."
conversacion:
  negocio: "Constructora Tupac Yupanqui"
  mensajes:
    - de: "cliente"
      texto: "llegó el fierro, mando foto de la guía"
      hora: "09:25"
    - de: "negocio"
      texto: "Recibido. La guía dice 120 varillas de 1/2 pulgada. El pedido era de 150. ¿Contaste lo que bajaron?"
      hora: "09:25"
    - de: "cliente"
      texto: "no, ahorita cuento"
      hora: "09:27"
    - de: "negocio"
      texto: "Gracias. Si son 120, le aviso a compras para reclamar las 30 que faltan hoy mismo, antes de que la cuadrilla de techo las necesite."
      hora: "09:27"
faq:
  - pregunta: "¿Hay que contar todo lo que llega?"
    respuesta: "Lo que tiene valor o puede generar un faltante: fierro, cemento, agregados, acabados. Lo menor puede verificarse por muestreo."
  - pregunta: "¿Cómo controlo el desperdicio?"
    respuesta: "Comparando lo consumido por partida contra lo presupuestado. Si una partida consume mucho más de lo previsto, hay desperdicio, robo o un error en el metrado."
  - pregunta: "¿Puedo conectarlo con mi proveedor?"
    respuesta: "Si tu proveedor envía guías electrónicas o correos con el detalle, el sistema puede leerlos. Si no, la foto de la guía en obra es suficiente."
fecha: 2026-11-10
actualizado: 2026-12-28
portadaAlt: "Obreros sobre la malla de fierro de una losa"
fuentes:
  - titulo: "Construction Disconnected: en qué se va el tiempo en obra"
    fuente: "Autodesk y FMI"
    url: "https://www.autodesk.com/blogs/construction/construction-disconnected-fmi-report/"
---

## De dónde salen los faltantes

Al cierre de la obra, o al hacer un inventario, aparece la diferencia: se compró más cemento del que se usó, falta fierro, sobran cerámicos de un tipo y faltan de otro. Rastrear de dónde vino la diferencia es casi imposible. Pero en la mayoría de casos el problema empezó en uno de estos momentos:

- **Entrega incompleta.** Llegó menos de lo que dice la guía, o la guía dice menos de lo pedido, y nadie lo verificó.
- **Recepción sin registro.** Llegó el material y nadie lo anotó.
- **Consumo no controlado.** Se usó en otra partida o se desperdició.
- **Traslados entre obras.** Se prestó material a otra obra y nadie lo devolvió ni lo registró.

## Los pasos

### 1. Registra el pedido

Cada pedido con su número, proveedor, material, cantidad, obra y fecha esperada de entrega. Es la base para comparar.

### 2. Verifica la recepción el mismo día

| Paso | Quién |
|---|---|
| Contar lo que llegó | Almacenero o residente |
| Foto de la guía de remisión | Quien recibe |
| Comparar contra el pedido | El sistema o quien recibe |
| Reportar la diferencia | A compras, el mismo día |

Una diferencia reclamada el mismo día se resuelve. Una diferencia descubierta tres semanas después es una discusión.

### 3. Registra los consumos por partida

No hace falta un control de almacén complejo. Basta con registrar, en el parte diario, cuánto material se usó en cada partida importante.

### 4. Compara contra el presupuesto cada semana

Si la partida de tarrajeo lleva consumido mucho más cemento de lo previsto para su avance, algo está pasando. Lo ideal es enterarse a la mitad, no al final.

### 5. Pide antes de que se acabe

Con recepciones y consumos registrados, sabes cuánto queda. El pedido de reposición sale antes de que la cuadrilla se quede parada esperando material.

### 6. Registra los traslados entre obras

Cada vez que material sale de una obra a otra, se registra. Si no, el inventario de las dos queda mal.

## Lo que se automatiza

Comparar la guía contra el pedido cuando el residente manda la foto, registrar el material en su obra, sumar consumos del parte diario, avisar cuando una partida consume de más y cuando un material está por acabarse. El conteo físico sigue siendo de tu gente en obra.

## El recorrido completo, del pedido a la factura

En una empresa con oficina de compras y almacenes por obra, el control se logra comparando tres documentos: la orden de compra, la guía recibida y la factura del proveedor. Cuando los tres coinciden, administración paga. Cuando no, alguien tiene que explicar la diferencia antes del pago. También conviene ver el stock de todas las obras juntas, porque lo que sobra en una suele estar pidiéndose en otra.

## Lo que cuesta corregir tarde

En Estados Unidos, el estudio de FMI y Autodesk calculó que las actividades no productivas en obra costaron [más de 177 mil millones de dólares en mano de obra solo en 2018](https://www.autodesk.com/blogs/construction/construction-disconnected-fmi-report/), y el retrabajo está entre ellas. Un material que falta o que llegó distinto termina ahí. Para una constructora mediana, un sistema que cruce pedido, guía, almacén y partida avisa del faltante cuando todavía se puede comprar.

Te puede servir [cómo hacer el parte diario sin papel](/blog/parte-diario-obra-sin-papel). Lo construimos a medida para [constructoras](/industrias/constructoras/), dentro de nuestro servicio de [integración de sistemas](/servicios/integracion-sistemas/).
