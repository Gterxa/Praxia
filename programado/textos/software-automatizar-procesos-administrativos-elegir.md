---
nicho: transversal
tipo: intencion
titulo: "Software para automatizar procesos administrativos: cómo elegirlo"
seoTitulo: "Software para automatizar procesos administrativos"
seoDescripcion: "Cómo elegir software para automatizar procesos administrativos: cuatro tipos de herramienta, criterios, una prueba de dos semanas y errores de compra comunes."
respuesta: "Hay cuatro tipos de software para automatizar tareas administrativas: módulos de tu ERP, conectores, robots de pantalla y desarrollos a medida. Elige según de dónde viene el dato y cuántas excepciones tiene el proceso. Pruébalo dos semanas con casos reales y mide cuántos avanzan sin que nadie intervenga."
tldr:
  - "Antes de comprar, revisa lo que tu ERP ya trae sin usar."
  - "Los conectores son rápidos de armar y fáciles de olvidar."
  - "Cuenta excepciones: definen el tipo de herramienta."
  - "Alguien debe ser dueño de cada automatización."
faq:
  - pregunta: "¿Puede configurarlo alguien sin perfil técnico?"
    respuesta: "Flujos simples, sí. Cuando intervienen dinero, datos personales o varios sistemas, conviene que lo revise alguien con experiencia."
  - pregunta: "¿Cuántas automatizaciones conviene tener?"
    respuesta: "Las que puedas mantener. Veinte flujos sin dueño son un riesgo mayor que cinco procesos manuales."
  - pregunta: "¿Qué pasa si la herramienta deja de existir?"
    respuesta: "Pide que las reglas estén escritas fuera de ella. Así puedes rehacerlas en otra."
fecha: 2027-02-04
portadaAlt: "Trabajadora de espaldas frente a dos pantallas"
fuentes:
  - titulo: "Automatización de tareas de oficina en Telefónica O2"
    fuente: "London School of Economics"
    url: "https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf"
---

Alguien de administración armó un flujo que envía recordatorios. Otra persona hizo tres más. El año pasado se fueron las dos. Nadie sabe dónde están esos flujos, con qué usuario corren ni por qué todos los lunes sale un correo a un cliente que ya no compra.

## Cuatro tipos

| Tipo | Va bien cuando | Se complica cuando |
|---|---|---|
| Módulo del ERP | Todo ocurre dentro | Participan otros sistemas |
| Conector | Dos programas en la nube, reglas simples | Hay muchas excepciones |
| Robot de pantalla | Un programa viejo sin conexión | Cambian las pantallas |
| A medida | Reglas propias, varios sistemas | El proceso aún no está definido |

Empieza por la primera fila. Muchas empresas pagan funciones de aprobación o avisos que nunca encendieron.

## Criterios para elegir

1. **Excepciones.** De cien casos, ¿cuántos son distintos?
2. **Consecuencia de un error.** ¿Un correo repetido o un pago duplicado?
3. **Rastro.** ¿Puedo ver qué hizo, cuándo y con qué dato?
4. **Fallas.** ¿Avisa y permite reintentar?
5. **Accesos.** ¿Corre con un usuario propio o con el de una persona?
6. **Precio al crecer.** ¿Se cobra por tarea, usuario o volumen?
7. **Salida.** ¿Puedo llevarme las reglas?

El punto cinco se ignora siempre. Un flujo que corre con la cuenta de Paola muere cuando Paola renuncia, o peor, sigue vivo con sus permisos.

## Prueba de dos semanas

Elige un proceso con volumen: facturas de proveedores, altas de clientes, órdenes de servicio. Pasa 100 casos reales, incluidos quince raros.

| Resultado | Cantidad |
|---|---|
| Avanzó sin ayuda, correcto | |
| Avanzó sin ayuda, con error | |
| Se detuvo y avisó | |
| Se detuvo y no avisó | |

La segunda y la cuarta fila son las peligrosas. Una herramienta que se detiene con aviso es confiable. Una que se equivoca en silencio no lo es, por más rápida que sea.

## Lo que logran operaciones grandes

O2 llegó a tener [más de 160 robots en quince procesos](https://eprints.lse.ac.uk/64516/1/OUWRPS_15_02_published.pdf). Para eso creó un equipo que decidía qué se automatizaba y cuidaba lo que ya funcionaba. El dato interesante para una empresa mediana no es la cantidad de robots, sino que había quien respondiera por ellos.

## Lleva un registro

Una hoja con cada automatización: qué hace, dueño, usuario, sistemas, última revisión y qué hacer si falla. Revísala cada trimestre. Apaga lo que ya no sirve.

## Errores de compra

- Elegir la herramienta y después buscarle un uso.
- Automatizar un proceso que nadie ha simplificado.
- Comprar por la demostración de un caso perfecto.
- Olvidar el precio por volumen.

Cuando el proceso cruza varios sistemas y tiene reglas propias, una [automatización de back office](/servicios/automatizacion-back-office/) a medida suele dar menos mantenimiento que diez conectores sueltos. Si no estás seguro, compara primero con lo que ya tienes; hay ejemplos en [empresas medianas y grandes](/empresas-medianas-y-grandes/).
