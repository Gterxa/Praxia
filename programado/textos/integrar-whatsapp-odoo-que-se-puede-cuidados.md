---
nicho: transversal
tipo: como
titulo: "Integrar WhatsApp con Odoo: qué se puede y qué cuidar"
seoTitulo: "Integrar WhatsApp con Odoo: límites y pasos previos"
seoDescripcion: "Cómo integrar WhatsApp con Odoo: qué permite la opción oficial, qué requisitos tiene, cuándo conviene una conexión propia y qué reglas de WhatsApp respetar."
respuesta: "Odoo tiene integración oficial con WhatsApp, disponible en la edición Enterprise y basada en la API de WhatsApp Business. Permite enviar plantillas aprobadas y conversar desde los registros. Si usas la edición comunitaria o necesitas que varias áreas atiendan con reglas propias, hará falta una conexión a medida."
tldr:
  - "Primero revisa tu edición y tu plan; define el resto."
  - "Los mensajes que tú inicias necesitan plantilla aprobada y permiso del cliente."
  - "Decide qué pasa con el número que hoy está en un celular."
  - "Empieza con dos avisos útiles, no con una campaña."
faq:
  - pregunta: "¿Puedo usar el número que ya tengo?"
    respuesta: "Es posible migrarlo a la API, con condiciones que Meta actualiza. Planifica el cambio, porque puede afectar el uso en la aplicación del celular."
  - pregunta: "¿Se paga por mensaje?"
    respuesta: "WhatsApp cobra según el tipo de mensaje y el país, aparte de Odoo. Consulta la tabla vigente de Meta antes de estimar."
  - pregunta: "¿Los módulos de terceros son seguros?"
    respuesta: "Depende de quién los hizo. Desconfía de los que simulan un celular conectado: pueden provocar el bloqueo del número."
fecha: 2027-02-18
portadaAlt: "Persona escribiendo en su celular frente a una laptop"
fuentes:
  - titulo: "WhatsApp en Odoo, documentación oficial"
    fuente: "Odoo"
    url: "https://www.odoo.com/documentation/18.0/applications/productivity/whatsapp.html"
  - titulo: "Política de mensajería de WhatsApp Business"
    fuente: "WhatsApp"
    url: "https://whatsappbusiness.com/policy/"
---

El pedido está en Odoo. La conversación donde el cliente cambió la dirección está en el teléfono de Karla. El repartidor mira Odoo. Ya sabes cómo termina.

## Lo que ofrece Odoo

Según su documentación, la aplicación de WhatsApp [funciona solo en Odoo Enterprise](https://www.odoo.com/documentation/18.0/applications/productivity/whatsapp.html) y necesita conectar una cuenta de WhatsApp Business. Con eso puedes:

- Enviar y recibir mensajes desde Odoo.
- Crear plantillas con datos variables, como nombre o número de pedido.
- Disparar un aviso desde un documento.
- Dejar la conversación asociada al contacto.

Las plantillas pasan por aprobación de Meta. Calcula unos días para esa preparación.

## Tres situaciones

| Tu caso | Camino razonable |
|---|---|
| Enterprise, avisos y consultas simples | Integración oficial |
| Community | Conexión propia o cambiar de edición |
| Varias áreas, turnos y reglas de reparto | Bandeja aparte conectada a Odoo |

El tercer caso es común en empresas medianas: ventas, cobranza y reclamos comparten número y cada una necesita ver lo suyo.

## Las reglas de WhatsApp

La política para empresas pide [contar con la aceptación de la persona antes de iniciarle conversaciones](https://whatsappbusiness.com/policy/) y respetar cuando pide no recibir más. Agrega un campo en Odoo: «Aceptó WhatsApp», con fecha y origen. Si alguien escribe «no quiero más mensajes», ese campo debe cambiar solo.

## Los primeros dos avisos

1. **Pedido despachado:** número, fecha estimada y enlace para seguirlo.
2. **Factura por vencer:** monto, fecha y medio de pago.

Son útiles, esperados y reducen llamadas. Déjalos funcionando tres semanas. Mira cuántos responden y qué preguntan. Ahí sabrás qué conviene automatizar después.

## Qué dato viaja en cada sentido

- **De Odoo a WhatsApp:** nombre, estado de pedido, saldo.
- **De WhatsApp a Odoo:** mensaje, archivos, cambios confirmados.

«Confirmados» es la palabra importante. Un cliente que dice «mejor mándalo a mi hermano» no debería modificar la dirección por sí solo. Una persona acepta el cambio, o el sistema pregunta y registra la respuesta.

## Pruebas antes de abrirlo

- Un contacto con dos números.
- Un número que pertenece a dos empresas.
- Una foto y un audio.
- Un mensaje fuera de horario.
- Un cliente que pidió no recibir avisos.

## Lo que hay que mantener

Plantillas que Meta rechaza, credenciales que vencen, versiones de Odoo que cambian. Asigna una persona. Si la conexión se cae un viernes, alguien debe saberlo antes que los clientes.

Cuando la opción oficial se queda corta, construimos la [integración de sistemas](/servicios/integracion-sistemas/) entre Odoo, WhatsApp y las reglas de cada área, con aviso ante fallas y documentación. Repasa otras conexiones útiles en [empresas medianas y grandes](/empresas-medianas-y-grandes/).
