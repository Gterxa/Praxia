---
nicho: logistica
tipo: como
titulo: "Control de combustible de flota: cómo cruzar vales, kilómetros y rutas"
seoTitulo: "Control de combustible de flota: vales, kilómetros y rutas"
seoDescripcion: "Cómo cruzar vales de combustible, kilometraje y rutas para detectar consumos raros en una flota mediana, sin acusar a nadie antes de revisar carga, vía y motor."
respuesta: "Para controlar el combustible de una flota cruza tres datos por cada carga: litros o galones del comprobante, kilómetros recorridos desde la carga anterior y ruta hecha. El rendimiento de cada unidad se compara contra su propio historial, no contra el promedio de la flota."
tldr:
  - "Un vale solo dice cuánto se cargó; el control empieza al cruzarlo con kilómetros y ruta."
  - "Cada unidad se compara consigo misma, en rutas parecidas y con carga parecida."
  - "Un consumo raro es una pregunta y no una acusación: puede ser robo, pero también un inyector o una ruta de subida."
  - "Con el cruce automático, una flota mediana revisa solo las excepciones de la semana."
faq:
  - pregunta: "¿Qué hago si el odómetro está malogrado?"
    respuesta: "Usa los kilómetros del GPS mientras lo reparas y márcalo como pendiente. Una unidad sin kilometraje confiable queda fuera de todo control."
  - pregunta: "¿Cada cuánto se revisa?"
    respuesta: "Las excepciones, cada semana. El rendimiento promedio por unidad y por ruta, una vez al mes."
  - pregunta: "¿Hace falta un sensor en el tanque?"
    respuesta: "No para empezar. El cruce de comprobante, kilómetros y ruta ya muestra los casos grandes. El sensor se evalúa después, en las unidades con más dudas."
fecha: 2027-02-24
portadaAlt: "Camiones estacionados en un terreno amplio"
fuentes:
  - titulo: "ORION: cómo adoptó UPS su programa de rutas"
    fuente: "BSR"
    url: "https://www.bsr.org/en/case-studies/center-for-technology-and-sustainability-orion-technology-ups"
---

El combustible suele ser de lo que más gasta una flota y de lo que peor se explica. Llega el resumen del grifo, contabilidad lo registra y alguien dice que «este mes subió». ¿Subió porque hubo más viajes, porque cambió la ruta o porque hay galones que no terminaron en el tanque? Con el vale solo, no hay forma de saberlo.

## Los tres datos que se cruzan

- **La carga.** Fecha, hora, unidad, cantidad y foto del comprobante.
- **El recorrido.** Kilómetros desde la carga anterior, del odómetro o del GPS.
- **La ruta.** Origen, destino y si iba cargado o vacío.

Dividir los kilómetros entre los galones da el rendimiento de ese tramo. El número suelto dice poco. Comparado con los últimos diez tramos de la misma unidad en rutas parecidas, dice bastante.

## Un ejemplo con números redondos

| Unidad | Ruta | Kilómetros | Galones | Km por galón | Su promedio en esa ruta |
|---|---|---|---|---|---|
| T-01 | Costa, cargado | 480 | 40 | 12 | 12.2 |
| T-02 | Costa, cargado | 480 | 52 | 9.2 | 11.8 |
| T-03 | Sierra, cargado | 300 | 42 | 7.1 | 7.3 |

La unidad con el peor rendimiento es la T-03, pero está dentro de lo suyo: subió a la sierra. La que hay que mirar es la T-02, que gastó una quinta parte más de lo que acostumbra. Un promedio general habría señalado a la equivocada.

## Primero descarta lo mecánico y la vía

Antes de hablar con el chofer, revisa cuatro cosas: presión de llantas, filtros e inyectores, tiempo detenido con el motor encendido y desvíos de ruta. Si las cuatro están bien y la diferencia se repite, recién ahí hay una conversación pendiente. Este orden cuida el ambiente de trabajo y evita acusar a alguien por una falla del motor.

## La ruta también consume

Una parte del combustible se va en kilómetros que no hacían falta. El caso de UPS lo muestra en grande: su programa de rutas redujo [entre seis y ocho millas diarias por ruta](https://www.bsr.org/en/case-studies/center-for-technology-and-sustainability-orion-technology-ups), y la empresa explicó que recortar una sola milla por chofer al día ya le representaba un ahorro importante al año. En una flota de treinta unidades la cuenta se hace igual: kilómetros evitados por día, por unidad, por días de trabajo.

## Cómo se automatiza sin complicar al chofer

1. El chofer manda la foto del comprobante por el celular al terminar de cargar.
2. El sistema lee fecha, cantidad y placa, y toma los kilómetros del GPS.
3. Calcula el rendimiento y lo compara con el historial de esa unidad.
4. Si está dentro de su rango, se registra y nadie hace nada más.
5. Si se sale, crea un caso para el jefe de flota con los datos a la vista.

En una semana normal, de cien cargas quizá se revisan cinco. Ese es el verdadero ahorro de tiempo.

## Qué necesitas tener antes

Placas escritas de una sola forma, odómetros que funcionen y un acuerdo con el grifo para que el comprobante lleve la placa. Con eso se puede montar el cruce como parte de una [automatización de back office](/servicios/automatizacion-back-office/) y conectarlo con la liquidación del viaje. Más ideas para el rubro, en [logística](/industrias/logistica/).
