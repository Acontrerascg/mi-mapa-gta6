# My Leonida

Mapa comunitario en español para GitHub Pages. Abre la raíz del sitio en Safari y usa Compartir → Agregar a la pantalla de inicio. Para probarlo en PC ejecuta `python -m http.server 8080` desde esta carpeta y abre http://localhost:8080/. Para actualizar el mapa offline cambia la versión en sw.js (y las marcas que comprueba) y cierra las ventanas anteriores.

## Explorar

La primera visita pregunta el idioma y el capítulo; Ajustes permite cambiarlos. Los nombres se ven siempre salvo que actives «Ocultar nombres con spoilers». El filtro usa requisitos explícitos de la comunidad y una regla conservadora de capítulo 3 para las dos series de grafitis. No es una guía exhaustiva de desbloqueos. Las fotos se solicitan a la fuente solo al abrir las pistas y necesitan conexión. Los textos originales pueden estar en inglés y revelar detalles.

Se puede buscar por nombre, zona y nota. El contador inferior usa las capas activas, Progreso usa todo el catálogo permitido. El porcentaje es el de marcadores encontrados, no el porcentaje de territorio recorrido. Las etiquetas de zonas y calles son aproximadas y parciales.

## Ruta

Selecciona las paradas en las fichas. Pulsa Ruta, sitúa el origen y ordena hasta 12 paradas por proximidad. El trazado usa A* en vías comunitarias simplificadas. Puede unir vías paralelas o pasos elevados y no considera tráfico ni sentidos. Las líneas discontinuas solo unen puntos. Marca una parada como encontrada para recalcular.

## Vista 3D y calidad

`mallas.js` guarda las mallas de los modelos 3D y se descarga aparte, para que el mapa abra antes. `edificios.js` contiene el motor WebGL2 y dibuja suelo, relieve, modelos y helipuertos con la misma cámara ortográfica de siempre. `explore.js` conserva la cámara, los gestos, las etiquetas y un respaldo completo en Canvas 2D con las mismas mallas. Se usa solo si no hay WebGL2, si el navegador avisa de un rendimiento muy bajo o si se activa Apariencia → 3D sin aceleración gráfica. Para probar, `?motor=gpu` o `?motor=canvas` fuerzan uno en esa visita.

Low, Mid y High se guardan por dispositivo. Mid es el nivel inicial. Las teselas de origen llegan a 64 píxeles por unidad del mapa. Al acercar más, High define mejor los bordes, pero no añade detalle que la imagen no tiene.

## Azul de los edificios

Apariencia → Intensidad del azul tiene Original, Realzado (inicial) y Fuerte. Realza las huellas que el mapa comunitario ya dibuja en azul. No confirma que se pueda entrar. Las entradas verificadas se registran por ID y con fuente en `entradas.js`, que hoy está vacío. Tras editarlo, cambia también la versión en `sw.js`, `index.html`, `explore.js` y `edificios.js`.

## Guía

El botón Guía abre tres pestañas. **Catálogo** tiene 8.104 fichas repartidas en Tiendas, Actividades, Misiones y encuentros, Secretos y Mis puntos; la ropa, los accesorios, las armas y parte de los vehículos muestran la imagen del artículo enlazada desde GTA6Help, y otras fichas una captura comunitaria de Open GTA 6 Map. **Tips** reúne controles, consejos, dinero, romance, trofeos y pesca. En Tips están también **TV y consola**, que calcula los ajustes por combinación, y **Radio**, con `datos-radio.json`. **Cómo usar** explica cada sección y cada icono, con «Probar» para abrirlos. `catalogo-datos.js` es el índice y `datos-*.json` guarda una categoría por archivo, que se descarga solo al abrirla y queda disponible sin conexión. «Guardar todo el catálogo» descarga el resto.

El avance y los favoritos usan el guardado de siempre: entran en Exportar, Restaurar y Supabase con el prefijo `cat:`. Si una ficha equivale a un marcador del mapa, ambos comparten estado. Las cartas repetidas cuentan una vez.

La carpeta `qa/` está en el kit de entrega, no en el repositorio. Para cargar otra tanda: `python qa/base_datos.py CARPETA` con los JSON por categoría y `puntos.csv`. El archivo en inglés se genera aparte, a partir de los mismos datos. Valida, compacta y comprueba que nada cambió. Después sube la versión en `sw.js`, `index.html` y las marcas `revision` y `version65` de los `.js`.

## Build

Build arma carros, armas y outfits con piezas, precio y tiendas. Los datos están en `datos-build.json` y `datos-taller.json` (menú del taller por carro), y el código en `build.js`. Usa la ventana, el mapa y las rutas de la Guía. Los builds se guardan como notas `cat:build-…` dentro del progreso de siempre, así que viajan en Exportar, Restaurar y Supabase sin cambios en `cloud.js` ni en `supabase.sql`. Lo que no tiene precio o tienda publicada se muestra como pendiente.

**Estadísticas.** `datos-stats.json` tiene las barras de cada carro y arma con los nombres del juego, y cuánto cambia cada pieza. Lo leído en el juego sale tal cual; lo calculado lleva «≈ Estimado».

**Outfits propios.** Se guardan con la base `mi-outfit-jason` o `mi-outfit-lucia` y, en cada ranura, `ficha#color`. Los colores salen de `datos-c-estilo.json` y el surtido confirmado de cada tienda de `datos-sucursales.json`. GTAFits solo se enlaza: sus términos no permiten copiar datos.

**Por confirmar.** Las opciones sin comprobar se pueden usar, siempre con su marca. La lista completa está en `pendientes.json` y `PENDIENTES.md` explica cómo completarla.

## Spoilers

Tres niveles, en la Guía y en Ajustes. **Extremo** oculta lo de capítulos posteriores y lo que no tiene capítulo confirmado. **Balanceado**, el recomendado y el inicial, oculta solo lo confirmado para después. **Ver todo** no oculta nada. El nivel sale de `opts.chapter` y `opts.catUnknown`, sin claves nuevas de guardado.

## Volver

«‹» devuelve a la lista de origen en el mismo punto, y Escape hace lo mismo. Si una ficha lleva al mapa, aparece un botón para volver. Lo gestiona el bloque «volver al mismo sitio» de `extras.js`.

## Mis puntos

Arrastrar o tocar el mapa solo lo mueve. Para crear un punto usa 📍, clic derecho en PC o mantén pulsado en el teléfono. Cada punto tiene nombre, nota, icono y color, y el icono lo separa por categoría en Puntos. `icon` y `color` son campos opcionales del guardado versión 1: las copias anteriores siguen valiendo. Si abres una copia nueva en una versión vieja de la app, esa versión ignora el icono y el color.

## Computadora

El botón de pantalla completa (o la tecla F) quita las barras del navegador. Ajustes → Instalar en la computadora instala My Leonida como app web, con icono y ventana propia. Lo hace el navegador: Edge y Chrome en Windows, Mac y Linux, y Safari en Mac. No es un ejecutable.

## Idioma

Ajustes → Idioma cambia entre español e inglés. `idioma.js` sustituye los textos al mostrarlos con `datos-idioma-en.json`, que solo se descarga si se elige inglés. Tus nombres y notas no se traducen. Los nombres propios del juego quedan como están.

## Zonas, ruta, enlaces y cuenta

`extras.js` añade el filtro por ciudad o barrio (límites aproximados), pendientes y completados con ✓ o en gris, la ruta con orden óptimo por vías, los enlaces para compartir y el formulario Crear cuenta. Para que el registro funcione, en Supabase hay que permitir registros por correo y añadir la dirección del sitio en Authentication → URL Configuration. Mantén activas las políticas de supabase.sql.

## Calles y estilos

Las calles se trazan a partir de los mosaicos de GTADB y se guardan en `index.html` por tipo: autopista, avenida, calle, camino y sendero. La ruta usa esa misma red y nunca dibuja un tramo que no sea una calle; si un lugar no tiene calle cerca, lo dice. No hay datos de sentido único ni de tráfico.

Hay cuatro estilos: Game Style (también sustituye a Día), Noche, Leonida Sunset y OLED.

## Guardado y nube

Exporta tus puntos antes de actualizar. Usa siempre la misma dirección web. Mis puntos → Exportar incluye favoritos, progreso y notas. Ajustes permite recuperar el guardado anterior cuando hay espacio. La instalación en pantalla de inicio puede usar almacenamiento independiente. El JSON no contiene credenciales.

Opcionalmente crea un proyecto dedicado de Supabase, ejecuta supabase.sql una vez, crea tu usuario de correo y contraseña en Authentication y deshabilita registros abiertos para uso personal. Configura en cloud.js la URL https://<proyecto>.supabase.co y exclusivamente la clave pública sb_publishable_… del proyecto. Nunca publiques claves secretas ni service_role. Cambia la versión del caché en sw.js antes de publicar. En ambos dispositivos entra en Ajustes. La sesión se conserva en memoria y se requiere iniciar sesión de nuevo si se cierra o expira. La copia remota se revisa al guardar y cada 30 segundos con la app abierta. Las versiones divergentes se resuelven eligiendo una de las dos. Exporta antes de resolverlas. La ruta y preferencias son locales.

## Credits

Data from [Open GTA 6 Map, fbritoferreira](https://github.com/fbritoferreira/gta6), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Selection and compaction of locations.json, approximate labels from places.json and districts.json, adaptation of land, surface, roads and rails. The Guide selects, translates and groups that data, together with the guides cited on each entry. Map, names and 3D models: [GTADB.ORG](https://github.com/rolux/gtadb.org), CC BY 4.0. Location data: [GTAVIMap by jeanropke](https://jeanropke.github.io/GTAVIMap/). Map data: [GTA6Help](https://gta6help.com/map/data/), CC BY 4.0. Web map adapted from [ViceRoute](https://github.com/lociAI/gta6-leonida-community-map), MIT. [Murals](https://www.powerpyx.com/gta-6-all-1010-mural-locations) and [No Flushers](https://gameta.gg/gta6/guides/the-final-flush/). Images are linked from their source and belong to their respective owners. Leaflet, BSD 2-Clause. earcut by Mapbox, ISC. Independent fan project. Full details in LICENCIAS.txt.

## Lanzamiento

- **Borrar cuenta:** ejecuta `supabase-borrar-cuenta.sql` una vez en Supabase → SQL Editor. Hasta entonces el botón avisa de que no está activado.
- **Reportar un error:** abre un Issue ya relleno en este repositorio. Los Issues tienen que estar activados en Settings → General → Features.
- **Vista previa al compartir:** `compartir.jpg` y las etiquetas `og:` de `index.html`.
