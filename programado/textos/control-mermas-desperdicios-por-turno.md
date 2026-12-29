---
nicho: manufactura
tipo: como
titulo: "Control de mermas y desperdicios: cómo encontrar en qué turno se pierde el material"
seoTitulo: "Control de mermas y desperdicios: en qué turno se pierde"
seoDescripcion: "Cómo hacer un control de mermas y desperdicios que muestre en qué turno, máquina y producto se pierde material, y qué revisar antes de culpar a las personas."
respuesta: "Para encontrar dónde se pierde el material, registra cada merma con cuatro datos: peso, motivo, máquina y turno. Luego compara contra lo que la receta permite. La diferencia por turno te dice dónde mirar; el motivo te dice qué corregir."
tldr:
  - "Separa la merma normal del proceso de la que se puede evitar; solo la segunda es una fuga."
  - "Pesa, no estimes: «unos diez kilos» no se puede comparar entre turnos."
  - "Un turno con más merma puede estar haciendo los productos más difíciles; compara siempre el mismo producto."
  - "Si la receta está vieja, el control señalará culpables que no existen."
faq:
  - pregunta: "¿Qué diferencia hay entre merma y desperdicio?"
    respuesta: "La merma es la pérdida esperable del proceso, como el recorte de una plancha. El desperdicio es lo que se pudo evitar, como un lote mal cortado."
  - pregunta: "¿Con qué frecuencia se revisa?"
    respuesta: "Los motivos, cada semana. El porcentaje por producto, cada mes, para que un mal día no distorsione la lectura."
  - pregunta: "¿Qué hago con la merma que se vende o se reutiliza?"
    respuesta: "Regístrala también, con su destino. Si no aparece, el costo del producto sale más alto de lo real y nadie controla esa salida."
fecha: 2027-03-07
portadaAlt: "Tiras de metal sobrantes apiladas"
fuentes:
  - titulo: "Vinton Steel: factores de consumo y control de inventario"
    fuente: "NIST"
    url: "https://www.nist.gov/mep/successstories/2025/revising-consumption-factors-and-inventory-control-leads-cost-savings"
---

A fin de mes faltan 600 kilos de material. Todos coinciden en que es mucho y nadie sabe explicarlo. El turno de día mira al de noche. El de noche dice que recibe la máquina descalibrada. Sin un registro por turno, la conversación termina ahí, y el mes siguiente se repite.

## Dos pérdidas distintas

Todo proceso pierde algo. Una plancha deja recortes, una mezcla se pega al tanque, un arranque consume las primeras piezas. Eso es merma normal y debería estar en la receta. Lo que interesa es el resto.

| Tipo | Ejemplo | Qué se hace |
|---|---|---|
| Normal | Recorte por la forma de la pieza | Se incluye en la receta y se vigila |
| De arranque | Primeras piezas tras un cambio | Se reduce agrupando pedidos |
| Evitable | Corte fuera de medida | Se busca la causa |
| Sin explicación | Diferencia entre almacén y planta | Se investiga primero |

## Cuatro datos en el momento

Una balanza junto a la línea y una pantalla con cuatro campos: peso, motivo, máquina y turno. Quien descarta, registra. Si toma más de medio minuto, se dejará para después y después no existe.

## Cómo se lee: un ejemplo

| Turno | Producto | Kilos usados | Merma | Porcentaje |
|---|---|---|---|---|
| Día | Bolsa A | 2,000 | 60 | 3 % |
| Noche | Bolsa A | 1,800 | 126 | 7 % |
| Noche | Bolsa B | 900 | 81 | 9 % |
| Día | Bolsa B | 1,000 | 88 | 8.8 % |

A simple vista el turno noche pierde más. Mirando por producto aparece otra cosa: con la bolsa B los dos turnos pierden casi lo mismo, así que el problema es el producto. Con la bolsa A la diferencia sí es del turno, y el siguiente paso es ver los motivos: tal vez arrancan con la máquina fría.

## Antes de señalar a alguien, revisa la receta

Vinton Steel, una acerera de Texas, trabajaba con [factores de consumo que ya no correspondían a la realidad](https://www.nist.gov/mep/successstories/2025/revising-consumption-factors-and-inventory-control-leads-cost-savings). El resultado era comprar de más unos insumos y quedarse corto en otros, con estimaciones que había que rehacer una y otra vez. El equipo que la ayudó empezó por recalcular los consumos con datos reales de producción.

Si tu receta permite 3 % y el proceso, bien hecho, pierde 5 %, cada turno aparecerá en rojo para siempre. La gente aprende pronto a ignorar un control que siempre la acusa.

## Las tres preguntas de la reunión semanal

1. ¿Qué motivo sumó más kilos esta semana?
2. ¿Está concentrado en una máquina, un producto o un turno?
3. ¿Qué se probará esta semana y quién lo hará?

Una sola prueba por semana basta. Cambiar tres cosas a la vez impide saber cuál sirvió.

## Conectar la balanza con lo demás

El registro gana valor cuando se cruza con dos datos que ya tienes: lo que almacén entregó a la orden y lo que la orden produjo. Si entraron 2,000 kilos, salieron 1,850 en producto y se registraron 60 de merma, hay 90 kilos sin explicación. Ese número, que hoy aparece a fin de mes, puede verse al cerrar cada orden.

Cruzar esos tres puntos sin que nadie los transcriba es una [automatización de back office](/servicios/automatizacion-back-office/) acotada, buena para empezar. En [manufactura](/industrias/manufactura/) verás cómo se conecta con costos y calidad.
