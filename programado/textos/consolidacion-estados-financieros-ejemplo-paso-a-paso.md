---
nicho: grupos-empresas
tipo: como
titulo: "Consolidación de estados financieros: ejemplo y cómo dejar de armarla a mano"
seoTitulo: "Consolidación de estados financieros con ejemplo"
seoDescripcion: "Consolidación de estados financieros con un ejemplo de tres empresas: sumar, eliminar operaciones entre ellas, separar terceros, y cómo dejar de armarla a mano."
respuesta: "Consolidar es presentar varias empresas como si fueran una sola. Se suman las cuentas, se eliminan ventas, compras, saldos y ganancias entre ellas, y se separa la parte de otros accionistas. La NIIF 10 exige políticas contables uniformes y estados a la misma fecha, y ahí empieza casi todo el trabajo manual."
tldr:
  - "Sumar es fácil; eliminar lo que ocurrió entre empresas es el trabajo."
  - "Mismo plan de cuentas y misma fecha antes de tocar una fórmula."
  - "La ganancia de mercadería que sigue en el almacén del grupo no se ha ganado todavía."
  - "Concilia saldos entre empresas cada mes, no a fin de año."
faq:
  - pregunta: "¿Quién está obligado a consolidar?"
    respuesta: "Depende de la relación de control y del marco contable que aplique tu grupo. Consulta a tu contador o auditor, porque existen excepciones."
  - pregunta: "¿Sirve consolidar aunque no sea obligatorio?"
    respuesta: "Sí, como herramienta de gestión. Es la única forma de ver cuánto vende y gana el grupo sin contarse a sí mismo."
  - pregunta: "¿Se puede hacer en Excel?"
    respuesta: "Con dos o tres empresas simples, sí. Cuando crecen las operaciones cruzadas, los errores se vuelven difíciles de encontrar."
fecha: 2027-02-06
portadaAlt: "Estado financiero impreso con un marcador"
fuentes:
  - titulo: "NIIF 10, Estados Financieros Consolidados"
    fuente: "Ministerio de Economía y Finanzas del Perú"
    url: "https://mef.gob.pe/contenidos/conta_publ/con_nor_co/niif/NIIF_10_BV2024_IRACH.pdf"
  - titulo: "Royal DSM: automatizar el centro de servicios compartidos"
    fuente: "Capco Institute"
    url: "https://capco.com/-/media/CapcoMedia/CAPCO/Capco-Institute/Journal-46/JOURNAL46_6_Lacity.ashx"
---

La empresa A vende 100 a la empresa B. B vende eso mismo a un cliente por 140. Si sumas las ventas del grupo obtienes 240. El grupo vendió 140. Muchos directorios toman decisiones mirando el 240.

## El ejemplo

A es dueña del 100 % de B y del 80 % de C. A le vendió mercadería a B por 100, que a A le costó 70. B ya vendió el 60 % de esa mercadería y tiene 40 en almacén.

| Cuenta | A | B | C | Suma | Eliminación | Consolidado |
|---|---|---|---|---|---|---|
| Ventas | 500 | 220 | 180 | 900 | −100 | 800 |
| Costo de ventas | −330 | −150 | −110 | −590 | +88 | −502 |
| Gastos | −90 | −40 | −50 | −180 | 0 | −180 |
| **Utilidad** | **80** | **30** | **20** | **130** | **−12** | **118** |

**¿De dónde sale 12?** A ganó 30 al venderle a B. El 40 % de la mercadería sigue en el grupo, así que 12 de esa ganancia aún no se realizan. Se eliminan 100 de ventas y 88 de costo.

**La parte de terceros.** C pertenece en 20 % a otros. De su utilidad de 20, les corresponden 4. El grupo reporta 118, de los cuales 114 son de los dueños de A.

Es un ejemplo simplificado, sin impuestos ni inversiones. Sirve para entender la mecánica, no para presentar estados.

## Los pasos

1. Reunir balances cerrados a la misma fecha.
2. Llevar cada empresa a las mismas cuentas y políticas. La [NIIF 10](https://mef.gob.pe/contenidos/conta_publ/con_nor_co/niif/NIIF_10_BV2024_IRACH.pdf) lo exige.
3. Sumar línea por línea.
4. Eliminar ventas, compras, préstamos, intereses y dividendos internos.
5. Eliminar ganancias no realizadas en inventario y activos.
6. Eliminar la inversión contra el patrimonio.
7. Separar la participación de terceros.
8. Revisar que el resultado se explique.

## Por qué demora tanto

El paso dos y el cuatro. «Fletes» es gasto de venta en A y costo en C. A dice que B le debe 58; B dice que debe 51. Buscar esos 7 lleva tres días cada trimestre.

La química DSM cuenta que al centralizar y estandarizar sus procesos con apoyo de automatización redujo su cierre de [unos quince días a tres](https://capco.com/-/media/CapcoMedia/CAPCO/Capco-Institute/Journal-46/JOURNAL46_6_Lacity.ashx). Es un grupo global. La secuencia vale para uno mediano: primero igualar reglas, después automatizar.

## Dejar de armarla a mano

- **Una tabla de equivalencias** entre los planes de cuentas, mantenida por una persona.
- **Marca de empresa relacionada** en cada documento interno.
- **Conciliación mensual** de saldos entre empresas.
- **Eliminaciones con regla**, no con fórmulas sueltas.
- **Rastro:** desde el consolidado hasta el asiento.

Con los tres primeros, Excel aguanta un tiempo más. Los cinco juntos forman una [automatización de back office](/servicios/automatizacion-back-office/) que lee los programas de cada empresa y deja a contabilidad la revisión. Conoce los demás temas para [grupos de empresas](/industrias/grupos-empresas/).
