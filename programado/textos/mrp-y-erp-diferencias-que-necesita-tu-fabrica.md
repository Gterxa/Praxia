---
nicho: manufactura
tipo: guia
titulo: "MRP y ERP: diferencias y qué necesita primero tu fábrica"
seoTitulo: "MRP y ERP: en qué se diferencian y cuál va primero"
seoDescripcion: "MRP y ERP no son lo mismo: uno calcula qué materiales necesitas y cuándo; el otro une toda la empresa. Cómo saber cuál va primero en una fábrica mediana."
respuesta: "El MRP calcula qué materiales comprar o fabricar, cuánto y para cuándo, según los pedidos y el stock. El ERP reúne en un sistema finanzas, compras, ventas e inventario, y a menudo incluye un MRP. Si tu problema es que falta material, empieza por el MRP."
tldr:
  - "MRP responde «qué necesito y cuándo»; ERP responde «cómo va toda la empresa»."
  - "Un ERP suele incluir MRP, pero eso no significa que lo vayas a poder usar desde el primer día."
  - "El MRP exige tres datos sanos: lista de materiales, stock y plazos."
  - "En una fábrica mediana manda el síntoma: faltantes piden MRP; áreas desconectadas piden ERP."
faq:
  - pregunta: "¿Puedo tener MRP sin ERP?"
    respuesta: "Sí. Existen herramientas independientes y también se puede construir a medida sobre tu inventario actual."
  - pregunta: "¿Un Excel puede hacer de MRP?"
    respuesta: "Con pocos productos y una lista de materiales de un nivel, sí. Cuando un componente se usa en varios productos, los errores se vuelven difíciles de ver."
  - pregunta: "¿Qué es MRP II?"
    respuesta: "Una versión ampliada que además de materiales planifica capacidad de máquinas y personas."
fecha: 2027-01-23
portadaAlt: "Laptop y cuaderno con notas de colores"
fuentes:
  - titulo: "Stainless Works: rutas de producción y capacidad en su ERP"
    fuente: "NIST"
    url: "https://www.nist.gov/mep/successstories/2025/continuous-improvement-enhances-scheduling-and-capacity-planning-processes"
  - titulo: "Revlon, informe anual 2018"
    fuente: "Revlon, ante la SEC"
    url: "https://www.sec.gov/Archives/edgar/data/887921/000088792119000004/rev201810-k.htm"
---

El vendedor dice ERP. El jefe de planta pide un MRP. El gerente escucha dos siglas parecidas y sospecha que son lo mismo. No lo son, y confundirlas lleva a comprar un sistema enorme para resolver un faltante de tornillos.

## Qué hace cada uno

**MRP** significa planificación de requerimientos de materiales. Toma los pedidos, abre la lista de materiales de cada producto, descuenta el stock y te dice qué comprar o fabricar y en qué fecha pedirlo.

**ERP** significa planificación de recursos de la empresa. Junta en una sola base finanzas, compras, ventas, inventario y, si corresponde, producción.

| Pregunta | MRP | ERP |
|---|---|---|
| ¿Qué compro esta semana? | Sí | Si incluye MRP |
| ¿Cuándo empiezo a fabricar? | Sí | Si incluye MRP |
| ¿Cuánto me debe este cliente? | No | Sí |
| ¿Cuál fue el margen del mes? | No | Sí |
| ¿Quién aprobó esta compra? | No | Sí |

## Un cálculo de MRP en pequeño

Pedido: 200 mesas para el día 30. Cada mesa lleva 4 patas y 1 tablero.

- Patas necesarias: 800. En stock: 250. Faltan 550. El proveedor tarda 10 días y armar toma 5: hay que pedirlas a más tardar el día 15.
- Tableros necesarios: 200. En stock: 210. No se compra nada.

Con un producto se hace de memoria. Con ochenta productos que comparten patas, tableros y pintura, ya no.

## La condición que comparten: datos sanos

Un MRP mal alimentado da órdenes absurdas con mucha seguridad. En Stainless Works, un fabricante estadounidense, el sistema ya estaba instalado, pero [las rutas cargadas no le entregaban la información que necesitaba](https://www.nist.gov/mep/successstories/2025/continuous-improvement-enhances-scheduling-and-capacity-planning-processes) y los plazos se iban a más de doce semanas. La mejora vino de corregir datos y centros de trabajo. El software ya lo tenían.

Antes de elegir siglas, comprueba tres cosas en diez productos:

1. ¿La lista de materiales coincide con lo que realmente se usa?
2. ¿El stock del sistema coincide con el físico?
3. ¿El plazo de cada proveedor es el que cumple?

Si fallan dos de tres, ese es tu primer proyecto, y cuesta trabajo interno más que tecnología.

## ¿Cuál va primero?

- **Paras la línea por faltantes, pero la administración funciona.** MRP conectado a tu inventario.
- **Nadie sabe el margen, el stock ni la deuda sin llamar a tres personas.** ERP, o un sistema que una esas áreas.
- **Las dos cosas.** Inventario y lista de materiales primero, porque ambos dependen de ellos.
- **Ninguna de las dos, solo te dijeron que «toca tener ERP».** Espera. Escribe qué decisión no puedes tomar hoy.

## ¿Uno grande o por partes?

Los grandes proyectos de ERP pueden frenar una operación entera. Revlon informó a sus inversionistas que el arranque de su nuevo sistema [afectó la producción y los despachos de su planta de Oxford](https://www.sec.gov/Archives/edgar/data/887921/000088792119000004/rev201810-k.htm), en Carolina del Norte, y que recién hacia fines de ese año volvió a los niveles anteriores. Una empresa mediana tiene menos margen para aguantar algo así, por lo que avanzar por partes es casi siempre lo prudente.

Si no tienes claro cuál es tu caso, un diagnóstico corto antes de comprar ahorra meses. Eso hacemos en [consultoría de IA y sistemas](/servicios/consultoria-ia/): revisamos el proceso, los datos y lo que ya tienes. En [manufactura](/industrias/manufactura/) hay más guías para prepararte.
