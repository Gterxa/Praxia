---
nicho: "clinicas"
proceso: "seguimiento"
tipo: "intencion"
titulo: "Seguimiento de pacientes por WhatsApp que los hace volver"
seoTitulo: "Cómo funciona el seguimiento de pacientes por WhatsApp"
seoDescripcion: "Cómo funciona un sistema de seguimiento de pacientes por WhatsApp: controles, tratamientos por sesiones y post procedimiento, sin escribir uno por uno."
respuesta: "Un sistema de seguimiento de pacientes por WhatsApp guarda la fecha del próximo control desde la consulta y le escribe al paciente cuando se acerca, con horarios para reservar. También acompaña los tratamientos por sesiones y pregunta cómo sigue después de un procedimiento, pasando a una persona cualquier molestia."
tldr:
  - "La fecha del próximo control se registra en la consulta y el aviso sale solo cuando toca."
  - "En tratamientos por sesiones, el paciente recibe la siguiente cita antes de terminar la actual."
  - "Después de un procedimiento, una pregunta simple detecta a tiempo al paciente que no está bien."
  - "Coordinación ve la lista de quién no respondió y decide a quién llamar."
  - "Con muchos pacientes en control, el sistema envía las preguntas del médico y muestra primero lo urgente."
conversacion:
  negocio: "Centro de Fertilidad y Ginecología Aurora"
  mensajes:
    - de: "negocio"
      texto: "Hola Lucía, se cumple un año de tu último control ginecológico con la doctora Medina. ¿Te ayudo a reservar el de este año?"
      hora: "10:30"
    - de: "cliente"
      texto: "uy verdad, ya pasó un año. sí, tienen algo en la tarde?"
      hora: "12:05"
    - de: "negocio"
      texto: "La doctora Medina tiene el martes 5:00 pm y el jueves 6:20 pm. ¿Cuál te acomoda?"
      hora: "12:05"
    - de: "cliente"
      texto: "jueves"
      hora: "12:06"
    - de: "negocio"
      texto: "Listo, jueves 6:20 pm. Te mando el recordatorio el día anterior."
      hora: "12:06"
faq:
  - pregunta: "¿Qué pacientes entran al seguimiento?"
    respuesta: "Los que tu equipo marca en la consulta: control periódico, tratamiento por sesiones o post procedimiento. No se escribe a toda la base de pacientes sin criterio."
  - pregunta: "¿Se puede usar para campañas de promociones?"
    respuesta: "Se puede, pero no conviene mezclarlo. El seguimiento funciona porque el paciente reconoce que el mensaje es útil para él. Las promociones van por otro lado y con su permiso."
  - pregunta: "¿Qué pasa si el paciente ya se atiende en otra clínica?"
    respuesta: "Lo dice, se le agradece y se le deja de escribir. Esa respuesta también sirve: te muestra por qué se van los pacientes."
  - pregunta: "¿Necesito un sistema nuevo?"
    respuesta: "No necesariamente. Si tu agenda o tu sistema médico guarda la fecha del próximo control, se lee de ahí. Si no, se registra en un lugar simple que tu equipo ya usa."
fecha: 2026-11-10
actualizado: 2026-12-28
portadaAlt: "Hombre leyendo su celular en el desayuno"
fuentes:
  - titulo: "Mensajes automáticos después del alta hospitalaria"
    fuente: "JAMA Network Open"
    url: "https://doi.org/10.1001/jamanetworkopen.2022.38293"
---

## El paciente que no vuelve no se fue: se olvidó

Una clínica invierte mucho en conseguir un paciente nuevo: publicidad, convenios, el tiempo de la primera consulta. Después, ese mismo paciente necesita volver para un control, una segunda sesión o un chequeo anual. Y en muchas clínicas, nadie le recuerda.

No es mala atención. Es que el seguimiento depende de que alguien revise fichas, arme una lista y escriba uno por uno. Ese trabajo siempre pierde contra el paciente que está en el mostrador.

## Los tres seguimientos que se automatizan

| Tipo | Cuándo se dispara | Qué recibe el paciente |
|---|---|---|
| Control periódico | Se acerca la fecha que indicó el profesional | Aviso con horarios para reservar |
| Tratamiento por sesiones | Termina una sesión sin la siguiente agendada | Propuesta de la próxima cita |
| Post procedimiento | Al día siguiente, o cuando indique el médico | Pregunta simple sobre cómo sigue |

En el tercero está el cuidado más importante: si el paciente responde que tiene dolor, sangrado, fiebre o cualquier cosa fuera de lo normal, la conversación no se queda con la automatización. Pasa de inmediato a una persona de tu equipo, que decide qué hacer.

## Cómo se registra el próximo paso

Todo empieza en la consulta. El profesional ya dice «nos vemos en seis meses» o «son ocho sesiones». La diferencia es que eso quede anotado en un lugar que el sistema pueda leer: un campo en la agenda, una etiqueta en la ficha o una lista simple.

Si tu clínica no tiene esa costumbre, el primer paso del proyecto es ese, no la tecnología. Es una pregunta de un minuto al final de cada consulta.

## Qué mirar para saber si funciona

- **Controles reservados después del aviso:** te dice cuántos pacientes volvieron que antes no volvían.
- **Tratamientos completados:** los que llegan a la última sesión.
- **Respuestas que pasaron a una persona:** muestran que el filtro de seguridad está funcionando.

## Cómo encaja con lo demás

El seguimiento usa la misma agenda que los recordatorios y el mismo WhatsApp que la atención. Por eso conviene pensarlo junto.

## Cómo suena un buen mensaje, y cómo suena uno malo

El mensaje malo es el que podría haberle llegado a cualquiera: «Estimado paciente, le recordamos que es importante realizar sus controles periódicos. Contáctenos para más información». Nadie responde eso, porque no dice nada concreto ni ofrece un paso fácil.

El mensaje bueno nombra al paciente, al profesional y al control, y ofrece horarios: «Hola Lucía, se cumple un año de tu control con la doctora Medina, ¿te ayudo a reservar el de este año?». Se lee en dos segundos, se entiende sin pensar y se contesta con una palabra. Esa diferencia, multiplicada por cientos de pacientes, es la diferencia entre un seguimiento que llena la agenda y uno que nadie lee.

También importa la frecuencia. Un aviso cuando toca y, si no hay respuesta, un segundo mensaje más adelante. Después, el paciente pasa a la lista de coordinación. Escribirle cada semana a quien no responde solo consigue que bloquee el número de la clínica, y entonces se pierden también los recordatorios de citas.

## Lo que necesitas antes de empezar

- Una forma de registrar en cada consulta cuándo debe volver el paciente.
- Las reglas de qué tipo de paciente entra a cada seguimiento.
- Los textos de los mensajes, aprobados por el área médica cuando mencionan algo clínico.
- Una persona de coordinación que reciba las respuestas que necesitan atención.
- El permiso del paciente para escribirle por WhatsApp, pedido al registrarlo.

Con esas cinco cosas, el seguimiento se arma en poco tiempo y empieza a mostrar resultados apenas llegan las primeras fechas de control.

## El seguimiento cuando el paciente pasa por varias especialidades

Un mismo paciente puede tener un control con cardiología, una serie de fisioterapia y un examen anual pendiente. Si cada área lleva su lista, recibirá avisos desordenados o ninguno. Un plan único por paciente, con la fecha, el área responsable y el motivo indicado por el profesional, permite agrupar citas en un mismo día. La gerencia ve cuántos controles indicados se cumplen y en qué especialidad se pierden más.

## Treinta días de mensajes, medidos

El programa de Pensilvania escribía a los pacientes [con menor frecuencia a medida que pasaban los 30 días desde el alta](https://doi.org/10.1001/jamanetworkopen.2022.38293), y derivaba al consultorio lo que lo necesitaba. Los resultados fueron buenos, en un solo sistema de salud. En una clínica mediana, el médico define el calendario y las preguntas, y el sistema las envía, ordena las respuestas y muestra primero a quien no se siente bien.

Lee también [cómo reactivar pacientes inactivos](/blog/como-reactivar-pacientes-inactivos). El alcance de este trabajo está en la página para [clínicas privadas](/industrias/clinicas/) y en la de [CRM a medida](/servicios/crm-medida/).
