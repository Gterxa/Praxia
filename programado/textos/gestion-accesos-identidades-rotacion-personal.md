---
nicho: transversal
tipo: como
titulo: "Gestión de accesos: quién ve qué cuando rota el personal"
seoTitulo: "Gestión de accesos cuando el personal rota"
seoDescripcion: "Gestión de accesos e identidades en una empresa mediana: matriz por puesto, alta y baja en un día, revisión trimestral y qué hacer con cuentas compartidas."
respuesta: "Gestionar accesos es decidir quién entra a qué según su puesto, darlo el primer día, ajustarlo cuando cambia y quitarlo cuando se va. Con una matriz por puesto, un aviso automático desde personal y una revisión trimestral, una empresa mediana cierra la mayoría de sus puertas olvidadas."
tldr:
  - "El acceso va con el puesto, no con la persona."
  - "Baja el mismo día, empezando por correo y bancos."
  - "Las cuentas compartidas borran la responsabilidad."
  - "Los cambios de puesto acumulan permisos: límpialos."
faq:
  - pregunta: "¿Qué es un inicio de sesión único?"
    respuesta: "Una sola identidad para entrar a varios sistemas. Al desactivarla, se cierran todos. Es muy útil cuando tus programas lo permiten."
  - pregunta: "¿Qué hago con las cuentas de la empresa en redes?"
    respuesta: "Usa las herramientas de administración de cada plataforma, con permisos por persona. Evita compartir la contraseña."
  - pregunta: "¿Quién debe aprobar un acceso?"
    respuesta: "El jefe del área dueña del dato, no el jefe de quien lo pide ni sistemas por su cuenta."
fecha: 2027-02-27
portadaAlt: "Persona usando una tarjeta para abrir una puerta"
fuentes:
  - titulo: "Seis claves del informe de brechas de Verizon 2026"
    fuente: "TechTarget"
    url: "https://www.techtarget.com/cybersecurity/news/366643420/Verizon-2026-DBIR-6-key-takeaways-for-CISOs"
  - titulo: "Cuatro medidas básicas de ciberseguridad para empresas"
    fuente: "CISA"
    url: "https://www.cisa.gov/resources-tools/resources/four-cybersecurity-essentials-businesses"
---

Paula entró en ventas, pasó a compras y hoy está en finanzas. Conserva los permisos de las tres. Puede crear un proveedor, aprobar su orden y programar el pago. Paula es honesta. Quien robe su contraseña, quizá no.

## La matriz

| Puesto | Correo | ERP ventas | ERP pagos | CRM | Planilla | Banco |
|---|---|---|---|---|---|---|
| Vendedor | Sí | Ve y crea | No | Su cartera | No | No |
| Jefe de ventas | Sí | Aprueba | No | Todo | No | No |
| Tesorería | Sí | Ve | Prepara | No | No | Prepara |
| Gerente de finanzas | Sí | Ve | Aprueba | No | Ve | Aprueba |
| Personal | Sí | No | No | No | Edita | No |

Una fila por puesto. Veinte puestos caben en una hoja. Las combinaciones peligrosas saltan a la vista: nadie prepara y aprueba.

## Los tres momentos

**Entra.** Personal registra el ingreso. Se crean los accesos de su puesto. El primer día funcionan.

**Cambia.** Se quitan los anteriores y se dan los nuevos. Se permite un periodo de traspaso con fecha de fin.

**Sale.** El mismo día: correo, bancos, sistemas, nube, grupos de WhatsApp, tarjetas, contraseñas que conocía. En ese orden.

La salida es la prueba real. Toma los ceses de los últimos doce meses y busca cuentas activas. Es la revisión que más hallazgos da en menos tiempo.

## Cuentas compartidas

«ventas@», «caja1», «admin». Cuando algo ocurre, nadie fue. Reemplázalas por usuarios propios. Si un sistema cobra por usuario y por eso se comparte, compara ese ahorro con el valor de saber quién borró un pedido. Donde no quede alternativa, guarda la contraseña en un gestor que registre quién la usó.

## Proveedores

El técnico que instaló el servidor. La agencia que manejó los anuncios. El contador anterior. El informe de Verizon ubica a terceros en [48 % de las brechas](https://www.techtarget.com/cybersecurity/news/366643420/Verizon-2026-DBIR-6-key-takeaways-for-CISOs). Dales acceso con fecha de vencimiento y renuévalo si hace falta.

## Doble verificación

CISA la incluye entre sus [medidas básicas para empresas](https://www.cisa.gov/resources-tools/resources/four-cybersecurity-essentials-businesses). Empieza por correo, bancos, nube y administradores. Con esa barrera, una contraseña robada pierde casi todo su valor.

## La revisión trimestral

Cada jefe recibe una lista: «estas personas tienen acceso a tus datos». Marca «sigue» o «quitar». Diez minutos. Lo que no conteste en una semana, se retira. Vas a recibir quejas la primera vez, y muy pocas la segunda.

## Un orden realista

1. Ceses contra cuentas activas.
2. Doble verificación en lo crítico.
3. Matriz por puesto.
4. Aviso automático de altas y bajas.
5. Fin de las cuentas compartidas.
6. Revisión trimestral.

Los pasos 1 a 3 los puedes hacer con tu equipo. Para conectar personal con sistemas y revisar lo que ya está abierto, tenemos un servicio de [seguridad](/servicios/seguridad-ia/). Combínalo con los diez básicos que explicamos para [empresas medianas y grandes](/empresas-medianas-y-grandes/).
