---
nicho: transversal
tipo: como
titulo: "Automatizar la conciliación bancaria con varias cuentas y empresas"
seoTitulo: "Automatizar la conciliación bancaria de varias cuentas"
seoDescripcion: "Cómo automatizar la conciliación bancaria con varias cuentas, bancos y empresas: traer movimientos, unificar formatos, reglas de cruce y rutina de diez minutos."
respuesta: "Con varias cuentas y empresas, automatiza en este orden: traer los movimientos de cada banco, llevarlos a un formato común, aplicar reglas de cruce por monto, fecha y operación, y dejar a la vista solo lo pendiente. Conciliar a diario en diez minutos evita la semana de búsqueda al cierre."
tldr:
  - "Concilia todos los días; el cierre será una revisión."
  - "Un formato común para todos los bancos."
  - "Los traslados entre cuentas propias se emparejan primero."
  - "Cada pendiente con dueño y antigüedad."
faq:
  - pregunta: "¿Los bancos peruanos permiten conexión directa?"
    respuesta: "Varía por banco y tipo de cuenta. Hay servicios para empresas y, si no, archivos descargables. Consulta con tu ejecutivo."
  - pregunta: "¿Qué cuenta automatizo primero?"
    respuesta: "La de más movimientos. Suele ser la que recibe cobros de clientes."
  - pregunta: "¿Puede una persona conciliar y también pagar?"
    respuesta: "Es mejor separar. Quien concilia debe poder detectar un pago indebido, incluso hecho por un compañero."
fecha: 2027-02-23
portadaAlt: "Lápiz señalando cifras junto a una calculadora"
fuentes:
  - titulo: "Cómo una hoja de cálculo dejó fuera 15,841 resultados en Inglaterra"
    fuente: "The Guardian"
    url: "https://www.theguardian.com/politics/2020/oct/05/how-excel-may-have-caused-loss-of-16000-covid-tests-in-england"
  - titulo: "NIC 24, Información a Revelar sobre Partes Relacionadas"
    fuente: "Ministerio de Economía y Finanzas del Perú"
    url: "https://mef.gob.pe/contenidos/conta_publ/con_nor_co/niif/NIC_24_BV2024_IRACH.pdf"
---

Once cuentas, cuatro bancos, tres empresas, dos monedas. Cada fin de mes se descargan once archivos con ocho formatos. Uno pone los cargos en negativo; otro, en una columna aparte. La conciliación termina el día 12. El mes siguiente ya va por la mitad.

## El orden

**1. Traer.** Conexión con el banco, archivo automático o descarga programada. Todos los días, temprano.

**2. Unificar.** Una tabla con: empresa, banco, cuenta, moneda, fecha, monto con signo, operación, glosa y saldo.

**3. Emparejar traslados propios.** Salen 50,000 de una cuenta y entran en otra. Márcalos primero o aparecerán dos veces como misterio.

**4. Aplicar reglas.**

| Regla | Coincide si |
|---|---|
| Exacta | Operación y monto iguales |
| Cobro con código | El cliente puso su código |
| Tarjeta | Lote menos comisión |
| Recurrente | Alquiler, planilla, impuestos |
| Comisión bancaria | Glosa conocida, monto pequeño |

**5. Mostrar lo que queda.** Con días de antigüedad y responsable.

## Comprueba el saldo antes que nada

Saldo inicial + movimientos = saldo final del banco. Si no cuadra, faltó un archivo o vino incompleto. No sigas. Esta prueba de un segundo evita conciliar con información cortada, que es lo que ocurrió con los reportes de salud ingleses cuando [un archivo llegó a su límite de filas](https://www.theguardian.com/politics/2020/oct/05/how-excel-may-have-caused-loss-of-16000-covid-tests-in-england).

## Diez minutos por la mañana

- Mirar que los once saldos cuadren.
- Aceptar propuestas.
- Asignar pendientes nuevos.
- Revisar los de más de cinco días.

A fin de mes quedan los del último día y dos o tres rarezas. El cierre deja de depender de una persona que se queda hasta las once.

## Varias empresas

Mantén separados los libros y junta la vista. Tesorería ve las once cuentas; cada contador, las suyas. Un depósito que cayó en la empresa equivocada se detecta ese mismo día y se documenta como lo que es: un saldo entre relacionadas, que debe [quedar registrado e informado](https://mef.gob.pe/contenidos/conta_publ/con_nor_co/niif/NIC_24_BV2024_IRACH.pdf) según corresponda.

## Ayuda a que el pago se identifique solo

La mitad del trabajo se puede evitar antes:

1. Un código de pago por cliente.
2. Enlaces de pago con número de factura.
3. Pedir la constancia por un único canal.
4. Cuentas distintas para tienda y mayoristas.

Vale la pena hacerlo aunque no automatices nada más.

## Para saber si mejoró

Cuenta tres cosas antes y después: horas por mes, movimientos pendientes al cierre y su antigüedad. La antigüedad es la más reveladora. Un pendiente de 90 días casi nunca se resuelve: se ajusta.

Conectar bancos, reglas y contabilidad es una [automatización de back office](/servicios/automatizacion-back-office/) que se nota en el primer cierre. Si además quieres apoyo con glosas difíciles, mira la guía de conciliación con IA y las demás para [empresas medianas y grandes](/empresas-medianas-y-grandes/).
