---
nicho: manufactura
tipo: guia
titulo: "OEE: fórmula, ejemplo y de dónde sacar los datos sin digitarlos"
seoTitulo: "OEE: fórmula, ejemplo resuelto y de dónde sale el dato"
seoDescripcion: "La fórmula del OEE explicada con un ejemplo de un turno real, los errores que inflan el resultado y cómo obtener los datos sin que alguien los digite."
respuesta: "La fórmula del OEE multiplica tres porcentajes: disponibilidad, rendimiento y calidad. Si una máquina estuvo disponible 85 % del turno, trabajó al 90 % de su velocidad y 98 % de las piezas salieron bien, su OEE es 0.85 × 0.90 × 0.98, es decir 75 %."
tldr:
  - "OEE = disponibilidad × rendimiento × calidad; cada factor señala una pérdida distinta."
  - "El número suelto dice poco; mira siempre cuál de los tres factores cayó."
  - "Usar una velocidad ideal cómoda infla el resultado y esconde el problema."
  - "Los datos deben salir del contador de la máquina y de la orden, con el motivo puesto por una persona."
faq:
  - pregunta: "¿Qué OEE es bueno?"
    respuesta: "Depende de tu proceso. Compararte contigo mismo, en la misma máquina y con productos parecidos, da información más útil que una cifra de otra industria."
  - pregunta: "¿Las paradas programadas cuentan?"
    respuesta: "Los descansos y el mantenimiento planificado suelen descontarse del tiempo de turno. Elige un criterio, escríbelo y no lo cambies entre meses."
  - pregunta: "¿Conviene medirlo en todas las máquinas?"
    respuesta: "Empieza por el cuello de botella. Subir el OEE de una máquina a la que le sobra capacidad no entrega más producto."
fecha: 2027-03-23
portadaAlt: "Equipos de prueba con pantallas en una planta"
fuentes:
  - titulo: "Digitalización de la perforación en Cuajone y Toquepala, trabajo técnico TT-248"
    fuente: "PERUMIN 37"
    url: "https://perumin.com/perumin37/public/uploads/shares/programas-doc/foro-tis/totems/Mineria_4.0/TT-248%20Miner%C3%ADa%204.0.pdf"
---

Un OEE de 75 % puede significar cosas muy distintas: una máquina que para mucho, una que va lenta o una que produce rechazos. La fórmula es corta. Lo que cuesta es que los tres datos sean ciertos.

## La fórmula

**OEE = disponibilidad × rendimiento × calidad**

- **Disponibilidad:** tiempo produciendo ÷ tiempo planificado.
- **Rendimiento:** unidades hechas ÷ unidades que se harían a velocidad ideal en ese tiempo.
- **Calidad:** unidades buenas ÷ unidades hechas.

## Un turno resuelto

Turno de 8 horas con 30 minutos de descanso. Quedan 450 minutos planificados. La velocidad ideal es de 10 unidades por minuto.

| Paso | Cálculo | Resultado |
|---|---|---|
| Tiempo parado | Ajuste 40 min + falta de material 28 min | 68 min |
| Tiempo produciendo | 450 − 68 | 382 min |
| Disponibilidad | 382 ÷ 450 | 84.9 % |
| Ideal en ese tiempo | 382 × 10 | 3,820 |
| Unidades hechas | Contador | 3,440 |
| Rendimiento | 3,440 ÷ 3,820 | 90.1 % |
| Buenas | 3,440 − 69 rechazadas | 3,371 |
| Calidad | 3,371 ÷ 3,440 | 98.0 % |
| **OEE** | 0.849 × 0.901 × 0.980 | **74.9 %** |

La lectura es más interesante que el resultado. La calidad está bien. La pérdida grande está en la disponibilidad, y de esos 68 minutos, 28 fueron por falta de material. No es un problema de la máquina: es de abastecimiento.

## Cuatro formas de engañarse

1. **Velocidad ideal baja.** Si pones la velocidad a la que suele trabajar, el rendimiento siempre dará cerca de 100 %.
2. **Paradas cortas sin anotar.** Aparecen como baja velocidad y nadie las busca.
3. **Rechazos contados al día siguiente.** Calidad sale perfecta el mismo día y cae después.
4. **Promediar máquinas.** Un OEE de planta mezcla el cuello de botella con equipos que sobran.

## Sin digitar: quién pone cada dato

| Dato | Fuente | ¿Interviene alguien? |
|---|---|---|
| Unidades hechas | Contador o sensor de la máquina | No |
| Inicio y fin de parada | La propia señal de la máquina | No |
| Motivo de la parada | Operario, desde una lista | Sí, un toque |
| Tiempo planificado | Turno y orden | No |
| Rechazos | Control de calidad | Sí, al registrar |

En la minería ya ocurrió ese cambio. Southern Copper contó en un congreso que pasó de [reportes manuales al final del turno](https://perumin.com/perumin37/public/uploads/shares/programas-doc/foro-tis/totems/Mineria_4.0/TT-248%20Miner%C3%ADa%204.0.pdf) a capturar datos en el equipo mientras opera. En una planta mediana se puede hacer algo mucho más modesto: un contador conectado y una pantalla que pregunte «¿por qué paró?» cuando la señal se corta.

## Qué hacer con el resultado

Elige el factor más bajo y busca el motivo que más minutos o unidades suma. Trabaja solo en ese durante dos semanas. Si es falta de material, la solución está en almacén. Si son ajustes largos, en cómo se preparan los cambios. Volver a medir después cierra el círculo.

Conectar contador, orden y motivos para que el OEE se calcule solo es una [automatización de back office](/servicios/automatizacion-back-office/) que se prueba en una única máquina. Encuentra otros indicadores de planta en [manufactura](/industrias/manufactura/).
