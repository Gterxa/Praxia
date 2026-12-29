---
nicho: transversal
tipo: como
titulo: "Migrar datos de Excel a una base de datos sin perder información"
seoTitulo: "Migrar datos de Excel a SQL sin perder información"
seoDescripcion: "Cómo migrar datos de Excel a SQL en una empresa: limpiar, definir reglas, ensayar la carga y verificar con conteos y totales antes de dejar el archivo anterior."
respuesta: "Para pasar de Excel a una base de datos, primero limpia y define qué significa cada columna, después haz una carga de ensayo y comprueba que coincidan filas, sumas y casos elegidos al azar. Solo entonces se congela el Excel. La carga toma minutos; la limpieza, casi todo el proyecto."
tldr:
  - "Un dato por celda y un solo formato de fecha antes de mover nada."
  - "Define qué identifica a cada cliente y producto."
  - "Verifica con conteos, totales y veinte casos al azar."
  - "Pon fecha para que el Excel quede solo de lectura."
faq:
  - pregunta: "¿Qué es SQL en este contexto?"
    respuesta: "Es el lenguaje de las bases de datos. Pasar a SQL quiere decir guardar la información en una base que muchos usan a la vez, con reglas, en lugar de un archivo."
  - pregunta: "¿Podré seguir usando Excel?"
    respuesta: "Sí, para analizar. Puede leer de la base. Lo que cambia es que el archivo deja de ser la fuente."
  - pregunta: "¿Cuánta historia debo migrar?"
    respuesta: "Lo que uses para operar y lo que la norma te pida conservar. El resto puede quedar archivado y consultable."
fecha: 2027-02-17
portadaAlt: "Persona comparando una hoja impresa con su laptop"
fuentes:
  - titulo: "Cómo una hoja de cálculo dejó fuera 15,841 resultados en Inglaterra"
    fuente: "The Guardian"
    url: "https://www.theguardian.com/politics/2020/oct/05/how-excel-may-have-caused-loss-of-16000-covid-tests-in-england"
---

El archivo tiene 84,000 filas y 61 columnas. Cuatro se llaman «Observaciones». Un cliente aparece como «Dist. Norte», «Distribuidora Norte SAC» y «norte (Juan)». En la columna de fechas hay una que dice «pendiente». Todo eso funcionaba, porque Milagros sabía leerlo.

## Limpiar

1. **Quita lo que no es dato:** colores con significado, celdas combinadas, notas al margen. Si el amarillo quería decir «moroso», crea una columna.
2. **Un dato por celda.** «Lima / Ate / 2 pisos» son tres.
3. **Formato único** de fechas, monedas, unidades y documentos.
4. **Une duplicados.** El RUC ayuda con empresas.
5. **Decide los vacíos.** ¿Falta, no aplica o es cero?

Guarda el original intacto y trabaja en una copia.

## Definir

| Columna | Significado | Regla | Dueño |
|---|---|---|---|
| Cliente | RUC o DNI | Obligatorio, no se repite | Ventas |
| Límite de crédito | Monto en soles | Mayor o igual a 0 | Finanzas |
| Estado | Activo, suspendido, cerrado | Lista cerrada | Cobranza |

Esta tabla vale más que el archivo. Con ella, la base rechaza la próxima fecha «pendiente».

## Ensayar y comprobar

Carga en una base de prueba. Luego verifica:

- **Conteo:** 84,000 filas entraron, 83,412 quedaron, 588 rechazadas con motivo.
- **Totales:** la suma de saldos coincide al céntimo.
- **Muestra:** veinte clientes al azar, columna por columna.
- **Extremos:** el más antiguo, el más grande, el de saldo negativo.

El conteo parece obvio. En 2020, en Inglaterra, casi 16,000 casos de COVID [quedaron fuera de los reportes porque un formato de Excel no admitía más filas](https://www.theguardian.com/politics/2020/oct/05/how-excel-may-have-caused-loss-of-16000-covid-tests-in-england). No se corrompió nada. Simplemente nadie comparó cuántas entraron con cuántas salieron.

## El día del cambio

1. Avisa con una semana.
2. El viernes, el Excel pasa a solo lectura.
3. Última carga y verificación el sábado.
4. El lunes se trabaja en el sistema.
5. Durante dos semanas, alguien resuelve dudas al lado del equipo.

No permitas escribir en ambos. A los tres días serán distintos y volverás a empezar.

## ¿Vale la pena?

Sí, cuando más de tres personas editan el archivo, tarda en abrir, contiene datos personales o alimenta decisiones diarias. Si lo usa una persona, una vez al mes, déjalo donde está y hazle una copia.

La base sola no resuelve: necesita una pantalla para que la gente registre y consulte. Muchas veces conviene llevar los datos hacia un sistema que ya tienes, mediante [integración de sistemas](/servicios/integracion-sistemas/), en vez de crear otro lugar. Mira otros pasos previos en [empresas medianas y grandes](/empresas-medianas-y-grandes/).
