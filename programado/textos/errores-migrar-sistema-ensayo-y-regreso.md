---
nicho: transversal
tipo: errores
titulo: "Errores al migrar de sistema en una empresa que no puede parar"
seoTitulo: "Errores al migrar de sistema y cómo ensayarlo"
seoDescripcion: "Los errores al migrar de sistema más costosos, con casos públicos: cambiar todo el mismo día, probar sin volumen, no tener regreso y olvidar las conexiones."
respuesta: "Los errores más caros al cambiar de sistema son migrar todo a la vez, probar con pocos datos, no tener un plan para volver atrás, hacerlo en temporada alta y olvidar las conexiones pequeñas. Se evitan con ensayos completos, una lista de condiciones para arrancar y alguien con autoridad para decir «hoy no»."
tldr:
  - "Ensaya la migración completa al menos dos veces, con reloj."
  - "Prueba con el volumen de tu peor día."
  - "Escribe hasta qué hora puedes volver atrás."
  - "Busca los reportes y archivos que nadie mencionó."
faq:
  - pregunta: "¿Cuánto tiempo conviene operar en paralelo?"
    respuesta: "Lo justo para comparar resultados, por ejemplo un cierre. Mantener dos sistemas mucho tiempo agota al equipo y crea diferencias."
  - pregunta: "¿Qué fecha es la mejor?"
    respuesta: "Tu mes más tranquilo, al inicio de un periodo contable, sin feriados ni campañas cerca."
  - pregunta: "¿Quién decide si se arranca?"
    respuesta: "Una persona de la dirección, con una lista de condiciones escrita antes. No el proveedor ni el equipo agotado a medianoche."
fecha: 2027-03-14
portadaAlt: "Trabajador de noche frente a la computadora"
fuentes:
  - titulo: "Multa a TSB por fallas en su migración de sistemas"
    fuente: "Banco de Inglaterra"
    url: "https://www.bankofengland.co.uk/news/2022/december/tsb-fined-for-operational-resilience-failings"
  - titulo: "Por dentro del atasco logístico de Target Canadá"
    fuente: "Yahoo Finance"
    url: "https://ca.finance.yahoo.com/news/exclusive-target-canadas-supply-chain-052647551.html"
  - titulo: "La lección agridulce de Hershey"
    fuente: "CIO"
    url: "https://www.cio.com/article/270245/supply-chain-management-supply-chain-hershey-s-bittersweet-lesson.html"
---

Domingo, 11 de la noche. La carga lleva nueve horas; iba a tomar cuatro. Faltan los precios especiales. El proveedor dice que mañana se arregla. El almacén abre a las seis. ¿Se arranca? Si la respuesta depende del cansancio de quienes están en la sala, faltó algo antes.

## Tres casos públicos

**Datos correctos, sistema caído.** El banco británico TSB migró sus clientes en 2018. [Los datos pasaron bien, pero la plataforma no funcionó como debía](https://www.bankofengland.co.uk/news/2022/december/tsb-fined-for-operational-resilience-failings) y los clientes perdieron acceso. Los reguladores lo multaron en 2022. No basta con probar que la información llegó: hay que probar que se puede trabajar con ella, con miles de personas a la vez.

**Datos equivocados desde el inicio.** Target abrió en Canadá con [información de productos llena de errores](https://ca.finance.yahoo.com/news/exclusive-target-canadas-supply-chain-052647551.html): medidas, códigos, cantidades. El almacén no supo dónde poner las cosas. Los errores no se corrigieron con el sistema. El sistema los multiplicó.

**Demasiado y en mala fecha.** Hershey estrenó su nuevo sistema de gestión [cerca de Halloween](https://www.cio.com/article/270245/supply-chain-management-supply-chain-hershey-s-bittersweet-lesson.html), su temporada más fuerte, y no pudo despachar pedidos que sí tenía.

## Los errores, en una lista

| Error | Antídoto |
|---|---|
| Todo el mismo día | Por sede, área o producto |
| Prueba con 50 registros | Volumen del peor día, más 20 % |
| Sin regreso | Punto de no retorno con hora |
| Temporada alta | Mes tranquilo |
| Conexiones olvidadas | Inventario de lo que entra y sale |
| Capacitar un mes antes | Los últimos días, con sus casos |
| Medir solo que «encendió» | Pedidos, cobros y errores a diario |

## El inventario de lo invisible

Pregunta en cada área: ¿qué archivo recibes del sistema?, ¿quién lo usa?, ¿qué pasa si no llega? Aparecerán el reporte que va al banco, la etiqueta de una impresora y la macro de una persona que solo trabaja por las mañanas.

## Condiciones para arrancar

Escríbelas tres semanas antes:

1. Dos ensayos completos, el último dentro del tiempo previsto.
2. Conteos y totales iguales.
3. Diez operaciones clave hechas por usuarios.
4. Conexiones con banco y SUNAT probadas.
5. Respaldo restaurado de verdad.
6. Personas de apoyo por turno.
7. Procedimiento manual para dos días.

Si falta una, no se arranca. Posponer una semana es incómodo. No poder facturar es otra cosa.

## Los primeros diez días

Reunión de quince minutos cada mañana. Tres números: operaciones hechas, detenidas y errores. Una lista única de problemas con dueño. Y una regla firme: nadie abre el Excel antiguo para «avanzar mientras tanto».

El trabajo de conectar, cargar, ensayar y comprobar es parte de una [integración de sistemas](/servicios/integracion-sistemas/) bien hecha, aunque no luzca en la demostración. Pídelo por escrito. Sigue leyendo sobre cambios ordenados en [empresas medianas y grandes](/empresas-medianas-y-grandes/).
