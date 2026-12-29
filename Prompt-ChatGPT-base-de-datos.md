# Investigación: base de datos de GTA VI para My Leonida

Actúa como investigador y editor de datos de videojuegos. Usa búsqueda web profunda. Necesito una base de datos de **Grand Theft Auto VI** verificable y en JSON para mi mapa de fans, My Leonida. La exactitud importa más que la cantidad. Mi app rechaza las fichas sin fuente.

## Reglas

1. Abre y lee cada página que cites. No cites resultados que no abriste.
2. No inventes nombres, precios, coordenadas, capítulos, requisitos, recompensas ni fotos. Si falta un dato, omite el campo.
3. Usa solo el juego publicado. Descarta filtraciones, rumores, conceptos, mods y datos de GTA V o GTA Online, salvo que la fuente diga que aplican a GTA VI.
4. Orden de fuentes: Rockstar Games (sitio, soporte, Newswire, Social Club y guía oficial, si existe), luego mapas y guías especializadas con autor y fecha, y después wikis. Foros, Reddit y videos sirven como apoyo. Indica si un dato cambió con un parche.
5. `confianza`: `confirmado` si lo dice Rockstar o coinciden dos fuentes independientes, `probable` con una sola fuente buena, `sin-confirmar` en el resto. Dos sitios que se copian cuentan como uno.
6. Si las fuentes se contradicen, explícalo en el informe y no elijas al azar.
7. Escribe en español con tus palabras. Conserva los nombres oficiales en su idioma original. No copies párrafos.
8. Fotos: enlace directo https, autor y permiso de uso. Prioriza imágenes oficiales o con licencia clara. Si no sabes el permiso, no la incluyas y anota la página en el informe.

## Qué investigar

| `tipo` | Contenido |
|---|---|
| `carro` `moto` `barco` `aereo` | Todos los vehículos: marca, clase, precio, dónde comprarlo o encontrarlo, exclusivos |
| `arma` `accesorio` | Todas las armas y accesorios: cómo comprarlas, encontrarlas o desbloquearlas, precio, tienda |
| `ropa` `lentes` `gorra` `calzado` | Prendas y exclusivas de cada tienda, misión o edición |
| `peinado` `tatuaje` | Peinados y tatuajes, y en qué local está cada uno |
| `tuneo` | Modificaciones exclusivas de cada taller, y qué taller las tiene |
| `encuentro` | Encuentros aleatorios: lugar preciso, activador, hora, clima, quién puede hacerlo, si se repite |
| `easteregg` `misterio` | Pistas, pasos y estado (resuelto o abierto) |
| `coleccionable` `oceano` | Coleccionables y puntos submarinos, con total por serie |
| `snapmatic` | Cosas que se pueden perder si no se revisa Snapmatic, y sus puntos en el mapa. Explica qué foto o mensaje avisa y hasta cuándo |
| `interior` | Objetos de valor dentro de edificios: piso, habitación, valor y si reaparecen |
| `entrada` | Entradas de edificios grandes a los que se puede entrar, como el aeropuerto o la base militar. Una ficha por puerta, con `edificio` y `acceso` (horario, requisito, riesgo de búsqueda policial) |
| `mejora` | Actividades que suben estadísticas de forma permanente: cuál, cuánto y a qué personaje. Aclara si es temporal |

Además:

- **Perdibles por capítulo.** Marca `perdible:true` y explica en `perdibleHasta` qué misión o decisión lo cierra.
- **Jason, Lucia o ambos.** Donde el resultado cambie según quién lo complete, llena `resultados` con una entrada por opción para compararlas. No la uses si el resultado es igual o no está comprobado.

## Coordenadas

Usa el sistema de **Open GTA 6 Map** (github.com/fbritoferreira/gta6): `x` entre 202 y 598, `y` entre 206 y 770, con `y` hacia el sur. Su archivo `public/data/locations.json` sirve de referencia, con licencia CC BY 4.0.

- Si tomas un punto de ahí, copia `x` e `y` sin redondear y cítalo.
- Si la fuente usa otro sistema, convierte solo con al menos 3 lugares conocidos en ambos mapas y márcalo `aproximada`. Explica la conversión.
- Si solo hay una descripción, deja `ubicaciones` vacío y escribe la referencia en `descripcion`. No estimes a ojo.
- `exacta` significa que la fuente señala ese punto preciso.

## Formato

JSON válido UTF-8, sin comentarios. Un archivo por grupo, de menos de 2 MB:

```json
{
  "version": 1,
  "fichas": [
    {
      "id": "tipo-nombre-corto",
      "tipo": "carro",
      "nombre": "Nombre oficial",
      "marca": "",
      "clase": "",
      "capitulo": null,
      "perdible": false,
      "perdibleHasta": "",
      "exclusivo": "",
      "descripcion": "",
      "obtener": ["Paso 1", "Paso 2"],
      "activador": "",
      "precio": "",
      "tienda": "",
      "edificio": "",
      "acceso": "",
      "resultados": [
        {"con": "jason", "texto": "", "recompensa": ""},
        {"con": "lucia", "texto": "", "recompensa": ""},
        {"con": "ambos", "texto": "", "recompensa": ""}
      ],
      "mejora": {"stat": "", "cantidad": "", "personaje": "ambos"},
      "ubicaciones": [{"x": 0, "y": 0, "zona": "Key Lento", "precision": "exacta"}],
      "fotos": [{"url": "https://", "credito": "", "permiso": ""}],
      "fuentes": [{"url": "https://", "nombre": "", "oficial": false}],
      "confianza": "confirmado"
    }
  ]
}
```

- `id`: único y permanente, de 3 a 80 caracteres, solo minúsculas sin acentos, números y guiones.
- `tipo`: exactamente uno de la tabla. `con` y `personaje`: `jason`, `lucia` o `ambos`.
- `capitulo`: número de 1 a 5, o `null` si no está confirmado. Mi app lo usa para ocultar spoilers.
- `zona`: nombre del mapa, como Key Lento, La Perle o Ambrosia.
- `fuentes`: al menos una, con la página exacta.
- Omite los campos vacíos. Los valores del ejemplo son marcadores, no datos.

## Forma de trabajo

1. Empieza con una tabla de las mejores fuentes: qué cubren, fecha, si son oficiales y qué totales declaran.
2. Entrega por tandas y no resumas para terminar antes: A vehículos, B armas y accesorios, C ropa, lentes, gorras, calzado, peinados y tatuajes, D tuneo por taller, E encuentros, F easter eggs y misterios, G coleccionables y océano, H Snapmatic y perdibles, I interiores y entradas, J mejoras permanentes.
3. Dame cada tanda como archivo `.json` descargable. Antes de entregarlo, comprueba con código que el JSON es válido y que no hay `id` repetidos, tipos desconocidos, fichas sin fuente ni coordenadas fuera de rango.
4. Con cada tanda incluye un informe breve: fichas encontradas frente al total declarado por las fuentes, cuántas tienen ubicación, foto y capítulo, contradicciones y lo que falta. No digas que un catálogo está completo si no puedes compararlo con un total fiable.
5. Si te quedas sin espacio, para al final de una ficha completa y dime el último `id`. Cuando escriba «sigue», continúa desde ahí sin repetir.

Empieza con la tabla de fuentes y la tanda A.
