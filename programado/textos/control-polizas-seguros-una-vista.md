---
nicho: seguros
tipo: como
titulo: "Control de pólizas de seguros en una sola vista"
seoTitulo: "Control de pólizas de seguros en una vista única"
seoDescripcion: "Cómo armar un control de pólizas de seguros que muestre vigencias, sumas, cuotas y endosos de toda la cartera, y las verificaciones que evitan sorpresas al reclamar."
respuesta: "Un buen control de pólizas responde en segundos qué está cubierto, hasta cuándo, por cuánto y si está al día en pagos. Necesita datos leídos del documento emitido, no de la cotización, y tres comprobaciones: que la póliza diga lo pedido, que los endosos estén aplicados y que las cuotas figuren pagadas."
tldr:
  - "Registra desde la póliza emitida; la cotización es solo una intención."
  - "Vigente en fecha no significa cubierto si hay cuotas impagas."
  - "Cada cambio en el cliente debe generar una pregunta sobre sus pólizas."
  - "Las sumas aseguradas envejecen; ponles fecha de revisión."
faq:
  - pregunta: "¿Quién debe llevar este control, la corredora o el cliente?"
    respuesta: "Ambos. La corredora con toda la cartera; la empresa asegurada con sus propias pólizas, certificados y vencimientos."
  - pregunta: "¿Basta una hoja de cálculo?"
    respuesta: "Para unas decenas de pólizas, sí, con un responsable. Con cientos, los endosos y las cuotas la desactualizan cada semana."
  - pregunta: "¿Qué es un certificado de cobertura?"
    respuesta: "Un documento que resume lo cubierto para mostrarlo a un tercero. Verifica que coincida con la póliza vigente antes de enviarlo."
fecha: 2027-03-06
portadaAlt: "Mujer buscando una carpeta en un estante"
fuentes:
  - titulo: "Modifican el pago de primas de pólizas"
    fuente: "Diario Oficial El Peruano"
    url: "https://www.elperuano.pe/noticia/247106-modifican-pago-de-primas-de-polizas"
---

«¿Estamos cubiertos?» La pregunta llega un sábado, desde un local con humo. La respuesta correcta no es «creo que sí». Es: «Sí, hasta el 30 de septiembre, por tal suma, deducible tal, cuotas al día». Tener esa frase lista es todo el objetivo.

## Una fila por póliza

| Dato | Por qué |
|---|---|
| Asegurado y RUC | Los grupos compran con la empresa equivocada |
| Ramo y aseguradora | |
| Número y vigencia | |
| Bien o riesgo | Local, placa, planilla |
| Suma y deducible | Lo primero que preguntan |
| Exclusiones clave | Las tres que importan en ese negocio |
| Cuotas | Al día, por vencer, atrasada |
| Endosos | Pedidos y aplicados |
| Documento | Enlace al PDF emitido |

## Tres comprobaciones

**Lo emitido contra lo pedido.** Pediste robo con cobertura en tránsito. La póliza llegó sin ella. Léela completa el día que llega, comparando con la orden. La IA puede marcar diferencias; una persona las confirma.

**Endosos.** El cliente avisó en marzo que abrió un local. ¿Está en la póliza? Pedido no es aplicado.

**Pagos.** En el Perú, si una cuota no se paga y no hay otro acuerdo, [la cobertura se suspende a los treinta días del vencimiento](https://www.elperuano.pe/noticia/247106-modifican-pago-de-primas-de-polizas). Una póliza puede estar vigente en el papel y suspendida en la realidad. Por eso la columna de cuotas va en la misma vista.

## Cuando cambia el negocio, cambia el seguro

Arma una lista de hechos que deben disparar una revisión:

- Compró vehículos o maquinaria.
- Abrió, cerró o mudó un local.
- Creció la planilla.
- Firmó un contrato que exige coberturas.
- Empezó a exportar.
- Cambió de giro.

Manda cada trimestre una pregunta corta: «¿Ocurrió algo de esto?». Seis casillas. Las corredoras que lo hacen encuentran huecos antes que el siniestro.

## Las sumas envejecen

Un almacén asegurado hace cinco años por el valor de entonces puede estar muy por debajo del actual. Agrega «última revisión de suma» y pide actualizar lo que tenga más de un año. Es una conversación incómoda en un día normal y mucho peor después de un incendio.

## Montar el control

1. Pólizas que vencen en los próximos 90 días.
2. Los veinte clientes principales, completos.
3. Siniestros abiertos enlazados.
4. El resto, según vayan renovando.

Una lectura asistida de los PDF, con revisión humana, permite cargar cada grupo en días. Luego los vencimientos, cuotas y cambios se actualizan mediante [automatización de back office](/servicios/automatizacion-back-office/). También sirve para una empresa con muchas pólizas propias que quiere dejar de depender de una carpeta. Más temas en [seguros](/industrias/seguros/).
