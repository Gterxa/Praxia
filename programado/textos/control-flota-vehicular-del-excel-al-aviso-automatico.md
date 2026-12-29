---
nicho: logistica
tipo: como
titulo: "Control de flota vehicular: del Excel a un sistema que avisa solo"
seoTitulo: "Control de flota vehicular: del Excel al aviso automático"
seoDescripcion: "Cómo pasar el control de flota vehicular de un Excel que alguien actualiza a un registro que avisa solo vencimientos, mantenimientos, multas y unidades paradas."
respuesta: "El control de flota vehicular funciona cuando el sistema avisa antes de que ocurra el problema: un documento por vencer, un servicio que toca, una unidad parada sin motivo. El Excel guarda esos datos, pero no llama a nadie; por eso los vencimientos se descubren tarde."
tldr:
  - "Un Excel de flota falla por silencio: tiene la fecha, pero nadie la mira el día que importa."
  - "Cada alerta necesita un responsable y un plazo; sin eso se vuelve ruido."
  - "Empieza por cuatro datos: documentos, kilometraje, mantenimiento y estado de la unidad."
  - "Para una flota mediana, el paso clave es dejar de recopilar y empezar a decidir con lo que avisa el sistema."
faq:
  - pregunta: "¿Puedo seguir usando mi Excel como base?"
    respuesta: "Sí, sirve para la carga inicial. Lo que cambia es que después el dato se registra una vez, en el sistema, y el Excel queda como descarga."
  - pregunta: "¿Quién debe recibir las alertas?"
    respuesta: "Primero el responsable directo; si no actúa en el plazo, su jefe. Enviarlas a todos desde el inicio hace que nadie las lea."
  - pregunta: "¿El GPS no hace ya este control?"
    respuesta: "El GPS dice dónde está la unidad. No sabe si su seguro vence el jueves ni si el taller la recibió."
fecha: 2027-02-19
portadaAlt: "Dos furgonetas blancas estacionadas"
fuentes:
  - titulo: "Cómo una hoja de cálculo dejó fuera 15,841 resultados en Inglaterra"
    fuente: "The Guardian"
    url: "https://www.theguardian.com/politics/2020/oct/05/how-excel-may-have-caused-loss-of-16000-covid-tests-in-england"
---

La revisión técnica de una camioneta venció un martes. El dato estaba en la celda F48 del Excel, correcto y a la vista de cualquiera que lo hubiera abierto. Nadie lo abrió. Ese es el límite de llevar una flota en una hoja de cálculo: la información existe, pero no se mueve.

## Por qué el Excel se queda corto

Una hoja funciona bien con seis unidades y una persona ordenada. Con cuarenta unidades, dos sedes y tres personas editando, aparecen las copias («flota final 2», «flota final ok») y nadie sabe cuál manda.

El riesgo no es exclusivo de empresas chicas. En Inglaterra, el sistema de salud [dejó fuera miles de resultados de pruebas](https://www.theguardian.com/politics/2020/oct/05/how-excel-may-have-caused-loss-of-16000-covid-tests-in-england) porque los archivos de Excel que usaba para pasarlos llegaron a su límite de filas y el resto no se cargó. El archivo no avisó. Una flota pierde menos en cada descuido, pero el mecanismo es el mismo: la hoja falla en silencio.

## Los cuatro registros que sostienen todo

| Registro | Dato mínimo | Aviso que debería salir solo |
|---|---|---|
| Documentos | Tipo, número y vencimiento | 30, 15 y 5 días antes |
| Uso | Kilometraje u horas, tomado del GPS o del chofer | Cuando se acerca el servicio |
| Mantenimiento | Qué se hizo, dónde y cuándo | Si la unidad lleva más días de lo previsto en taller |
| Estado | Operativa, en taller, parada, asignada | Si una unidad operativa pasa días sin viajes |

Con estos cuatro ya puedes responder la pregunta que más se hace en una reunión de operaciones: ¿con cuántas unidades cuento mañana?

## Una alerta sin dueño no sirve

El error típico al dejar el Excel es encender todos los avisos para todos. En dos semanas la gente los silencia. Lo que da resultado es una regla corta por alerta:

- **Quién la recibe.** Una persona, no un grupo.
- **Qué debe hacer.** Renovar, programar taller, explicar.
- **En cuánto tiempo.** Y qué pasa si no responde: sube a su jefe.
- **Cómo se cierra.** Con la foto del documento nuevo o la orden del taller.

## El cambio en tres semanas

En la primera se limpia el Excel: una fila por unidad, placas sin duplicar, fechas completas. En la segunda se carga y se definen responsables. En la tercera conviven los dos, y el equipo compara. Si el sistema avisa algo que el Excel no mostró a tiempo, la discusión sobre cuál usar se termina sola.

Después recién tiene sentido sumar combustible, llantas, multas y costo por unidad. Intentar todo desde el primer día es la forma más común de abandonar el proyecto.

## Qué gana gerencia

Deja de pedir reportes. Entra y ve unidades disponibles, vencimientos del mes y las que más tiempo pasaron en el taller. Con esa vista se decide si conviene reparar, reemplazar o contratar una unidad de tercero.

Este paso del archivo al aviso es lo que llamamos [automatización de back office](/servicios/automatizacion-back-office/): se construye alrededor de tus reglas y se conecta con el GPS que ya tienes. Si manejas flota propia y contratada, mira también qué trabajamos en [logística](/industrias/logistica/).
