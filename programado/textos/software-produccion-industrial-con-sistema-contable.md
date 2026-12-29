---
nicho: manufactura
tipo: intencion
titulo: "Software de producción industrial: cómo elegirlo si ya usas un sistema contable"
seoTitulo: "Software de producción industrial junto a tu contabilidad"
seoDescripcion: "Cómo elegir un software de producción industrial si ya tienes un sistema contable que funciona: qué datos deben cruzar, en qué sentido y cómo probar la conexión."
respuesta: "Si tu sistema contable funciona, no lo cambies: elige un software de producción industrial que se conecte con él. Deben cruzar cuatro datos: productos, consumos de material, producción terminada y costo de cada orden. Pide ver esa conexión funcionando antes de firmar."
tldr:
  - "Contabilidad y planta miran lo mismo con distinto detalle; no hace falta que usen el mismo programa."
  - "Cuatro datos cruzan entre ambos: productos, consumos, terminados y costo por orden."
  - "Define qué sistema manda en cada dato, o tendrás dos verdades."
  - "«Se integra con todo» no es una respuesta; pide la prueba con tus datos."
faq:
  - pregunta: "¿Y si mi sistema contable es antiguo y no se conecta?"
    respuesta: "Suele haber una salida: archivos programados, lectura de su base de datos o un intermedio. Se revisa caso por caso antes de prometer nada."
  - pregunta: "¿La conexión debe ser en tiempo real?"
    respuesta: "Rara vez. Para contabilidad basta una vez al día. Para stock de insumos conviene que sea en minutos."
  - pregunta: "¿Quién responde si la conexión falla?"
    respuesta: "Debe quedar escrito. Lo sano es que un solo proveedor sea responsable de vigilarla y de avisarte."
fecha: 2027-01-31
portadaAlt: "Operario trabajando en una máquina industrial"
fuentes:
  - titulo: "Lidl abandona un proyecto SAP de 500 millones de euros"
    fuente: "Computer Weekly"
    url: "https://www.computerweekly.com/news/252446965/Lidl-dumps-500m-SAP-project"
---

Contabilidad lleva nueve años con el mismo programa y cierra a tiempo. Producción lleva nueve años pidiendo uno. La propuesta que llega suele ser reemplazar todo. Antes de aceptar, conviene preguntar algo más simple: ¿qué datos necesita la planta que hoy no tiene, y cuáles debe devolver?

## Dos miradas del mismo hecho

Cuando la línea 2 termina un lote, ocurren dos cosas. Para producción son 960 unidades, con 14 kilos de merma y una parada de cuarenta minutos. Para contabilidad es un ingreso de producto terminado y un consumo de materia prima. El mismo hecho, con distinto nivel de detalle. Por eso pueden vivir en dos sistemas, siempre que el dato pase de uno a otro sin que nadie lo copie.

## Qué dato manda dónde

| Dato | Dónde nace | Hacia dónde va |
|---|---|---|
| Código y nombre del producto | Sistema administrativo | Producción |
| Lista de materiales y rutas | Producción | No necesita salir |
| Consumo real de insumos | Producción | Inventario y contabilidad |
| Producto terminado | Producción | Inventario y ventas |
| Horas de máquina y personas | Producción | Costos |
| Precio de compra | Sistema administrativo | Costos |

La segunda columna es la más importante. Si un código se puede crear en ambos lados, en seis meses tendrás el mismo producto con dos nombres.

## Cómo elegir, en este orden

1. **Primero la planta.** ¿Un supervisor puede registrar una orden en menos de un minuto, con guantes y ruido?
2. **Después la conexión.** ¿Cómo entrega y recibe datos? Pide la documentación y muéstrasela a quien administra tu contabilidad.
3. **Luego los reportes.** Casi todos los programas tienen buenos gráficos. Pocos tienen buenos datos.
4. **Al final, el precio.** Con las conexiones incluidas en la comparación.

## La prueba que sugerimos

Elige un producto y una semana. Que el proveedor cargue la receta, registre tres órdenes reales y envíe el resultado a una copia de tu sistema contable. Tu contador revisa si los asientos salen como él los haría. Si no pueden hacer esa prueba en pequeño, tampoco la harán en grande.

## Dos programas que no se hablan también cuestan

La cadena Lidl explicó que quería dejar su sistema antiguo de mercadería porque arrastraba [procesos cortados, datos maestros duplicados y vacíos de integración](https://www.computerweekly.com/news/252446965/Lidl-dumps-500m-SAP-project). Su intento de reemplazarlo por completo tampoco terminó bien. Las dos mitades de la historia son útiles: la falta de conexión es un problema real, y cambiarlo todo de una vez no es la única salida.

En una fábrica mediana, conectar suele tomar menos tiempo y asusta menos que sustituir. Y si más adelante decides cambiar la contabilidad, producción sigue funcionando.

## Señales de que sí toca cambiar todo

- El proveedor del sistema actual ya no da soporte.
- No existe forma de sacar los datos.
- Contabilidad también trabaja con hojas paralelas.

Si reconoces las tres, la conversación es otra. Si no, empieza por la [integración de sistemas](/servicios/integracion-sistemas/) entre lo que tienes y lo que falta. En [manufactura](/industrias/manufactura/) explicamos cómo se organiza ese trabajo por etapas.
