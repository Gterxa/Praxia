---
nicho: transversal
tipo: guia
titulo: "Propiedad del código fuente: a quién le pertenece el sistema que pagaste"
seoTitulo: "Propiedad intelectual del código fuente: de quién es"
seoDescripcion: "Propiedad intelectual del código fuente en Perú: qué presume la ley, la diferencia entre licencia y cesión, qué pasa con empleados y proveedores y qué exigir."
respuesta: "Pagar por un software no significa, por sí solo, ser dueño de su código. En el Perú la ley protege los programas como obras y presume cesiones que dependen de quién lo produjo. Para que el código sea de tu empresa, pacta por escrito la cesión, su momento, sus excepciones y la entrega material."
tldr:
  - "Licencia es permiso de uso; cesión es cambio de dueño."
  - "Tener el código sin derechos sirve de poco, y tener derechos sin el código también."
  - "Los componentes de terceros conservan su propia licencia."
  - "Revisa los contratos con empleados y freelancers."
faq:
  - pregunta: "¿Puedo registrar mi software?"
    respuesta: "Indecopi permite registrar programas como obras. El registro no crea el derecho, pero ayuda a probarlo."
  - pregunta: "¿Qué ocurre con el software hecho por un empleado?"
    respuesta: "La ley contiene reglas para obras creadas en relación laboral, y conviene reforzarlas en el contrato. Consulta tu caso con un abogado."
  - pregunta: "¿El uso de IA para programar afecta la propiedad?"
    respuesta: "Es un tema en evolución. Pide al proveedor que declare qué herramientas usa, sus condiciones y que responde por lo que entrega."
fecha: 2027-03-23
portadaAlt: "Código de programación en una laptop"
fuentes:
  - titulo: "Ley sobre el Derecho de Autor, Decreto Legislativo 822"
    fuente: "LP Derecho"
    url: "https://lpderecho.pe/ley-sobre-derecho-autor-decreto-legislativo-822-actualizada/"
  - titulo: "Samsung restringe la IA generativa tras una filtración de código"
    fuente: "The Register"
    url: "https://www.theregister.com/2023/05/02/samsung_generative_ai_ban/"
---

Una empresa quiso cambiar de proveedor. Pidió el código. Le contestaron: «Usted contrató el servicio, no el código». Revisó el contrato. Era cierto. Había pagado tres años por algo que no podía llevarse.

## Tres cosas distintas

| | Licencia de uso | Cesión de derechos | Entrega del código |
|---|---|---|---|
| Qué es | Permiso | Cambio de titular | Tener los archivos |
| ¿Puedes modificarlo? | Según el permiso | Sí | Solo si tienes el derecho |
| ¿Otro proveedor puede continuarlo? | Raramente | Sí | Solo con lo anterior |
| ¿El proveedor puede vendérselo a otro? | Sí | Según lo pactado | |

Necesitas la segunda y la tercera juntas. Una sin la otra te deja a mitad de camino.

## Qué dice la ley peruana

El Decreto Legislativo 822 trata los programas de computadora como obras protegidas. Señala que, [salvo pacto en contrario, se presume que los autores han cedido al productor los derechos patrimoniales](https://lpderecho.pe/ley-sobre-derecho-autor-decreto-legislativo-822-actualizada/). También permite al usuario legítimo hacer una copia de respaldo. ¿Quién es el productor en tu proyecto? Puede ser el proveedor que organizó el trabajo. Por eso el silencio del contrato rara vez te favorece.

Este texto resume ideas generales. Para tu contrato, consulta a un abogado especializado.

## Lo que nadie puede cederte completo

Casi todo software usa piezas de código abierto o herramientas de terceros. Siguen perteneciendo a sus autores, con sus propias condiciones. Pide una lista con nombre y licencia. La mayoría permite uso comercial sin problema; algunas exigen publicar cambios, y es mejor saberlo antes.

El proveedor también puede tener plantillas propias, previas a tu proyecto. Es razonable que las conserve, si te otorga permiso permanente para usarlas dentro de tu sistema.

## Comprueba lo que tienes hoy

1. Busca el contrato de cada sistema propio.
2. Lee la parte de propiedad. ¿Dice «cede» o «licencia»?
3. ¿Dónde está el repositorio y quién tiene acceso?
4. ¿Alguien fuera del proveedor lo ha abierto y puesto en marcha?
5. ¿A nombre de quién están nube, dominio y tiendas de aplicaciones?

La pregunta cuatro es la decisiva. Un código que solo funciona en la computadora de su autor no es un activo.

## Cuando ayudan herramientas de IA

En 2023, Samsung [restringió el uso de asistentes de IA después de que se filtrara código interno](https://www.theregister.com/2023/05/02/samsung_generative_ai_ban/). El riesgo va en dos direcciones: lo que tu proveedor sube a una herramienta y lo que esa herramienta le devuelve. Pide por escrito que use versiones con condiciones empresariales y que no suba tus datos.

## Una cláusula en lenguaje claro

> Al completarse el pago, el proveedor cede a la empresa todos los derechos patrimoniales sobre el código desarrollado para este proyecto, sin límite de territorio ni de tiempo dentro de lo que permite la ley, y lo entrega en un repositorio a nombre de la empresa. Se exceptúan los componentes de terceros listados en el anexo.

Tu abogado la ajustará. La idea debe estar.

Así trabajamos el [software a medida](/servicios/software-ia-medida/): código y datos pasan a tu empresa al pago total, sin licencia ni cobro por usuario, con excepción de nuestras plantillas propias. Si estás revisando varios proveedores, usa las guías para [empresas medianas y grandes](/empresas-medianas-y-grandes/).
