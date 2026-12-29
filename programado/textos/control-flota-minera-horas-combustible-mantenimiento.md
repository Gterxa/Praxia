---
nicho: mineria
tipo: como
titulo: "Control de flota minera: horas, combustible y mantenimiento en un registro"
seoTitulo: "Control de flota minera: un registro por equipo"
seoDescripcion: "Cómo llevar el control de flota minera con un solo registro de horas, combustible, demoras y mantenimiento por equipo, y qué indicadores revisar cada semana."
respuesta: "Para controlar una flota minera basta con un registro por equipo y guardia: horómetro inicial y final, combustible, demoras con motivo y fallas. De ahí salen disponibilidad, uso, consumo por hora y la fecha del próximo mantenimiento. El problema no suele ser la fórmula, sino que cada dato vive en un cuaderno distinto."
tldr:
  - "El horómetro manda; todo lo demás se calcula sobre él."
  - "Disponible no es lo mismo que utilizado."
  - "Consumo por hora que sube es una falla que avisa."
  - "El mantenimiento se programa por horas, no por calendario."
faq:
  - pregunta: "¿Necesito sensores en cada equipo?"
    respuesta: "Ayudan, pero no son el inicio. Un registro manual confiable en el celular ya permite decidir. Agrega sensores donde el dato valga la inversión."
  - pregunta: "¿Qué hago con equipos alquilados?"
    respuesta: "Lleva el mismo registro. Es tu sustento ante el dueño para horas mínimas, fallas y descuentos."
  - pregunta: "¿Cada cuánto reviso los indicadores?"
    respuesta: "Disponibilidad, a diario. Consumo y costos por hora, cada semana."
fecha: 2027-03-23
portadaAlt: "Camión minero en un tajo abierto"
fuentes:
  - titulo: "Enfoques de mantenimiento: reactivo, preventivo y predictivo"
    fuente: "Pacific Northwest National Laboratory"
    url: "https://www.pnnl.gov/projects/om-best-practices/maintenance-approaches"
  - titulo: "Compendio ilustrativo de accidentes mortales en mediana y gran minería, 2024"
    fuente: "Osinergmin"
    url: "https://buenaventura.com/wp-content/uploads/2025/07/Osinergmin-DRC-MI-compendio-accidentes-2024.pdf"
---

Mantenimiento dice que el cargador 07 tuvo 210 horas. Combustible calcula 245. Valorización cobró 198. Los tres tienen un papel. El equipo es uno solo y trabajó una cantidad exacta de horas.

## Una línea por guardia

| Dato | Ejemplo |
|---|---|
| Equipo y operador | CF-07, R. Quispe |
| Horómetro inicial y final | 11,204 / 11,212.5 |
| Combustible | 142 galones, 11:40 |
| Demora 1 | 0.8 h, espera de volquete |
| Demora 2 | 1.2 h, falla de manguera |
| Observación | Fuga leve, foto |

La toma el operador o el jefe de guardia, con foto del horómetro. La foto acaba con la discusión de las 35 horas.

## Lo que sale de esa línea

**Disponibilidad:** horas en que el equipo pudo trabajar entre horas programadas. De 12 programadas, 1.2 en reparación: 90 %.

**Utilización:** horas trabajadas entre horas disponibles. 8.5 de 10.8: 79 %.

**Consumo:** galones por hora trabajada. 142 entre 8.5: 16.7.

Un equipo con 90 % de disponibilidad y 50 % de utilización no necesita mecánico. Necesita frente de trabajo, volquetes u operador. Confundirlos lleva a comprar repuestos para un problema de programación.

## El consumo cuenta historias

El cargador consumía 15.8. Hoy, 16.7. La próxima semana, 17.9. Puede ser el terreno, un filtro, el operador o combustible que no llega al tanque. Compara con equipos iguales en la misma labor antes de acusar a alguien.

## Mantenimiento por horas

Aviso a 50 horas del servicio, para reservar repuestos y ventana. El laboratorio PNNL describe que un programa equilibrado dedica [entre 20 y 30 % a trabajos reactivos](https://www.pnnl.gov/projects/om-best-practices/maintenance-approaches) y el resto a preventivos, predictivos y de mejora. Mide tu proporción durante un mes. Muchas flotas descubren que están al revés.

## Reunión semanal de media hora

1. Tres equipos con menor disponibilidad y su causa.
2. Tres con mayor consumo por hora frente a sus pares.
3. Demoras por motivo, en horas.
4. Servicios de la próxima semana.
5. Horas registradas contra horas valorizadas.

El quinto punto suele pagar la reunión entera.

## Seguridad

Los registros de inspección previa y las observaciones del operador no se archivan para cumplir. Osinergmin publica [análisis de accidentes mortales en mina](https://buenaventura.com/wp-content/uploads/2025/07/Osinergmin-DRC-MI-compendio-accidentes-2024.pdf) donde se describen las causas de cada evento. Un reporte de frenos con foto debe detener el equipo, no esperar al cierre.

## Comenzar

Cinco equipos críticos, un formato, dos semanas. Compara el nuevo registro con los tres antiguos. Cuando todos acepten una sola cifra de horas, suma el resto.

Recoger la línea en el celular, calcular y repartir a mantenimiento, costos y valorización es una [automatización de back office](/servicios/automatizacion-back-office/). Conoce cómo se une a guardias y documentos en [minería](/industrias/mineria/).
