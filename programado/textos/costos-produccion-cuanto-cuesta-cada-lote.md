---
nicho: manufactura
tipo: como
titulo: "Costos de producción: cómo saber cuánto te cuesta cada lote sin esperar al cierre"
seoTitulo: "Costos de producción de una empresa: cuánto cuesta un lote"
seoDescripcion: "Cómo calcular los costos de producción por lote al cerrar la orden: material real, horas y gastos de planta, con un ejemplo en unidades y los datos necesarios."
respuesta: "Para saber cuánto cuesta cada lote sin esperar al cierre, carga a la orden tres cosas cuando ocurren: material consumido, horas de máquina y personas, y una parte de los gastos de planta según una regla fija. Al cerrar la orden tienes un costo muy cercano al final."
tldr:
  - "El costo del mes promedia lotes buenos y malos; el del lote te dice cuáles son."
  - "Material y horas deben salir del registro de planta, no de una plantilla con valores estándar."
  - "Para los gastos de planta elige una regla simple y no la cambies cada mes."
  - "Un costo casi exacto hoy sirve más que uno exacto dentro de treinta días."
faq:
  - pregunta: "¿Cuál es la diferencia entre costo estándar y costo real?"
    respuesta: "El estándar es lo que debería costar según la receta. El real es lo que se consumió. La diferencia entre ambos es la información más útil que produce tu planta."
  - pregunta: "¿Tengo que cambiar mi contabilidad?"
    respuesta: "No. Contabilidad sigue con su cierre. El costo por lote se calcula con los mismos datos, antes, y al final del mes se concilian."
  - pregunta: "¿Cómo reparto la luz y el alquiler?"
    respuesta: "Con una base que tenga sentido en tu proceso, por ejemplo horas de máquina. Acuérdala con contabilidad y mantenla al menos un año."
fecha: 2027-02-05
portadaAlt: "Manos usando una calculadora junto a una carpeta"
fuentes:
  - titulo: "Stainless Works: rutas de producción y capacidad en su ERP"
    fuente: "NIST"
    url: "https://www.nist.gov/mep/successstories/2025/continuous-improvement-enhances-scheduling-and-capacity-planning-processes"
---

El contador entrega el costo de marzo a mediados de abril. Dice que el producto estrella dejó menos margen. ¿Por cuál lote? No se puede saber: es un promedio de once. Para entonces ya se hicieron cinco lotes más, y nadie sabe si repitieron lo mismo.

## Por qué el promedio esconde el problema

Once lotes: nueve normales, uno con reproceso y otro en el que se usó un insumo más caro. El promedio sube un poco y parece inflación. Por lote, el problema tiene fecha, máquina y responsable de compra.

## Las tres partes del costo de un lote

**Material.** Lo que almacén entregó a la orden menos lo que volvió. No lo que dice la receta.

**Horas.** De máquina y de personas, tomadas del registro de inicio y fin de cada operación.

**Gastos de planta.** Energía, supervisión, alquiler, mantenimiento. Se reparten con una regla, por ejemplo por hora de máquina.

## Un ejemplo en unidades

| Concepto | Previsto para 1,000 piezas | Lote 0418 | Diferencia |
|---|---|---|---|
| Resina | 500 kg | 540 kg | +8 % |
| Horas de máquina | 20 | 26 | +30 % |
| Horas de personas | 40 | 44 | +10 % |
| Piezas buenas | 1,000 | 960 | -4 % |

Con esos números ya se puede hablar, incluso antes de ponerles precio. Las seis horas extra de máquina pesan más que los 40 kilos de resina, porque arrastran también su parte de los gastos de planta. La pregunta para producción es qué pasó durante esas seis horas.

## De dónde sale cada dato

| Dato | Lo registra | Cuándo |
|---|---|---|
| Material entregado y devuelto | Almacén | Al momento |
| Inicio y fin de operación | Línea | Al momento |
| Piezas buenas y rechazadas | Línea o calidad | Al cerrar |
| Precio del insumo | Compras | En la última compra |
| Regla de gastos de planta | Contabilidad | Una vez al año |

Si alguna fila hoy se llena «a fin de mes», esa es la que retrasa tu costo.

## Cuidado con los tiempos que nadie ha medido

Un costo por lote calculado con tiempos inventados es peor que no tenerlo, porque da seguridad. A Stainless Works, un fabricante de Ohio, sus propias [rutas de producción en el sistema le daban información equivocada](https://www.nist.gov/mep/successstories/2025/continuous-improvement-enhances-scheduling-and-capacity-planning-processes). Hubo que revisar los datos y configurar bien los centros de trabajo para que la programación reflejara la planta real. Con los costos pasa igual: mide las cinco operaciones que más tiempo toman antes de confiar en el resultado.

## Qué decisiones cambia

- **Precio.** Sabes hasta dónde puedes negociar un pedido grande.
- **Mezcla.** Descubres productos que venden mucho y dejan poco.
- **Compras.** Ves si el insumo de menor precio te sale más caro por la merma que genera.
- **Tamaño de lote.** Un lote chico carga con el mismo cambio de formato que uno grande.

## Cómo llegar ahí

Empieza con un producto. Registra material y horas reales durante diez lotes y calcula en una hoja. Compara con lo que contabilidad obtiene al cierre: si la diferencia es pequeña y constante, tu regla de reparto funciona. Después se conecta almacén, planta y contabilidad para que el cálculo aparezca solo al cerrar la orden. Ese trabajo de [integración de sistemas](/servicios/integracion-sistemas/) no exige cambiar tu programa contable. Más contexto del rubro en [manufactura](/industrias/manufactura/).
