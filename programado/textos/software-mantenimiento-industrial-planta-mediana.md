---
nicho: manufactura
tipo: intencion
titulo: "Software de mantenimiento industrial: qué debe tener para una planta mediana"
seoTitulo: "Software de mantenimiento industrial para planta mediana"
seoDescripcion: "Qué debe tener un software de mantenimiento industrial para una planta mediana: árbol de equipos, órdenes, repuestos y paradas, y qué funciones pueden esperar."
respuesta: "Para una planta mediana, un software de mantenimiento industrial debe tener cinco cosas: lista de equipos por criticidad, plan preventivo, órdenes desde el celular, repuestos con stock e historial de paradas. Sensores y predicción pueden esperar hasta que lo anterior esté en uso."
tldr:
  - "Empieza por los equipos que detienen la planta, no por el inventario completo."
  - "Si el técnico no puede cerrar su orden desde el celular, el historial quedará vacío."
  - "La parada registrada por producción y la registrada por mantenimiento deben ser la misma."
  - "Un repuesto crítico sin stock vale más que diez funciones avanzadas."
faq:
  - pregunta: "¿Cuántos equipos debo cargar al inicio?"
    respuesta: "Los que detienen una línea si fallan. En muchas plantas son entre diez y treinta. El resto se suma después."
  - pregunta: "¿Lo usan los técnicos o solo el jefe?"
    respuesta: "Los técnicos, sobre todo. Si el jefe pasa las órdenes al sistema por la noche, es el mismo papel con más pasos."
  - pregunta: "¿Me conviene uno de catálogo?"
    respuesta: "Si mantenimiento trabaja casi solo, sí. Si necesitas que hable con producción, almacén y compras, revisa primero esas conexiones."
fecha: 2027-01-19
portadaAlt: "Operaria con casco revisando una máquina"
fuentes:
  - titulo: "Enfoques de mantenimiento: reactivo, preventivo y predictivo"
    fuente: "Pacific Northwest National Laboratory"
    url: "https://www.pnnl.gov/projects/om-best-practices/maintenance-approaches"
---

La selladora se detuvo el martes a las 3:40. Mantenimiento la dejó lista a las 5:10. En el parte de producción figuran dos horas; en el cuaderno del taller, una. El motivo dice «falla eléctrica» en un lado y «sensor» en el otro. Con dos historias distintas, nadie puede decidir si comprar el repuesto o cambiar el equipo.

## Cinco piezas que sí necesitas

**1. Equipos por criticidad.** Una lista corta con tres niveles: detiene la planta, detiene una línea, no detiene nada.

**2. Plan preventivo.** Tareas por horas de uso o por fecha, con su instructivo y tiempo estimado.

**3. Órdenes desde el celular.** Foto, repuesto usado, hora de inicio y fin. Cierre en el lugar.

**4. Repuestos con stock.** Al menos los de los equipos críticos, con mínimo y proveedor.

**5. Historial de paradas.** Una sola hora de inicio y fin, compartida con producción.

## Lo que puede esperar

| Función | Cuándo tiene sentido |
|---|---|
| Sensores de vibración o temperatura | Cuando el preventivo se cumple y aún hay fallas caras |
| Predicción con IA | Con un año de historial confiable |
| Planos en 3D | Rara vez en una planta mediana |
| Indicadores avanzados | Después de seis meses de paradas bien registradas |

## Hacia dónde deberías moverte

La guía del laboratorio PNNL, del Departamento de Energía de Estados Unidos, estima que en la industria [entre 40 % y 60 % del mantenimiento sigue siendo reactivo](https://www.pnnl.gov/projects/om-best-practices/maintenance-approaches), es decir, se actúa cuando algo falla. Su recomendación es bajar esa parte hasta un rango de 20 % a 30 %. No propone eliminarla: hay equipos de bajo valor que conviene dejar trabajar hasta que fallen.

Calcula tu propio porcentaje con el último mes. Cuenta las órdenes por falla y divídelas entre el total. Si pasas de 60 %, el software que necesitas es el que te ayude a cumplir un plan sencillo. Nada más.

## Preguntas para la demostración

1. Muéstrenme a un técnico cerrando una orden con el celular. ¿Cuántos toques son?
2. ¿Cómo se entera programación de producción de que una máquina no estará disponible mañana?
3. ¿Descuenta el repuesto del almacén o hay que registrarlo dos veces?
4. ¿Qué pasa si no hay señal en el sótano o la caldera?
5. ¿Cómo descargo todo mi historial?

La segunda pregunta es la que separa una agenda de mantenimiento de una herramienta para la planta. Si producción programa la máquina el mismo día del servicio, el servicio perderá siempre.

## Un arranque realista

- **Mes 1:** equipos críticos cargados y órdenes por falla desde el celular.
- **Mes 2:** plan preventivo de esos equipos y stock de sus repuestos.
- **Mes 3:** paradas unificadas con producción y primera revisión de datos.

Después del tercer mes ya puedes responder qué equipo te costó más horas y con qué falla. Esa respuesta suele justificar sola el siguiente paso.

Desarrollamos esta clase de herramienta como [software e IA a medida](/servicios/software-ia-medida/), conectada con producción y almacén, con el código a nombre de tu empresa al pago total. Hay más sobre planta en [manufactura](/industrias/manufactura/).
