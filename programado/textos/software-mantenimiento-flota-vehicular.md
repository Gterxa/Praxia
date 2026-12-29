---
nicho: logistica
tipo: intencion
titulo: "Software de mantenimiento de flota vehicular: que ninguna unidad salga con el servicio vencido"
seoTitulo: "Software de mantenimiento de flota vehicular: guía de compra"
seoDescripcion: "Qué debe hacer un software de mantenimiento de flota vehicular para que ninguna unidad salga con el servicio vencido: planes por uso, bloqueo, repuestos e historial."
respuesta: "Un software de mantenimiento de flota debe programar cada servicio por kilómetros, horas o fecha, lo que ocurra primero, avisar con anticipación y conversar con la programación de viajes para que una unidad vencida no se pueda asignar sin una autorización registrada."
tldr:
  - "El plan se define por unidad y por uso; un camión de sierra no se atiende igual que uno de costa."
  - "El aviso sirve si llega antes de asignar el viaje, no cuando la unidad ya salió."
  - "Guarda costo, repuesto y taller de cada servicio: ese historial decide si reparar o reemplazar."
  - "Una flota mediana gana más conectando mantenimiento con programación que comprando sensores."
faq:
  - pregunta: "¿Puedo usar los kilómetros del GPS?"
    respuesta: "Sí, y es lo recomendable. Evita depender de que alguien anote el odómetro, aunque conviene contrastarlo cada cierto tiempo."
  - pregunta: "¿Debe bloquear la unidad siempre?"
    respuesta: "Debe advertir siempre y bloquear en lo que afecta la seguridad: frenos, dirección, llantas. En lo demás, un jefe puede autorizar y queda su nombre."
  - pregunta: "¿Sirve si el taller es externo?"
    respuesta: "Sí. El taller puede recibir la orden por correo o enlace y devolver el detalle. Lo que no se negocia es que el historial quede contigo."
fecha: 2027-02-11
portadaAlt: "Mecánico revisando el motor de un camión amarillo"
fuentes:
  - titulo: "Enfoques de mantenimiento: reactivo, preventivo y predictivo"
    fuente: "Pacific Northwest National Laboratory"
    url: "https://www.pnnl.gov/projects/om-best-practices/maintenance-approaches"
---

El servicio de la unidad 12 tocaba a los 80,000 kilómetros. Hoy marca 86,400. Todos sabían, nadie la detuvo, porque siempre había un viaje más urgente. Un programa que solo avisa no resuelve esto. Hace falta uno que participe en la decisión de asignar.

## Lo mínimo que debe hacer

- **Planes por uso.** Kilómetros, horas de motor o fecha, lo que ocurra primero.
- **Aviso anticipado.** Con margen para acomodar el viaje, no el mismo día.
- **Conexión con programación.** Al asignar una unidad, aparece su estado.
- **Orden de trabajo.** Qué se hará, quién, con qué repuestos y cuánto tomó.
- **Historial por placa.** Costos, repuestos, fallas repetidas y días detenida.
- **Llantas aparte.** Se rotan, se reencauchan y cambian de unidad; necesitan su propia ficha.

## Reactivo, preventivo y predictivo

| Tipo | Cuándo se actúa | Dónde tiene sentido en una flota |
|---|---|---|
| Reactivo | Cuando falla | Luces, plumillas, accesorios de bajo riesgo |
| Preventivo | Por kilómetros o fecha | Aceite, filtros, frenos, llantas |
| Predictivo | Por señales de desgaste | Motor y caja en unidades de mucho recorrido |

El laboratorio PNNL, del Departamento de Energía de Estados Unidos, resume estudios según los cuales [un buen programa predictivo ahorra entre 8 % y 12 % frente a uno solo preventivo](https://www.pnnl.gov/projects/om-best-practices/maintenance-approaches). Habla de instalaciones y equipos en general, no de camiones. Aun así, el orden que propone sirve: primero salir de lo reactivo, después ordenar lo preventivo y recién al final invertir en predecir.

Muchas flotas medianas compran sensores antes de tener la lista de servicios al día. Es empezar por el tercer piso.

## La regla que cambia el resultado

Cuando programación busca una unidad para mañana, el sistema debería mostrar tres grupos: disponibles, disponibles con servicio próximo y no asignables. Si alguien necesita usar una del tercer grupo, puede pedir autorización, y queda registrado quién la dio y por qué.

Ese pequeño registro cambia conductas. Autorizar una salida con frenos vencidos deja de ser una llamada rápida.

## El historial decide compras

Tras un año de datos, puedes ordenar tu flota por gasto de mantenimiento entre kilómetros recorridos. Las tres primeras de esa lista merecen una reunión: ¿se reparan, se venden, se usan solo en ruta corta? Sin historial, esa conversación se basa en quién tiene mejor memoria.

## Preguntas para cualquier proveedor

1. ¿El plan se puede copiar entre unidades iguales y ajustar por ruta?
2. ¿Recibe kilómetros de mi GPS actual?
3. ¿La persona que programa viajes ve el estado sin entrar a otro programa?
4. ¿Puedo adjuntar la factura y la foto del repuesto cambiado?
5. ¿Descargo el historial completo si dejo el servicio?

Si la tercera respuesta es no, tendrás un buen archivo de mantenimiento y las mismas salidas con servicio vencido. Esa conexión es lo que solemos desarrollar como [software e IA a medida](/servicios/software-ia-medida/) sobre el GPS y la programación que ya usas. Más sobre el rubro en [logística](/industrias/logistica/).
