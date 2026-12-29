---
nicho: grupos-empresas
tipo: guia
titulo: "Dashboard gerencial en Power BI: por qué falla si los datos no conversan"
seoTitulo: "Dashboard gerencial en Power BI: por qué falla"
seoDescripcion: "Por qué un dashboard gerencial en Power BI falla cuando los datos no conversan: seis síntomas, su causa real y cómo preparar la base antes de rehacer los gráficos."
respuesta: "Un dashboard en Power BI falla casi siempre por lo que hay debajo: clientes con tres nombres, fechas distintas, reglas escondidas en fórmulas y archivos que alguien debe subir. Rehacer los gráficos no lo arregla. Hay que unir fuentes, definir cada dato una vez y automatizar la actualización."
tldr:
  - "Si dos reportes dan ventas distintas, el problema está antes del gráfico."
  - "Las reglas de negocio deben vivir en la base, no en cada archivo."
  - "Un reporte que depende de que alguien suba un Excel no está automatizado."
  - "Mide cuántas personas lo abren cada semana."
faq:
  - pregunta: "¿Debo cambiar Power BI por otra herramienta?"
    respuesta: "Casi nunca es la solución. Otra herramienta con los mismos datos mostrará las mismas contradicciones."
  - pregunta: "¿Necesito un almacén de datos?"
    respuesta: "Con más de dos o tres fuentes, un lugar intermedio donde se limpian y unen ayuda mucho. Puede ser sencillo."
  - pregunta: "¿Quién debe ser dueño de las definiciones?"
    respuesta: "El área que usa el dato, con control de gestión como árbitro. Sistemas implementa, no decide qué es una venta."
fecha: 2027-03-20
portadaAlt: "Laptop con gráficos en la pantalla"
fuentes:
  - titulo: "Cómo una hoja de cálculo dejó fuera 15,841 resultados en Inglaterra"
    fuente: "The Guardian"
    url: "https://www.theguardian.com/politics/2020/oct/05/how-excel-may-have-caused-loss-of-16000-covid-tests-in-england"
---

El gerente comercial abre su dashboard: ventas de marzo, 1,240. El financiero abre el suyo: 1,187. Los dos están hechos en Power BI, los dos son correctos y los dos se dejaron de usar en abril. El Excel de siempre volvió a la reunión.

## Seis síntomas y su causa

| Síntoma | Causa probable |
|---|---|
| Dos reportes, dos cifras | Una regla distinta: con o sin notas de crédito |
| Un cliente aparece tres veces | No hay código común entre sistemas |
| Los lunes está desactualizado | Un archivo que alguien sube a mano |
| Tarda dos minutos en abrir | Carga todo en vez de lo necesario |
| Nadie sabe qué significa un indicador | Falta la definición visible |
| Solo lo entiende quien lo hizo | Lógica escondida en fórmulas |

Ninguna causa se resuelve cambiando colores.

## El orden correcto

**Fuentes.** ¿De qué sistemas sale cada dato? ¿Cuál manda si hay dos?

**Llaves.** Un código único de cliente, producto, empresa y sede.

**Reglas.** «Venta» es factura emitida menos notas de crédito, sin IGV, por fecha de emisión. Se programa una sola vez.

**Calidad.** Cada noche, comprobaciones: filas recibidas, totales, vacíos. Si algo falla, se avisa y el reporte muestra «datos de ayer».

**Modelo y gráficos.** Al final, y suelen salir rápido.

El 70 % del esfuerzo está en los primeros cuatro. Si una propuesta dedica una semana a los datos y cinco a los gráficos, invierte el orden.

## Un aviso valioso

Construir sobre archivos sueltos tiene un peligro silencioso. En 2020, en Inglaterra, miles de casos de COVID se perdieron entre laboratorios y reporte porque [un formato de Excel llegó a su límite](https://www.theguardian.com/politics/2020/oct/05/how-excel-may-have-caused-loss-of-16000-covid-tests-in-england). El tablero siguió mostrando un número. Por eso la comprobación de filas importa: un reporte que admite «hoy no estoy completo» merece más confianza.

## Tres preguntas para el reporte actual

1. ¿Qué decisión tomaste la semana pasada gracias a él?
2. Si la persona que lo hizo se va, ¿quién lo mantiene?
3. ¿Puedes ir desde el total hasta la factura?

Si las tres respuestas incomodan, conviene detener nuevos reportes durante un mes y arreglar la base.

## Un plan de seis semanas

- **1 y 2:** elegir un tema, ventas por ejemplo. Mapear fuentes y escribir reglas.
- **3 y 4:** conectar, unir códigos, comprobar contra contabilidad.
- **5:** una página con cinco indicadores.
- **6:** retirar los reportes antiguos del mismo tema.

La semana seis es importante. Mientras convivan, la gente seguirá usando el viejo.

Conectar los sistemas de varias empresas y dejar una sola versión de cada dato es [integración de sistemas](/servicios/integracion-sistemas/). Power BI sigue siendo la ventana. Encuentra ejemplos de indicadores y reportes en [grupos de empresas](/industrias/grupos-empresas/).
