---
nicho: educacion
tipo: como
titulo: "Control de asistencia escolar por QR con aviso a los padres"
seoTitulo: "Asistencia escolar por QR con aviso a las familias"
seoDescripcion: "Cómo implementar el control de asistencia escolar por QR con aviso a los padres: ingreso rápido, avisos útiles, tardanzas y protección de datos de los estudiantes."
respuesta: "Un control por QR registra el ingreso con el carné del estudiante, compara con la lista del aula y avisa a la familia si no llegó. Funciona cuando el aviso sale dentro de la primera hora, alguien verifica los casos y se guardan solo los datos necesarios. El rostro del alumno no hace falta."
tldr:
  - "El objetivo es detectar una ausencia inesperada en minutos."
  - "Puerta y aula deben coincidir; la diferencia es la alerta."
  - "Avisa ausencias siempre; ingresos, solo a quien lo pida."
  - "Evita la biometría: hay alternativas menos invasivas."
faq:
  - pregunta: "¿Y si un alumno olvida el carné?"
    respuesta: "Se registra por nombre en un segundo punto, sin formar fila. Tres olvidos seguidos generan un aviso a casa."
  - pregunta: "¿Puede un compañero marcar por otro?"
    respuesta: "Puede intentarlo. Por eso el docente confirma en el aula. La puerta sola no alcanza."
  - pregunta: "¿Qué datos debo guardar?"
    respuesta: "Código del estudiante, fecha, hora y tipo de marca. Define cuánto tiempo y quién consulta."
fecha: 2027-02-20
portadaAlt: "Escolares llegando al colegio con mochilas"
fuentes:
  - titulo: "La autoridad sueca y el reconocimiento facial en un colegio"
    fuente: "LegalToday"
    url: "https://www.legaltoday.com/?p=54947"
  - titulo: "Ley 29733, de Protección de Datos Personales"
    fuente: "Estado peruano"
    url: "https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/243470-29733"
---

A las 8:50 una madre recibe un mensaje: «Mateo no registra ingreso hoy. ¿Está al tanto?». Mateo salió de casa a las siete. En la mayoría de los casos hay una explicación sencilla. El sistema existe para el otro caso.

## El recorrido

| Hora | Hecho | Quién |
|---|---|---|
| 7:20 a 8:00 | Lectura del carné en la puerta | Auxiliar |
| 8:05 | Pasan de ingreso a tardanza | Sistema |
| 8:15 | Docente confirma presentes en el aula | Docente |
| 8:25 | Se cruzan ambas listas | Sistema |
| 8:30 | Auxiliar revisa diferencias | Auxiliar |
| 8:45 | Aviso a familias sin justificación | Sistema |
| 9:15 | Llamada si no hay respuesta | Auxiliar |

El paso de las 8:30 evita la falsa alarma. Un mensaje equivocado asusta de verdad, y después del tercero nadie los cree.

## Tres diferencias que importan

- **Marcó en la puerta y no está en el aula.** Buscar dentro, de inmediato.
- **Está en el aula y no marcó.** Corregir; revisar el lector.
- **No está en ninguno.** Avisar a casa.

La primera es la más seria y solo se ve cruzando las dos listas.

## Por qué no usar el rostro

En Suecia, una escuela probó reconocimiento facial para registrar la asistencia de unos veintidós estudiantes. La autoridad de datos [la multó](https://www.legaltoday.com/?p=54947): consideró que había formas menos invasivas y que el consentimiento no era válido por la relación entre alumno y escuela. No es una norma peruana, pero el razonamiento es difícil de rebatir. Un carné con código resuelve lo mismo.

En el Perú rige la [Ley de Protección de Datos Personales](https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/243470-29733), con cuidados especiales para información sensible y de menores. Explica a las familias qué registras, para qué, por cuánto tiempo y a quién pueden reclamar.

## De la lista a la ayuda

El registro diario muestra patrones que un cuaderno esconde: el alumno que falta cada lunes, la sección con tardanzas tras el cambio de ruta de la movilidad, la estudiante que suma ocho faltas repartidas. Un aviso a tutoría a la tercera falta en diez días permite conversar mientras aún es fácil.

## Preparación

1. Carnés con código, sin datos visibles de más.
2. Dos lectores por puerta y una batería de respaldo.
3. Teléfonos de familias verificados. Es lo que más falla.
4. Texto del aviso revisado por dirección.
5. Una semana de prueba sin enviar mensajes.
6. Protocolo escrito para la llamada de las 9:15.

El paso cinco te dirá cuántas falsas alarmas habrías enviado. Corrige hasta que sean casi cero.

Desarrollamos este control como [software a medida](/servicios/software-ia-medida/) cuando debe convivir con la plataforma académica, la movilidad y los talleres de la tarde. Encuentra temas cercanos en [educación](/industrias/educacion/).
