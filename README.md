# My Leonida

Mapa comunitario en español para GitHub Pages. Abre la raíz del sitio en Safari y usa Compartir → Agregar a la pantalla de inicio. Para probarlo en PC ejecuta `python -m http.server 8080` desde esta carpeta y abre http://localhost:8080/. Para actualizar el mapa offline cambia la versión en sw.js (y las marcas que comprueba) y cierra las ventanas anteriores.

## Explorar

El capítulo inicial es 3. Explorar → Ajustes permite cambiarlo. Se ocultan los datos sin capítulo confirmado hasta activar la opción en Capas. El filtro usa requisitos explícitos de la comunidad y una regla conservadora de capítulo 3 para las dos series de grafitis. No es una guía exhaustiva de desbloqueos. En modo protegido los nombres de puntos adicionales se sustituyen por números. Las fotos se solicitan a la fuente solo al abrir las pistas y necesitan conexión. Los textos originales pueden estar en inglés y revelar detalles.

Se puede buscar por nombre, zona y nota. El contador inferior usa las capas activas, Progreso usa todo el catálogo permitido. El porcentaje es el de marcadores encontrados, no el porcentaje de territorio recorrido. Las etiquetas de zonas y calles son aproximadas y parciales.

## Ruta

Selecciona las paradas en las fichas. Pulsa Ruta, sitúa el origen y ordena hasta 12 paradas por proximidad. El trazado usa A* en vías comunitarias simplificadas. Puede unir vías paralelas o pasos elevados y no considera tráfico ni sentidos. Las líneas discontinuas solo unen puntos. Marca una parada como encontrada para recalcular.

## Vista 3D y calidad

`edificios.js` contiene el motor WebGL2 y dibuja suelo, relieve, modelos y helipuertos con la misma cámara ortográfica de siempre. `explore.js` conserva la cámara, los gestos, las etiquetas y un respaldo completo en Canvas 2D con las mismas mallas. Se usa solo si no hay WebGL2, si el navegador avisa de un rendimiento muy bajo o si se activa Apariencia → 3D sin aceleración gráfica. Para probar, `?motor=gpu` o `?motor=canvas` fuerzan uno en esa visita.

Low, Mid y High se guardan por dispositivo. Mid es el nivel inicial. Las teselas de origen llegan a 64 píxeles por unidad del mapa. Al acercar más, High define mejor los bordes, pero no añade detalle que la imagen no tiene.

## Azul de los edificios

Apariencia → Intensidad del azul tiene Original, Realzado (inicial) y Fuerte. Realza las huellas que el mapa comunitario ya dibuja en azul. No confirma que se pueda entrar. Las entradas verificadas se registran por ID y con fuente en `entradas.js`, que hoy está vacío. Tras editarlo, cambia también la versión en `sw.js`, `index.html`, `explore.js` y `edificios.js`.

## Catálogo

El botón Catálogo de la barra abre 6.023 fichas en once categorías. «Guaridas y bases» sale de `qa/operaciones.py`; el resto, de la investigación. `catalogo-datos.js` es el índice y `datos/` guarda una categoría por archivo, que se descarga solo al abrirla y queda disponible sin conexión. «Guardar todo el catálogo» descarga el resto.

El avance y los favoritos usan el guardado de siempre: entran en Exportar, Restaurar y Supabase con el prefijo `cat:`. Si una ficha equivale a un marcador del mapa, ambos comparten estado. Las cartas repetidas cuentan una vez.

La carpeta `qa/` está en el kit de entrega, no en el repositorio. Para cargar otra tanda: `python qa/base_datos.py CARPETA` con los diez JSON y `puntos.csv`. Valida, compacta y comprueba que nada cambió. Después sube la versión en `sw.js`, `index.html` y las marcas `revision` y `version65` de los `.js`.

## Zonas, ruta, enlaces y cuenta

`extras.js` añade el filtro por ciudad o barrio (límites aproximados), pendientes y completados con ✓ o en gris, la ruta con orden óptimo por vías, los enlaces para compartir y el formulario Crear cuenta. Para que el registro funcione, en Supabase hay que permitir registros por correo y añadir la dirección del sitio en Authentication → URL Configuration. Mantén activas las políticas de supabase.sql.

## Guardado y nube

Exporta tus puntos antes de actualizar. Usa siempre la misma dirección web. Mis puntos → Exportar incluye favoritos, progreso y notas. Ajustes permite recuperar el guardado anterior cuando hay espacio. La instalación en pantalla de inicio puede usar almacenamiento independiente. El JSON no contiene credenciales.

Opcionalmente crea un proyecto dedicado de Supabase, ejecuta supabase.sql una vez, crea tu usuario de correo y contraseña en Authentication y deshabilita registros abiertos para uso personal. Configura en cloud.js la URL https://<proyecto>.supabase.co y exclusivamente la clave pública sb_publishable_… del proyecto. Nunca publiques claves secretas ni service_role. Cambia la versión del caché en sw.js antes de publicar. En ambos dispositivos entra en Explorar → Ajustes. La sesión se conserva en memoria y se requiere iniciar sesión de nuevo si se cierra o expira. La copia remota se revisa al guardar y cada 30 segundos con la app abierta. Las versiones divergentes se resuelven eligiendo una de las dos. Exporta antes de resolverlas. La ruta y preferencias son locales.

## Créditos

Datos de [Open GTA 6 Map, fbritoferreira](https://github.com/fbritoferreira/gta6), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Selección y compactación de locations.json, etiquetas aproximadas de places.json y districts.json, adaptación de land, surface, roads y rails. Las imágenes se enlazan desde la fuente y pertenecen a sus respectivos titulares. [Murales](https://www.powerpyx.com/gta-6-all-1010-mural-locations) y [No Flushers](https://gameta.gg/gta6/guides/the-final-flush/). Proyecto de fans independiente. Leaflet y atribuciones originales en index.html. earcut de Mapbox, licencia ISC. Detalle en LICENCIAS.txt. El catálogo selecciona, traduce y agrupa Map data from Open GTA 6 Map (fbritoferreira), CC BY 4.0, junto con las guías citadas en cada ficha.
