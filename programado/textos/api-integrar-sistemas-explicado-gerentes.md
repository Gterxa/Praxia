---
nicho: transversal
tipo: guia
titulo: "API para integrar sistemas: explicado para gerentes"
seoTitulo: "API para integrar sistemas: lo que un gerente debe saber"
seoDescripcion: "Qué es una API para integrar sistemas, explicada con un ejemplo de pedidos, qué preguntar a tus proveedores y cómo evitar conexiones que fallan en silencio."
respuesta: "Una API es una puerta ordenada por la que un programa pide o entrega datos a otro, sin que una persona copie. Sirve para que un pedido de tu tienda aparezca solo en tu ERP. Antes de contratar un sistema, pregunta si tiene API, qué permite, si se paga aparte y quién se entera cuando falla."
tldr:
  - "Sin API o sin permiso de usarla, conectar será más lento y frágil."
  - "La conexión que falla en silencio es peor que no tener conexión."
  - "Cada llave de acceso debe tener dueño y fecha de cambio."
  - "Pide ver la documentación antes de firmar."
faq:
  - pregunta: "¿Todos los programas tienen API?"
    respuesta: "No. Algunos permiten exportar archivos, otros solo se usan por pantalla. También se pueden conectar, con más mantenimiento."
  - pregunta: "¿Es seguro abrir una API?"
    respuesta: "Lo es si cada conexión tiene permisos mínimos, llaves propias y registro. El riesgo aparece con llaves compartidas por correo."
  - pregunta: "¿Quién mantiene la integración?"
    respuesta: "Debe quedar escrito. Cuando un proveedor cambia su API, alguien tiene que adaptar tu lado."
fecha: 2027-03-28
portadaAlt: "Cables de red conectados a un equipo"
fuentes:
  - titulo: "Planes de Odoo"
    fuente: "Odoo"
    url: "https://www.odoo.com/es_419/pricing"
  - titulo: "Seis claves del informe de brechas de Verizon 2026"
    fuente: "TechTarget"
    url: "https://www.techtarget.com/cybersecurity/news/366643420/Verizon-2026-DBIR-6-key-takeaways-for-CISOs"
---

Imagina un restaurante. No entras a la cocina a servirte: le pides al mozo, con un menú, y te trae el plato. La API es el mozo. El menú dice qué puedes pedir. La cocina sigue cerrada, que es lo que quieres.

## Un pedido, sin manos

1. Un cliente compra en tu tienda en línea.
2. La tienda le avisa al ERP: «pedido nuevo, estos datos».
3. El ERP contesta: «recibido, número 8841».
4. El almacén lo ve y descuenta stock.
5. El ERP le dice a la tienda cuánto queda.

Cinco pasos en segundos. A mano son dos personas y un «¿ya lo subiste?».

## Lo que debes preguntar a cada proveedor

| Pregunta | Por qué |
|---|---|
| ¿Tiene API documentada? | «Sí, consúltenos» no es documentación |
| ¿Está incluida en mi plan? | A veces es de un plan superior |
| ¿Permite leer y escribir? | Algunas solo leen |
| ¿Tiene límites de uso? | Afecta campañas y cierres |
| ¿Avisa cuando algo cambia? | Evita preguntar cada minuto |
| ¿Hay un ambiente de prueba? | Para no ensayar con datos reales |
| ¿Cómo anuncian cambios? | Un cambio sin aviso detiene tu operación |

Un ejemplo de la segunda: en la página de precios de Odoo, la [API externa figura dentro del plan Personalizado](https://www.odoo.com/es_419/pricing). Si tu proyecto depende de conectar, esa línea debe estar en tu comparación.

## Cuando falla, y va a fallar

Se corta internet, vence una llave, un producto no existe en el otro lado. La pregunta importante no es si fallará. Es qué ocurre entonces. Una conexión bien hecha:

- Guarda lo pendiente y reintenta.
- No duplica si se envía dos veces.
- Avisa a una persona con nombre.
- Muestra una lista de lo que no pasó y por qué.

Pide ver esa lista en la demostración. Si no existe, te enterarás por el cliente.

## Las llaves

Cada conexión usa una credencial, parecida a una contraseña. Guárdala en un lugar seguro, con permisos mínimos, y cámbiala cuando se vaya quien la conocía. El informe de Verizon de 2026 ubicó a terceros en [casi la mitad de las brechas analizadas](https://www.techtarget.com/cybersecurity/news/366643420/Verizon-2026-DBIR-6-key-takeaways-for-CISOs). Una llave olvidada en manos de un proveedor antiguo es una puerta abierta.

## API o conectar por archivo

Si el dato se necesita una vez al día, un archivo automático por la noche puede bastar y es más simple. Si el cliente espera una respuesta en el momento, usa la API. No todo tiene que ser inmediato.

## Tu primer proyecto

Elige una conexión con volumen, dueño claro y resultado medible: tienda y ERP, por ejemplo. Escribe qué sistema manda en cada dato. Pruébala con pedidos cancelados, devoluciones y un producto sin código.

Ese trabajo se llama [integración de sistemas](/servicios/integracion-sistemas/), y su mejor señal de calidad es que, pasado un mes, nadie se acuerde de que existe. Mira qué suelen conectar las [empresas medianas y grandes](/empresas-medianas-y-grandes/).
