---
nicho: transversal
tipo: guia
titulo: "Requerimientos de software: ejemplo para pedir un sistema sin ser técnico"
seoTitulo: "Requerimientos de software: ejemplo en una página"
seoDescripcion: "Requerimientos de software con un ejemplo completo para copiar: problema, usuarios, reglas, casos raros y cómo saber que está listo, sin escribir en técnico."
respuesta: "Un buen requerimiento describe quién necesita qué, para qué, con qué reglas y cómo se comprobará. No dice cómo programarlo. Con una página por función, tres casos raros y una prueba de aceptación, cualquier proveedor puede cotizar lo mismo y tú puedes saber si cumplió."
tldr:
  - "Describe el problema; deja la solución abierta."
  - "Escribe reglas con números, no con adjetivos."
  - "Los casos raros cuestan más: ponlos desde el inicio."
  - "Si no se puede probar, no es un requerimiento."
faq:
  - pregunta: "¿Quién debe escribirlos?"
    respuesta: "La persona que hace el trabajo, con ayuda de alguien que pregunte. Sistemas o el proveedor los ordenan después."
  - pregunta: "¿Cuántas páginas debe tener el documento?"
    respuesta: "Las que hagan falta para que dos lectores entiendan lo mismo. Diez páginas claras superan a ochenta copiadas de una plantilla."
  - pregunta: "¿Puede ayudar la IA?"
    respuesta: "Sí: a partir de una grabación puede proponer un borrador y señalar contradicciones. Las reglas las confirma quien conoce el proceso."
fecha: 2027-03-01
portadaAlt: "Cuaderno con anotaciones y una taza de café"
fuentes:
  - titulo: "Construction Disconnected: en qué se va el tiempo en obra"
    fuente: "Autodesk y FMI"
    url: "https://www.autodesk.com/blogs/construction/construction-disconnected-fmi-report/"
---

«El sistema debe ser rápido, amigable y permitir gestionar pedidos.» Esa frase apareció en un documento de 46 páginas. Tres proveedores la leyeron. Los tres imaginaron algo distinto, y los tres tenían razón.

## El ejemplo completo

**REQUERIMIENTO 04 · Aprobar un descuento**

> **Problema.** Los vendedores piden descuentos por WhatsApp al jefe comercial. Tarda en promedio seis horas y no queda registro.
>
> **Quién.** 14 vendedores, 1 jefe, 1 suplente.
>
> **Qué necesita.** Como vendedor, quiero pedir un descuento desde la cotización, para responder al cliente el mismo día.
>
> **Reglas.**
> 1. Hasta 3 %: se aplica sin aprobación.
> 2. De 3 a 8 %: jefe comercial.
> 3. Más de 8 %: gerente.
> 4. Si no responden en 60 minutos, pasa al suplente.
> 5. Nunca por debajo del margen mínimo del producto.
>
> **Casos raros.** Cliente con contrato especial. Pedido en dólares. El jefe pide su propio descuento.
>
> **Datos.** Producto, lista, margen, historial del cliente.
>
> **Está listo cuando.** Un vendedor pide 5 % desde el celular, el jefe recibe el aviso, aprueba, la cotización se actualiza y queda registrado quién y cuándo. Repetido con los tres casos raros.
>
> **No incluye.** Cambiar la lista de precios.

Eso es todo. Una página que un vendedor entiende y un ingeniero puede cotizar.

## De la frase vaga a la regla

| Vago | Comprobable |
|---|---|
| «Rápido» | «La búsqueda responde en menos de 2 segundos con 20,000 productos» |
| «Amigable» | «Una persona nueva registra un pedido en su primera hora» |
| «Seguro» | «Solo tesorería ve cuentas bancarias; cada consulta queda registrada» |
| «Reportes» | «Ventas por vendedor y semana, contra meta» |

## De dónde salen

Siéntate una hora con quien hace la tarea. Pídele que la haga, no que la cuente. Pregunta «¿y cuando no es así?» hasta que se acaben las historias. Ahí aparecen los casos raros.

FMI, junto con otra firma, encontró que en la construcción [cerca de la mitad de los retrabajos venía de mala información o mala comunicación](https://www.autodesk.com/blogs/construction/construction-disconnected-fmi-report/). Un software no es una obra, y aun así el origen se parece: alguien construye bien algo que se explicó mal.

## Ordenar por importancia

Marca cada requerimiento con una letra: **I** imprescindible para arrancar, **P** puede esperar, **N** no por ahora. Si más de la mitad son I, vuelve a mirar. El proveedor debería cotizar los I como primera etapa.

## Errores comunes

- Copiar la pantalla del sistema viejo.
- Escribir la solución: «un botón verde arriba».
- Olvidar a quien aprueba y a quien audita.
- No decir qué queda fuera.

Si prefieres no empezar solo, en una [consultoría](/servicios/consultoria-ia/) acompañamos esas entrevistas y entregamos los requerimientos con prioridades y pruebas, listos para cotizar con nosotros o con otro. Aprende cómo se preparan otras [empresas medianas y grandes](/empresas-medianas-y-grandes/).
