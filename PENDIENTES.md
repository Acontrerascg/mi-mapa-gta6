# My Leonida · Lo que falta por confirmar

Revisado el 2026-12-30. La lista completa está en `pendientes.json`, una línea por dato. En la app esos datos se pueden usar igual, con la marca **Por confirmar** o **≈ Estimado**.

| Área | Pendientes |
| --- | ---: |
| Taller · vehículos | 45 |
| Taller · opciones por vehículo | 291 |
| Taller · precios | 47 |
| Taller · listas incompletas | 4 |
| Taller · precios estimados | 10 |
| Taller · combinaciones sin ver | 85 |
| Taller · colores exactos | 3 |
| Taller · tiendas | 3 |
| Estadísticas · carros | 177 |
| Estadísticas · efecto de piezas de carro | 36 |
| Estadísticas · piezas de arma | 62 |
| Estadísticas · armas con piezas estimadas | 51 |
| Estadísticas · armas sin barras | 13 |
| Ropa · tienda o precio | 200 |
| Ropa · vista en personajes o guardarropa | 417 |
| Tiendas · sucursales sin punto | 31 |
| **Total** | **1475** |

## Qué lleva cada línea

- `que`: el vehículo, la pieza, el arma o la prenda.
- `sabemos`: lo que ya consta, o la suposición que usa la app.
- `falta`: el dato que hay que buscar.
- `prioridad`: 1 es lo que más se nota, 3 lo que menos.
- `valor`: vacío (`null`) hasta que alguien lo confirme.
- `fuentes`: enlaces donde se vio.

## Cómo completar un dato

1. Busca la línea en `pendientes.json`.
2. Escribe el dato en `valor`, el enlace en `fuentes` y la fecha en `revisado`.
3. Corre `python3 qa/pendientes.py`. Revisa el formato, pasa el dato a la app y quita la marca. Con `--ver` solo muestra lo que cambiaría.

| `aplica.tipo` | Qué se escribe en `valor` |
| --- | --- |
| `precio`, `precio-lista` | `350` o `[350, 600]` si es un rango |
| `vehiculo` | `true` si los talleres lo aceptan, `false` si no |
| `opciones`, `lista` | `[["Nombre", 350], ["Otro nombre", 500]]` |
| `opcion` | `true` si existe, `false` para quitarla |
| `tonos` | `["Nombre del tono", "Otro tono"]` |
| `stats-carro` | `[speed, acceleration, asphalt, offroad, strength, rating, ratingOffroad]` |
| `efecto-carro` | `[speed, acceleration, asphalt, offroad]` |
| `efecto-arma` | `[accuracy, handling, range]` |
| `efectos-arma` | `{"Nombre de la pieza": [accuracy, handling, range]}` |
| `ropa` | `{"precio": 45, "tienda": "Suburban"}` |
| `ropa-varios` | `{"Nombre del color": {"precio": 45, "tienda": "Suburban"}}` |

Las líneas sin `aplica` necesitan un cambio a mano.

## Límites

- Los datos de ropa que solo aparecen en GTAFits se dejan sin copiar: sus términos lo prohíben. Hay que leerlos en el juego.
- Una suposición nunca pasa a confirmada sin una fuente o una captura del juego.
