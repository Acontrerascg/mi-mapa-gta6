# Leonida Rosa

Mapa comunitario en español para GitHub Pages. Abre la raíz del sitio en Safari y usa Compartir → Agregar a la pantalla de inicio. Para probarlo en PC ejecuta `python -m http.server 8080` desde esta carpeta y abre http://localhost:8080/. Para actualizar el mapa offline cambia la versión en sw.js y cierra las ventanas anteriores.

## Explorar

El capítulo inicial es 3. Explorar → Ajustes permite cambiarlo. Se ocultan los datos sin capítulo confirmado hasta activar la opción en Capas. El filtro usa requisitos explícitos de la comunidad y una regla conservadora de capítulo 3 para las dos series de grafitis. No es una guía exhaustiva de desbloqueos. En modo protegido los nombres de puntos adicionales se sustituyen por números. Las fotos se solicitan a la fuente solo al abrir las pistas y necesitan conexión. Los textos originales pueden estar en inglés y revelar detalles.

Se puede buscar por nombre, zona y nota. El contador inferior usa las capas activas, Progreso usa todo el catálogo permitido. El porcentaje es el de marcadores encontrados, no el porcentaje de territorio recorrido. Las etiquetas de zonas y calles son aproximadas y parciales.

## Ruta

Selecciona las paradas en las fichas. Pulsa Ruta, sitúa el origen y ordena hasta 12 paradas por proximidad. El trazado usa A* en vías comunitarias simplificadas. Puede unir vías paralelas o pasos elevados y no considera tráfico ni sentidos. Las líneas discontinuas solo unen puntos. Marca una parada como encontrada para recalcular.

## Guardado y nube

Exporta tus puntos antes de actualizar. Usa siempre la misma dirección web. Mis puntos → Exportar incluye favoritos, progreso y notas. Ajustes permite recuperar el guardado anterior cuando hay espacio. La instalación en pantalla de inicio puede usar almacenamiento independiente. El JSON no contiene credenciales.

Opcionalmente crea un proyecto dedicado de Supabase, ejecuta supabase.sql una vez, crea tu usuario de correo y contraseña en Authentication y deshabilita registros abiertos para uso personal. Configura en cloud.js la URL https://<proyecto>.supabase.co y exclusivamente la clave pública sb_publishable_… del proyecto. Nunca publiques claves secretas ni service_role. Cambia la versión del caché en sw.js antes de publicar. En ambos dispositivos entra en Explorar → Ajustes. La sesión se conserva en memoria y se requiere iniciar sesión de nuevo si se cierra o expira. La copia remota se revisa al guardar y cada 30 segundos con la app abierta. Las versiones divergentes se resuelven eligiendo una de las dos. Exporta antes de resolverlas. La ruta y preferencias son locales.

## Créditos

Datos de [Open GTA 6 Map, fbritoferreira](https://github.com/fbritoferreira/gta6), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Selección y compactación de locations.json, etiquetas aproximadas de places.json y districts.json, adaptación de land, surface, roads y rails. Las imágenes se enlazan desde la fuente y pertenecen a sus respectivos titulares. [Murales](https://www.powerpyx.com/gta-6-all-1010-mural-locations) y [No Flushers](https://gameta.gg/gta6/guides/the-final-flush/). Proyecto de fans independiente. Leaflet y atribuciones originales en index.html.
