---
nicho: logistica
tipo: como
titulo: "Liquidación de gastos de viaje de choferes sin perseguir comprobantes"
seoTitulo: "Liquidación de gastos de viaje de choferes sin perseguir"
seoDescripcion: "Cómo ordenar la liquidación de gastos de viaje de choferes: topes por ruta, foto del comprobante en el momento y cierre sin perseguir papeles."
respuesta: "La liquidación de gastos de viaje deja de atrasarse cuando el comprobante se registra en el momento del gasto y no al volver. El chofer manda la foto desde el celular, el sistema la asigna al viaje y compara con el tope de esa ruta; administración revisa solo lo que se sale."
tldr:
  - "El papel se pierde entre el peaje y la oficina; por eso se registra en el momento y no al regreso."
  - "Define topes por ruta y por tipo de gasto antes de automatizar."
  - "Separa lo que tiene comprobante válido de lo que no; contabilidad lo necesita así."
  - "Un viaje sin liquidar es un viaje cuyo margen no conoces."
faq:
  - pregunta: "¿Qué hago con los gastos sin comprobante?"
    respuesta: "Regístralos aparte, con motivo y un tope bajo. Así pagas lo justo al chofer y contabilidad sabe qué no puede usar como sustento tributario."
  - pregunta: "¿Y si el chofer no maneja bien el celular?"
    respuesta: "El registro debe pedir una foto y un botón. Si exige llenar un formulario, está mal diseñado."
  - pregunta: "¿Se puede liquidar el mismo día?"
    respuesta: "Sí, si los gastos se registraron en ruta. Al llegar solo queda revisar el saldo entre lo entregado y lo gastado."
fecha: 2027-02-26
portadaAlt: "Persona sumando comprobantes con una calculadora"
fuentes:
  - titulo: "Automatización de tareas de oficina en Telefónica O2"
    fuente: "London School of Economics"
    url: "https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf"
---

El chofer entrega un sobre con once papeles. Dos están borrosos, uno es de otro viaje y falta el del lavado. Administración separa, suma, pregunta y vuelve a sumar. Tres días después sale un saldo que el chofer discute. Ese sobre se repite por cada viaje de la semana.

## El problema es el momento, no la persona

La mayoría de rendiciones se atrasa porque el registro se hace al final, cuando ya nadie recuerda por qué se pagó ese estacionamiento. Llevar el registro al instante del gasto resuelve casi todo: la foto sale nítida, el motivo está fresco y el viaje es el que está en curso.

## Las reglas que tienes que definir antes

| Tipo de gasto | Tope | Comprobante | Quién aprueba el exceso |
|---|---|---|---|
| Peajes | Según la ruta | Boleta o factura | Nadie, si calza con la ruta |
| Alimentación | Por día de viaje | Boleta o factura | Jefe de flota |
| Combustible | Según rendimiento de la unidad | Factura con placa | Jefe de flota |
| Reparación menor | Por evento | Factura y foto de la falla | Jefe de mantenimiento |
| Sin comprobante | Bajo y con motivo | Declaración simple | Administración |

Los topes no salen de una fórmula: revisa los últimos tres meses de cada ruta y usa lo que realmente se gastó, sin los casos raros.

## Cómo queda el recorrido de un gasto

1. El chofer paga y toma la foto del comprobante.
2. El sistema lee el RUC, la fecha y el importe, y lo cuelga del viaje activo.
3. Compara con el tope. Dentro del rango, queda aprobado.
4. Fuera del rango, le llega una pregunta al responsable, con la foto a la vista.
5. Al cerrar el viaje, el saldo ya está calculado.

Una persona de administración sigue presente, pero su trabajo cambia: deja de transcribir y pasa a decidir los casos dudosos.

## Un antecedente de lo que rinde automatizar esto

Las tareas de oficina repetitivas, con reglas claras y mucho volumen son las que mejor se prestan. En Telefónica O2 documentaron [quince procesos administrativos automatizados](https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf) que atendían cientos de miles de operaciones al mes, y en algunos el tiempo de respuesta pasó de días a minutos. Los investigadores de la London School of Economics que siguieron el caso remarcan un detalle: eligieron procesos simples y estables, y dejaron las excepciones a las personas.

Una liquidación de viajes calza en esa descripción. Tiene reglas, se repite cada semana y las excepciones se reconocen rápido.

## Lo que ganas además del tiempo

El margen por viaje aparece al cerrarlo y no a fin de mes. Eso permite ver que un cliente con buena tarifa deja poco porque su planta hace esperar ocho horas, o que una ruta perdió sentido desde que subió el peaje.

También mejora la relación con los choferes. Cobran su saldo sin discutir y saben de antemano qué se reconoce.

Este registro se puede construir como una [automatización de back office](/servicios/automatizacion-back-office/) conectada con tu contabilidad. Si además necesitas ordenar guías, flota y almacén, en [logística](/industrias/logistica/) verás cómo se une todo.
