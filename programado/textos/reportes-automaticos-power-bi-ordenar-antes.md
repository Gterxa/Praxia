---
nicho: transversal
tipo: como
titulo: "Reportes automáticos en Power BI: lo que hay que ordenar antes"
seoTitulo: "Reportes automáticos en Power BI, paso a paso"
seoDescripcion: "Cómo lograr reportes automáticos en Power BI: qué ordenar en las fuentes, cómo programar la actualización, avisos cuando falla y permisos por persona."
respuesta: "Para que un reporte de Power BI se actualice solo necesitas cuatro cosas: una fuente estable en lugar de archivos sueltos, reglas de negocio escritas una vez, una actualización programada y un aviso cuando falla. Si alguien todavía descarga y pega un Excel, el reporte es bonito pero no automático."
tldr:
  - "La fuente ideal es una base o un sistema, no un archivo en un escritorio."
  - "Muestra siempre fecha y hora de los datos."
  - "Un reporte que falló y no avisa es peor que uno que no existe."
  - "Controla quién ve qué antes de compartir el enlace."
faq:
  - pregunta: "¿Cuántas veces al día se puede actualizar?"
    respuesta: "Depende del tipo de licencia y de la fuente. Revisa los límites vigentes de Microsoft y pregúntate si alguien decidirá distinto con más frecuencia."
  - pregunta: "¿Puede leer mi sistema contable local?"
    respuesta: "Sí, mediante un componente que conecta tu red con la nube. Alguien debe mantener ese equipo encendido y actualizado."
  - pregunta: "¿Se puede enviar por correo o WhatsApp?"
    respuesta: "Por correo existen suscripciones. Para WhatsApp hace falta una conexión adicional, y conviene enviar un resumen con enlace."
fecha: 2027-02-24
portadaAlt: "Mujer explicando un gráfico en una pantalla"
fuentes:
  - titulo: "Cómo una hoja de cálculo dejó fuera 15,841 resultados en Inglaterra"
    fuente: "The Guardian"
    url: "https://www.theguardian.com/politics/2020/oct/05/how-excel-may-have-caused-loss-of-16000-covid-tests-in-england"
---

Todos los lunes a las 7:20, Diego descarga cuatro archivos, borra dos filas, cambia una coma y presiona «actualizar». El gerente cree que el reporte es automático. Diego tiene vacaciones en febrero.

## ¿Qué tan automático es el tuyo?

| Nivel | Cómo se ve |
|---|---|
| 0 | Alguien arma el reporte cada vez |
| 1 | Alguien pega datos y el gráfico cambia |
| 2 | Lee archivos de una carpeta |
| 3 | Lee sistemas, con horario |
| 4 | Además avisa si algo falla y prueba los datos |

La mayoría está en el 1 creyendo estar en el 3. El salto grande de tranquilidad es del 3 al 4.

## Ordenar las fuentes

Por cada dato del reporte, escribe de dónde sale. Si la respuesta es «de un Excel de Mónica», pregunta de dónde lo saca Mónica. Sigue hasta llegar a un sistema. Conéctate ahí.

Los archivos que no se puedan evitar deben tener formato fijo, una carpeta única y un responsable. Un cambio de nombre en una columna detiene todo.

## Limpiar en un solo lugar

Diego borra dos filas porque son pedidos de prueba. Esa regla vive en su cabeza. Llévala al paso de carga: «excluir pedidos del cliente 0000». Haz lo mismo con cada corrección manual. Al terminar tendrás una lista de reglas que cualquiera puede leer.

## Programar y vigilar

1. Horario: antes de que alguien lo necesite, con margen.
2. Comprobación: filas de ayer contra promedio, totales contra el sistema.
3. Aviso: a dos personas si falla o si algo se ve raro.
4. Sello visible: «Datos al 14 de mayo, 6:10».
5. Plan: qué se usa si hoy no hay datos.

Lo segundo es lo que faltó cuando [miles de casos no llegaron a los reportes sanitarios ingleses](https://www.theguardian.com/politics/2020/oct/05/how-excel-may-have-caused-loss-of-16000-covid-tests-in-england). El proceso terminó «bien». Nadie comparó contra lo esperado.

## Quién ve qué

Un reporte con ventas por vendedor puede mostrar comisiones. Uno de personal, sueldos. Define permisos por rol y evita enlaces públicos. Revisa la lista cuando alguien cambia de puesto.

## De veinte reportes a cinco

Mira cuántas personas abrieron cada uno el último mes. Los que tienen cero o una visita se retiran. Mantener reportes cuesta: cada cambio en los sistemas obliga a corregirlos todos.

## Plan de cuatro semanas

- **Semana 1:** inventario, uso real y retiro de sobrantes.
- **Semana 2:** fuentes y reglas del reporte principal.
- **Semana 3:** actualización, pruebas y avisos.
- **Semana 4:** comparación con el manual y despedida del archivo.

En febrero, Diego se va de vacaciones y nadie lo llama.

Llevar un reporte del nivel 1 al 4 es una [automatización de back office](/servicios/automatizacion-back-office/) pequeña y agradecida. El artículo sobre dashboards gerenciales explica cómo elegir los indicadores; lo encuentras junto a otros en [empresas medianas y grandes](/empresas-medianas-y-grandes/).
