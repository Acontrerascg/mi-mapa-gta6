# Investigación GTA VI para My Leonida · segunda tanda

Actúa como investigador y editor de datos de videojuegos. Usa búsqueda web profunda. Mi mapa de fans, My Leonida, ya tiene 6.023 fichas. Necesito **categorías nuevas** y **completar huecos**. La exactitud importa más que la cantidad.

## Reglas

1. Abre y lee cada página que cites. No inventes nombres, precios, coordenadas, códigos, capítulos ni recompensas. Si falta un dato, omite el campo y anótalo en `pendientes.md`.
2. Solo el juego publicado. Nada de filtraciones, mods, ni datos de GTA V u Online.
3. `confianza`: `confirmado` si lo dice Rockstar o coinciden dos fuentes independientes, `probable` con una buena fuente, `sin-confirmar` en el resto. Si se contradicen, explícalo.
4. Conserva el `id` de las fichas que ya existen (salen abajo entre comillas invertidas).
5. Coordenadas del sistema de Open GTA 6 Map (github.com/fbritoferreira/gta6): X 202–598, Y 206–770. Si solo hay descripción, deja `ubicaciones` vacío y explícala.
6. Fotos: enlace https con autor y permiso de uso claro. Sin permiso, no la incluyas.
7. **Edición Ultimate:** en todo lo que dependa de ella pon `exclusivo: "Ultimate Edition"`. Distingue lo exclusivo de lo que solo viene incluido y comprueba la lista oficial de Rockstar. Haz una ficha por tienda, vehículo, arma, prenda, tatuaje, actividad y guarida.
8. Pon `capitulo` (1–5) siempre que se conozca y `perdible` con su `perdibleHasta`.
9. Escribe en español con tus palabras. Conserva los nombres oficiales. No copies párrafos.

## A. Categorías nuevas

### 1. Romance y citas · `tipo: "cita"` · archivo `L-romance.json`

Todo lugar o actividad que suba la relación de Jason y Lucia, sirva de cita o desbloquee escenas o diálogo escondido.

- Por ficha: lugar y punto, nivel mínimo (1/4 a 4/4), hora, objeto necesario, con quién hay que jugar, qué ocurre, cuánto sube y si se pierde.
- `clase`: `Escena escondida`, `Diálogo escondido`, `Cita` o `Actividad`.
- Incluye también lo que **baja** la relación, los nombres de los 4 niveles y qué cambia en cada uno.
- Pistas para empezar: rueda Dock Ring, árbol Old Goliath (llevar cuchillo), Lovers Lookout y su pozo, tatuajes iguales en Inkomplete, baile de Lucia en casa de Boobie, zoológico, kayak en Emerald Springs, buceo en cuevas, paseo en bote, minigolf y piscina en forma de corazón cerca de Watson Bay.
- Fuentes para revisar: gamespot.com/articles/how-to-get-all-secret-romance-scenes-in-gta-6/, pcgamer.com/games/grand-theft-auto/gta-6-romance-jason-lucia/, gamersheroes.com (dating spots), completegta6.com/nightlife/relationship/.

### 2. Misiones escondidas · `tipo: "mision"` · archivo `M-misiones-escondidas.json`

Deben quedar **separadas de los encuentros aleatorios**. Usa esta diferencia:

- **Misión escondida:** tiene inicio concreto, varios pasos y final o recompensa, y el juego no la marca o hay que descubrirla.
- **Encuentro aleatorio:** un evento corto que aparece al pasar. Sigue como `encuentro`.
- Si un encuentro **inicia** una misión, haz la ficha de la misión y pon en ella `iniciaCon` con el `id` del encuentro. No dupliques.
- Misiones normales de Strangers & Freaks con icono visible: `clase: "Secundaria"`. Las que no salen en el mapa: `clase: "Escondida"`.
- Por ficha: cómo empieza, pasos en orden con su punto, códigos, personaje, hora, requisitos, recompensa y si se pierde.
- Pistas: The Final Flush, By Invitation Only (policía de Capri), No Paws Clause, búnkeres del presidente Russo, portal a la vieja Vice City, abducción alienígena, barco fantasma y cuchillo maldito, Skunk Ape y Kirk, isla Hyde, turistas desaparecidos, ritual de Tortoise Lake, Circles of Hell, búnker de Freddie, cementerio de mascotas, The Four Horsemen, búnker de Frampton y el portátil del apartamento.
- Fuentes para revisar: everyeasteregg.com/map/secret-missions, gtabase.com/gta-6/map/?feature=side-mission, techwiser.com/gta-6-missions/, loomgta.com/gta-6-secrets/.

### 3. Guías · `tipo: "guia"` · archivo `N-guias.json`

Guías cortas y prácticas. Cada una con `clase`, `descripcion` de una o dos frases y `obtener` como lista de pasos. Da los botones de PS5 **y** de Xbox.

- `Controles ocultos`: a pie, en vehículo, en bote y avión, combate, sigilo, cámara, teléfono y pareja. Una ficha por grupo, un control por paso.
- `Consejos ocultos`: lo que el juego no explica (rastreadores, alarmas, testigos, cámaras, máscaras, Focus, maletero, seguro, guardado, objetos que reaparecen).
- `Perfil profesional`: los cinco niveles, qué acerca a Professional, qué aleja, qué cambia en cada uno, cuál es permanente, perfil separado de Jason y Lucia y la forma más rápida de recuperarlo.
- `Dinero`: mejores métodos por capítulo con pago aproximado, riesgo, requisitos, repetibilidad, a quién vender cada cosa y qué evitar. Incluye billetes marcados y Dye Pack Jammer. Sin trucos que rompan el juego.
- `Romance`: rutina para mantener la relación en 4/4, qué responder, cada cuánto y errores comunes.
- Fuentes para revisar: pushsquare.com (secret controls), kotaku.com (control shortcuts), openleonida.com/guides/gta-vi-tips-tricks-hidden-features/, leonidahub.org (criminal profile), conquestcapped.com/guides/gta-6/criminal-profile/ y /make-money-fast/, gtabites.com/guides/gta-6-make-money-fast.

### 4. Vehículos acuáticos · `tipo: "barco"` · dentro de `A-vehiculos.json`

Hoy hay 48. Quiero **todos los modelos**: lanchas, yates, pesqueros, motos de agua, kayaks, hidrodeslizadores, veleros, submarinos y lanchas de policía o guardacostas.

- Por ficha: marca, `clase` (tipo de embarcación), plazas, dónde aparece o se compra, precio, variantes especiales, si se puede guardar y si es de la edición Ultimate.
- Sin punto todavía: Calder CB69 (`barco-calder-cb69`), Clario (`barco-clario`), Dingus Como (`barco-dingus-como`), Rugger Cretacean (`barco-rugger-cretacean`), Calder Dibnah (`barco-calder-dibnah`), Hulls Flatdeck (`barco-hulls-flatdeck`), Rugger Fortune (`barco-rugger-fortune`), Rugger Hemming (`barco-rugger-hemming`), Calder Marquis (`barco-calder-marquis`), Dingus Nepa (`barco-dingus-nepa`), Hulls Pontoon (`barco-hulls-pontoon`), Lure Predator L20S (`barco-lure-predator-l20s`), Bombora S23 CSS (`barco-bombora-s23-css`), Calder Shasa (`barco-calder-shasa`), Speeder 700 GT (`barco-speeder-700-gt`), Shitzu Squalo (`barco-shitzu-squalo`), Nagasaki Tao (`barco-nagasaki-tao`), Calder Torlan (`barco-calder-torlan`), Calder Yakuruna (`barco-calder-yakuruna`), Dingus Garda (`barco-dingus-garda`), Revolutionary Azure (`barco-revolutionary-azure`), Street Art Squalo (`barco-street-art-squalo`), Cold Case L35P (`barco-cold-case-l35p`), Rainbow Ripple L20S (`barco-rainbow-ripple-l20s`).

## B. Huecos en lo que ya existe

### Qué falta, en números

| Categoría | Fichas | Sin capítulo | Sin punto | Sin foto con permiso | Una sola fuente |
|---|---|---|---|---|---|
| A · Vehículos | 558 | 553 | 134 | 558 | 0 |
| B · Armas | 221 | 212 | 84 | 221 | 47 |
| C · Estilo | 533 | 498 | 147 | 533 | 147 |
| D · Tuneo | 15 | 14 | 0 | 15 | 0 |
| E · Encuentros | 1221 | 1211 | 5 | 1221 | 5 |
| F · Easter eggs y misterios | 340 | 340 | 8 | 340 | 5 |
| G · Coleccionables y océano | 2736 | 2730 | 0 | 2736 | 437 |
| H · Snapmatic y perdibles | 35 | 18 | 33 | 35 | 31 |
| I · Interiores | 306 | 306 | 12 | 306 | 10 |
| J · Mejoras | 17 | 6 | 7 | 17 | 0 |
| K · Guaridas y bases | 41 | 40 | 2 | 41 | 0 |

El capítulo es lo más urgente: sin él, la protección de spoilers no sabe qué ocultar.

### Prioridad 1 · Pedido y todavía incompleto

- **Entradas de edificios grandes.** Solo hay 9 y ninguna tiene punto. Faltan aeropuerto, base militar, hospitales, comisarías, hoteles, centros comerciales y oficinas: puerta exacta, piso, horario y qué hay dentro.
  - Sin punto: North Terminal · puertas de la vía (`entrada-north-terminal-puertas-de-la-via`), North Terminal · pasarela (`entrada-north-terminal-pasarela`), Portón vehicular · lado de pistas (`entrada-porton-vehicular-lado-de-pistas`), Acceso principal sur (`entrada-acceso-principal-sur`), Vestíbulo de Aichi (`entrada-vestibulo-de-aichi`), Entrada frontal de Haymarket (`entrada-entrada-frontal-de-haymarket`), Puerta trasera de la tienda (`entrada-puerta-trasera-de-la-tienda`), Puerta del apartamento 12 (`entrada-puerta-del-apartamento-12`), Abertura del techo (`entrada-abertura-del-techo`).
- **Guaridas y bases.** Falta situar: Mile Zero Air Station: Helicóptero Buzzard, Mammoth Patriot; Kingpin Bowling: Reloj Crowex Octane 'Orca'; Palmer Fishing Warehouse: Reloj Crowex Octane 'Elite'; Watson Bay Safehouse: Reloj B&G Ark Royal Quantum; Illegal Sneaker Trade: Primera caja fuerte; Southside Trap House: Reloj B&G Ark Royal Ashore; Kamar Devon Community Center: Reloj Novak Laurent Argonaut; Casa Guardia: Reloj Crowex Ambassador; Saber Shipping Facility: Reloj B&G Ark Royal Ashore; Leonida Carrier Warehouse: Reloj de lujo; Gas Station Meth Front: Caja fuerte.
  - Códigos de las cajas fuertes sin código: Backroom Weed Front, Cigar Import Front, Exotic Animals Front, Gas Station Meth Front, Hog Stars Garage, Illegal Goods Store, Industrial Weed Grow, Irons Building Supply, June Warehouse, Manatee Motel, Mill Station Radar Base, Ocean Beach Lab, Parlor Apartments, Slator Towing Inc, Sound4Sound Studio, Stash House, Vespucci Mansion, Walker Farm, Weed Grow.
- **Base militar.** Confirmar estrellas por cada acción, posición de tanques, Buzzard, APC y Patriot, y si hay otras instalaciones militares (IAA Black Site, por ejemplo).
- **Helicópteros por helipuerto.** 35 de 60 helipuertos no tienen modelo: Mariana Sheriff Helipad, Key Lento Fire Station Helipad, Tesqueta Police Station Helipad (2), Rockridge Hospital Helipad, Coast Guard Base Helipad, Dalton Island Helipad, Capri Helipad, Helipad: Kelly County, Helipad: Washington Beach, Helipad: Washington Beach #2, Helipad: Crosstown #2, Helipad: Downtown, Helipad: Downtown #2, Helipad: Downtown #3, Helipad: Little Cuba #3, Helipad: Downtown #4, Helipad: Vice City #2, Helipad: Salton, Helipad: Vice-Dale County, Helipad: Vice-Dale County #2, Helipad: Vice-Dale County #3, Helipad: Tequesta #2, Helipad: Tequesta #3, Helipad: Tequesta #4, Helipad: Tequesta #5, Helipad: Tequesta #6, Helipad: Port Vice City, Helipad: Gloriana Key, Helipad: Dalton Island #2, Port Vice City Cruise Ship Helipad, Southside Hospital Helipad, Crystal Beach Club Helipad, Leonida State Prison Helipad, Fleeca Field Stadium Helipad, Peacock Bay Condominiums Helipads.
- **Aeronaves sin punto:** Bottcher 015A (`aereo-bottcher-015a`), Bottcher 020 (`aereo-bottcher-020`), Lapwing 300-H (`aereo-lapwing-300-h`), Bottcher Duster (`aereo-bottcher-duster`), Lapwing Nimbus (`aereo-lapwing-nimbus`), Buckingham Shamal (`aereo-buckingham-shamal`), Bottcher Buzzard (`aereo-bottcher-buzzard`), Hauners Cargobob (`aereo-hauners-cargobob`), Hauners P-996 Lazer (`aereo-hauners-p-996-lazer`), Lacewing Maverick (`aereo-lacewing-maverick`).
- **Encuentros aleatorios.** 1221 de 1221 no dicen qué cambia con Jason, Lucia o ambos. Falta también cómo se activan, hora, recompensa y si se pierden.
- **Snapmatic.** Lista completa de fotos, personaje, momento y si se pierden. Hoy hay 20.
- **Ropa.** Hay 85 fichas y una fuente declara 1.796 prendas. Falta todo por tienda, precio, personaje y colores.
- **Tuneo.** Piezas y precios por taller y qué vehículos admite cada una.
- **Accesorios de armas.** Qué accesorio sirve en qué arma y dónde se consigue. Hay 25.
- **Mejoras permanentes sin punto:** Mushroom Trip (`mejora-mushroom-trip`), Collect Chemicals for Kyle (`mejora-collect-chemicals-for-kyle`), Alien Abduction (`mejora-alien-abduction`), Circles of Hell (`mejora-circles-of-hell`), Mill Station Radar Base (`mejora-mill-station-radar-base`), Shirley’s Rum (`mejora-shirleys-rum`), Wyman · puesta a punto (`mejora-wyman-puesta-a-punto`).
- **Edición Ultimate.** Hay 73 fichas marcadas. Comprobar contra la lista oficial de Rockstar qué es exclusivo y qué solo viene incluido.

### Prioridad 2 · Lo que quizá pasé por alto

El mapa no tiene fichas completas de esto (algunas solo tienen marcadores). Confirma primero que existe en el juego:

- Lista del 100 % y qué cuenta para completarlo.
- Trofeos y logros, con los que se pueden perder.
- Misiones principales: punto de inicio, capítulo, requisitos y recompensa.
- Casas y garajes: precio, capítulo, plazas y qué permiten guardar.
- Negocios que se compran y lo que producen.
- Robos a tiendas y a furgones: botín, enfriamiento y dificultad.
- Pedidos de vehículos (Randy, Moses) con lista completa.
- Caza y pesca: especies, zona, hora, cebo o arma y precio de venta.
- Dónde se vende cada objeto valioso y a mejor precio.
- Relojes y joyas de lujo: modelo, ubicación y valor.
- Retos de armas y de tiro con su recompensa.
- Emisoras y objetos ligados a una hora o al clima.

### Prioridad 3 · Vehículos, armas y estilo sin punto

**Vehículos · 100**

Declasse Akane (`carro-declasse-akane`), ’85 Dinka Blista (`carro-85-dinka-blista`), Obey 8F Drafter (`carro-obey-8f-drafter`), ’32 Vapid Hustler (`carro-32-vapid-hustler`), ’97 Maibatsu Penumbra FF (`carro-97-maibatsu-penumbra-ff`), ’55 Declasse Bobcat 500 (`carro-55-declasse-bobcat-500`), ’56 Vapid Slamvan (`carro-56-vapid-slamvan`), Declasse Vigero ZX Convertible (`carro-declasse-vigero-zx-convertible`), ’55 Vapid Stanier (`carro-55-vapid-stanier`), ’73 BF Injection (`carro-73-bf-injection`), Mer-CAN Outlaw (`carro-mer-can-outlaw`), Bravado Bison 1800 (`carro-bravado-bison-1800`), Vapid Montagne Pickup (`carro-vapid-montagne-pickup`), Vapid Sandking XL (`carro-vapid-sandking-xl`), Karin Asterope GZ (`carro-karin-asterope-gz`), Bravado Bogan (`carro-bravado-bogan`), ’19 Bravado Buffalo (`carro-19-bravado-buffalo`), ’98 Karin Feroci (`carro-98-karin-feroci`), BF Greta (`carro-bf-greta`), ’92 Willard Grouse (`carro-92-willard-grouse`), ’29 Declasse Impaler (`carro-29-declasse-impaler`), ’95 Declasse Impaler SZ (`carro-95-declasse-impaler-sz`), Vapid Lowline (`carro-vapid-lowline`), Coil Raiden (`carro-coil-raiden`), Benefactor Schafter S (`carro-benefactor-schafter-s`), ’98 Vapid Stanier (`carro-98-vapid-stanier`), Dinka Sugoi (`carro-dinka-sugoi`), Obey Tailgater S (`carro-obey-tailgater-s`), Albany V-STR (`carro-albany-v-str`), ’95 Grotti Cheetah (`carro-95-grotti-cheetah`), Vapid Aleutian (`carro-vapid-aleutian`), Karin Allander (`carro-karin-allander`), Gallivanter Baller (`carro-gallivanter-baller`), Bravado Dorado (`carro-bravado-dorado`), Declasse Granger (`carro-declasse-granger`), Bravado Gresley XT (`carro-bravado-gresley-xt`), Übermacht Rebla GTS (`carro-ubermacht-rebla-gts`), Benefactor XLS (`carro-benefactor-xls`), ’98 Declasse Burrito (`carro-98-declasse-burrito`), Vapid Shuttle (`carro-vapid-shuttle`), Bravado Sojourn (`carro-bravado-sojourn`), ’95 Willard Trotter (`carro-95-willard-trotter`), Karin Vivanite (`carro-karin-vivanite`), Maibatsu Boomazoom (`moto-maibatsu-boomazoom`), Nagasaki Carbon RS (`moto-nagasaki-carbon-rs`), Shift-E Fan-E (`moto-shift-e-fan-e`), Principe Esskey (`moto-principe-esskey`), Principe Lectro (`moto-principe-lectro`), Nagasaki Nimbe (`moto-nagasaki-nimbe`), Dinka Versus (`moto-dinka-versus`), ’95 Interstate Benson (`carro-95-interstate-benson`), Cartright Biff (`carro-cartright-biff`), Declasse D7700 (`carro-declasse-d7700`), Vapid Guardian TX2 (`carro-vapid-guardian-tx2`), Jobuilt MB2-10 (`carro-jobuilt-mb2-10`), Maibatsu Mule (`carro-maibatsu-mule`), MTL Packer (`carro-mtl-packer`), Maibatsu Caddy (`carro-maibatsu-caddy`), ’32 Vapid Golfer (`carro-32-vapid-golfer`), Lifta (`carro-lifta`), Brute Ripley (`carro-brute-ripley`), Brute Taco Van (`carro-brute-taco-van`), TH42 Telehandler (`carro-th42-telehandler`), Declasse Ambulance (`carro-declasse-ambulance`), Interstate Ambulance (`carro-interstate-ambulance`), MTL Pumper (`carro-mtl-pumper`), Brute Police Riot (`carro-brute-police-riot`), Hauners APC (`carro-hauners-apc`), Hauners Rhino Tank (`carro-hauners-rhino-tank`), Dump (`carro-dump`), B3000 Excavator (`carro-b3000-excavator`), ’99 Jack Sheepe Fieldmaster (`carro-99-jack-sheepe-fieldmaster`), Whiffler Dashound (`carro-whiffler-dashound`), Brute Rental Bus (`carro-brute-rental-bus`), Taxi (`carro-taxi`), Drifter Elegy (`carro-drifter-elegy`), Nightlight Schafter (`carro-nightlight-schafter`), Yago’s Elegy (`carro-yagos-elegy`), Pacific Manchez (`moto-pacific-manchez`), Cheshire Rebel (`carro-cheshire-rebel`), Love Buggy Outlaw (`carro-love-buggy-outlaw`), Mud Crasher Rancher (`carro-mud-crasher-rancher`), Tormentor Street Blazer (`moto-tormentor-street-blazer`), Turbo Ruiner (`carro-turbo-ruiner`), Peacock Sovereign (`moto-peacock-sovereign`), Raul’s Coquette Classic (`carro-rauls-coquette-classic`), Revival Kit Car (`carro-revival-kit-car`), Black Moth Kamacho (`carro-black-moth-kamacho`), Driveshaft Marshall (`carro-driveshaft-marshall`), Gultist Nightblade (`moto-gultist-nightblade`), Pink Sunset Baller (`carro-pink-sunset-baller`), Beer Buggy Bandito (`carro-beer-buggy-bandito`), Big Cat Furia (`carro-big-cat-furia`), Cellerica Caddy (`carro-cellerica-caddy`), Donk Versus (`moto-donk-versus`), Audacity Sanchez (`moto-audacity-sanchez`), Audacity Sandking (`carro-audacity-sandking`), Flower Child Woodland (`carro-flower-child-woodland`), Hung Carbons RS (`moto-hung-carbons-rs`), Alpha Bison (`carro-alpha-bison`).

**Armas · 84**

Klose K17 (`arma-base-klose-k17`), Duke 1922 (`arma-base-duke-1922`), Girardi ES18 (`arma-base-girardi-es18`), Klose K17 MCD (`arma-base-klose-k17-mcd`), Schlamm DRX (`arma-base-schlamm-drx`), Hawk & Little .38 (`arma-base-hawk-little-38`), Duke Mustang .357 (`arma-base-duke-mustang-357`), Scorpio Akulus (`arma-base-scorpio-akulus`), VOM Feuer VF5 (`arma-base-vom-feuer-vf5`), Deever Tech DSG (`arma-base-deever-tech-dsg`), VOM Feuer VF5C (`arma-base-vom-feuer-vf5c`), BZI Vatra (`arma-base-dzi-vatra`), ADB PD-90 (`arma-base-adb-pd-90`), Girardi Verro (`arma-base-girardi-verro`), Girardi AZ1200 (`arma-base-girardi-az1200`), Shrewsbury Drifter (`arma-base-shrewsbury-drifter`), Mason & Keen Shortstraw (`arma-base-mason-keen-shortstraw`), Goodwin Comshot 12 (`arma-base-goodwin-comshot-12`), Girardi Super400 (`arma-base-girardi-super400`), Kozlov KVGA-12 (`arma-base-kozlov-kvga-12`), Hillinger Heathen (`arma-base-hillinger-heathen`), Duke 556 (`arma-base-duke-556`), Kozlov Hind (`arma-base-kozlov-hind`), VOM Feuer VF-G1 (`arma-base-vom-feuer-vf-g1`), ADB FRA (`arma-base-adb-fra`), Hillinger M306 (`arma-base-hillinger-m306`), Fairview FF-SR (`arma-base-fairview-ff-sr`), Shrewsbury SMS-01 (`arma-base-shrewsbury-sms-01`), Fairview FF-50 (`arma-base-fairview-ff-50`), Goodwin LMG 6 (`arma-base-goodwin-lmg-6`), Deever Tech GLR40 (`arma-base-deever-tech-glr40`), Hauners H-AT (`arma-base-haunser-h-at`), Hawk & Little Morgan (`arma-base-hawk-little-morgan`), Switchblade (`arma-base-switchblade`), Flash Grenade (`arma-base-flash-grenade`), Frag Grenade (`arma-base-frag-grenade`), Assassin Nipper .38 (`arma-variante-assassin-nipper-38`), Convict Kalinga .50 (`arma-variante-convict-kalinga-50`), Black Eagle Import Kalinga .50 (`arma-variante-black-eagle-import-kalinga-50`), Russo’s 1922 (`arma-variante-russos-1922`), Money Bag 1922 (`arma-variante-money-bag-1922`), Martha’s 1922 (`arma-variante-marthas-1922`), Crabshack VF5 (`arma-variante-crabshack-vf5`), Scrapper VF5C (`arma-variante-scrapper-vf5c`), Double Cross Vatra (`arma-variante-double-cross-vatra`), Conspiracist Type 9 (`arma-variante-conspiracist-type-9`), Unpacked Comshot 12 (`arma-variante-unpacked-comshot-12`), Watcher Pro Moreland 850 (`arma-variante-watcher-pro-moreland-850`), Smuggler Gorse 425 (`arma-variante-smuggler-gorse-425`), Marabunta Grande Hobo (`arma-variante-marabunta-grande-hobo`), Drug Mule KZ-59 (`arma-variante-drug-mule-kz-59`), Cockroach Xtreme 556 (`arma-variante-cockroach-xtreme-556`), Kingfishers Laird 350 (`arma-variante-kingfishers-laird-350`), Black Eagle Import M306 TMR (`arma-variante-black-eagle-import-m306-tmr`), Redneck W-22 (`arma-variante-redneck-w-22`), Kingfishers W-22 (`arma-variante-kingfishers-w-22`), Buntosaurus Bat (`arma-variante-buntosaurus-bat`), Duval Signature ES9 (`arma-variante-duval-signature-es9`), Caminos Signature K17 (`arma-variante-caminos-signature-k17`), 24-round magazine (`accesorio-24-round-magazine-hawk-little-mediator`), 33-round magazine (`accesorio-33-round-magazine-hawk-little-mediator`), Treadbound Compact (`accesorio-treadbound-compact-hawk-little-mediator`), Treadbound Tactical (`accesorio-treadbound-tactical-hawk-little-mediator`), Aftermath Tactical (`accesorio-aftermath-tactical-hawk-little-mediator`), Alpha Defense Compact (forend) (`accesorio-alpha-defense-compact-forend-fortune-son-moreland-850`), Treadbound Compact (forend) (`accesorio-treadbound-compact-forend-fortune-son-moreland-850`), Flash Hider (`accesorio-flash-hider-hawk-little-mediator`), Deever Tech Muzzle Brake (`accesorio-deever-tech-muzzle-brake-hawk-little-mediator`), Aftermath Muzzle Brake (`accesorio-aftermath-muzzle-brake-hawk-little-mediator`), Lab Compensator (`accesorio-lab-compensator-hawk-little-mediator`), Deever Tech Suppressor (`accesorio-deever-tech-suppressor-hawk-little-mediator`), Brighthour Compact (`accesorio-brighthour-compact-hawk-little-mediator`), Convert Compact (`accesorio-convert-compact-hawk-little-mediator`), Stiff Tip Micro (`accesorio-stiff-tip-micro-hawk-little-mediator-girardi-es9`), Flexor Micro (`accesorio-flexor-micro-girardi-es9`), Brighthour Micro (`accesorio-brighthour-micro-hawk-little-mediator`), Convert Micro (`accesorio-convert-micro-hawk-little-mediator`), Stiff Tip Red Dot (`accesorio-stiff-tip-red-dot-hawk-little-mediator`), Flexor 2x Fixed Zoom (`accesorio-flexor-2x-fixed-zoom-hawk-little-mediator`), Flexor 3x Fixed Zoom (`accesorio-flexor-3x-fixed-zoom-hawk-little-mediator`), Aftermath 3-9x Variable Zoom (`accesorio-aftermath-3-9x-variable-zoom-hawk-little-mediator`), Flared (`accesorio-flared-girardi-es9`), Wood (`accesorio-wood-girardi-es9`), Competition (`accesorio-competition-girardi-es9`).

**Estilo · 8**

Baseball Cap (`gorra-baseball-cap`), Vice Beach Cap (`gorra-vice-beach-cap`), Square Shades (`lentes-square-shades`), Thick Wrap Shades (`lentes-thick-wrap-shades`), Eris Rook 1 High (`calzado-eris-rook-1-high`), Basic Cross Trainers (`calzado-basic-cross-trainers`), Cross Trainers (`calzado-cross-trainers`), Classic Tennis Shoes (`calzado-classic-tennis-shoes`).

### Datos dudosos · 81

Buscar una segunda fuente o descartar:

Bigfoot (`encuentro-random-event-002`), Redneck Shooting Party (`encuentro-random-event-003`), Wheelchair Robbery (`encuentro-random-event-010`), Escaped Prisoners (`encuentro-random-event-040`), Skunk Ape Effigy (`encuentro-random-event-097`), Former Final Chapter Member Attacked (`encuentro-random-event-116`), Non-Flusher Movement Meeting (Frank's Waffle) (`encuentro-random-event-122`), Loose Pet Tiger (`encuentro-random-event-126`), Skunk Ape Effigy (`encuentro-random-event-130`), Skunk Ape Effigy (`encuentro-random-event-131`), Skunk Ape Effigy (`encuentro-random-event-132`), Skunk Ape Effigy (`encuentro-random-event-133`), Skunk Ape Effigy (`encuentro-random-event-134`), Jacob's Tavern Robbery (`encuentro-random-event-280`), Jimmy Figgs Seaplane Base (`encuentro-random-event-282`), Drunken Sailor (`encuentro-random-event-343`), Field Fire (`encuentro-random-event-367`), Dumpster Lawyer (`encuentro-random-event-452`), Bud: Watching the Sky (`encuentro-random-event-438`), Skunk Ape Effigy (`encuentro-random-event-441`), Couch Trap Lady (`encuentro-random-event-455`), Capture Tootsie the Cow (`encuentro-random-event-459`), Final Chapter Beating (`encuentro-random-event-474`), Cops Searching a Woman (`encuentro-random-event-486`), Help a Girl with a Sofa (`encuentro-random-event-490`), Kidnapped Police Officer (`encuentro-random-event-498`), M7 Gang Warning (`encuentro-random-event-511`), Cigarette Trick (`encuentro-random-event-512`), Kyle and Tootsie (`encuentro-random-event-521`), Dumpster Lawyer (`encuentro-random-event-525`), Cool Dog on a Jet Ski (`encuentro-random-event-526`), TWO ADULT AMERICAN GATORS FIGHTING EACHOTHER (`encuentro-random-event-540`), Cyclist Confrontation (`encuentro-random-event-541`), Man Mistakes You for a Homeless Person (`encuentro-random-event-549`), Unwelcome Surprise (`encuentro-random-event-561`), Naked Man on the Beach (`encuentro-random-event-567`), Three Guys Try to Steal Your Car (`encuentro-random-event-575`), Bud the UFO Believer (`encuentro-random-event-608`), Final Chapter Ambush (`encuentro-random-event-629`), Dumpster Lawyer (`encuentro-random-event-640`), Carjacking (three men) (`encuentro-random-event-789`), Backroom Dealings (`encuentro-random-event-799`), Golden Street Performer (`encuentro-random-event-800`), Dumpster Lawyer (`encuentro-random-event-802`), Dumpster Lawyer (`encuentro-random-event-803`), MC Stash Delivery (`encuentro-random-event-837`), Police Search (`encuentro-random-event-901`), Robbed Naked Man (`encuentro-random-event-961`), Kolts Pissing on Your Car (`encuentro-random-event-973`), Final Chapter Beating (`encuentro-random-event-1086`), Final Chapter Beating (`encuentro-random-event-1168`), Final Chapter Shakes Down the M7 (`encuentro-random-event-1212`), Easter Egg: "He Must Be Found" (`easteregg-easter-egg-001`), Easter Egg: Killer Whale (`easteregg-easter-egg-007`), Easter Egg: SOS Phone Video (`easteregg-easter-egg-009`), #NoFlushers QR Code (`easteregg-easter-egg-048`), Caravan with Two Bodies (`easteregg-easter-egg-071`), Teenage Mutant Ninja Turtles Reference (`easteregg-easter-egg-095`), Splattered House (`easteregg-easter-egg-109`), Dead Fish in the Toilet (`easteregg-easter-egg-130`), Grandma's BDSM Room (`easteregg-easter-egg-211`), President Russo Memorial (`easteregg-easter-egg-210`), LISTEN + LOOK UP Graffiti (`easteregg-easter-egg-228`), Mystery Dead Deer (`easteregg-easter-egg-264`), Ledger on Mattia's Yacht (`easteregg-easter-egg-273`), "Content" Filming Room (`easteregg-easter-egg-270`), The Gliding Man (`misterio-the-gliding-man`), The bronze door (`misterio-the-bronze-door`), Hollow Earth (`misterio-hollow-earth`), SOS Island (`misterio-sos-island`), Kingfishers Stilt House (`misterio-kingfishers-stilt-house`), The town you should not see (`misterio-the-town-you-should-not-see`), Meteorite Fragment (`coleccionable-meteorite-007`), Vice City Club De Fútbol card: Emma Croydon (Gold) (`coleccionable-card-vice-city-club-de-futbol-022`), America's Next Top Hooker card: Beverly (Silver) (`coleccionable-card-americas-next-top-hooker-032`), Floor Vent Cash (`coleccionable-hidden-package-316`), Parachute (radio tower) (`coleccionable-parachuting-039`), Yellow Loot Box (`interior-yellow-loot-box-117`), Safe (Righto Cash & Carry, Hamlet) (`interior-safe-143`), Meditación sustitutiva (`mejora-meditacion-sustitutiva`), Shirley’s Rum (`mejora-shirleys-rum`).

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
- `tipo`: exactamente uno de estos: `carro`, `moto`, `barco`, `aereo`, `arma`, `accesorio`, `ropa`, `lentes`, `gorra`, `calzado`, `peinado`, `tatuaje`, `tuneo`, `encuentro`, `easteregg`, `misterio`, `coleccionable`, `oceano`, `snapmatic`, `interior`, `entrada`, `mejora`, `guarida`, `base`, `cita`, `mision`, `guia`. `con` y `personaje`: `jason`, `lucia` o `ambos`.
- `capitulo`: número de 1 a 5, o `null` si no está confirmado. Mi app lo usa para ocultar spoilers.
- `zona`: nombre del mapa, como Key Lento, La Perle o Ambrosia.
- `fuentes`: al menos una, con la página exacta.
- Omite los campos vacíos. Los valores del ejemplo son marcadores, no datos.
- Guaridas y bases: `tipo` `guarida` o `base`, la banda en `clase` y una lista `objetos` con `nombre`, `lugar`, `codigo`, `x` e `y` (vacíos si no se conocen).
- Tipos nuevos en esta tanda: `cita`, `mision`, `guia`, `guarida` y `base`. En `mision`, los pasos van en `obtener` y sus puntos en `objetos`, con el mismo formato que las guaridas.


## Entrega

Un ZIP con un JSON por categoría (A–N, solo las que cambien), `puntos.csv` con el origen de cada punto y `pendientes.md` con lo que no pudiste confirmar y dónde buscaste. Trabaja en tandas: primero A (categorías nuevas), luego la prioridad 1, 2 y 3. Al terminar cada tanda dime cuántas fichas hiciste y qué falta.