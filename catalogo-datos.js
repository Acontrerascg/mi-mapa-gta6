/* My Leonida · catalogo-datos.js · revision 8.0.0
   Índice del catálogo. Lo genera qa/base_datos.py; las fichas están en datos-*.json y se piden al abrirlas.
   Map data from Open GTA 6 Map (fbritoferreira), CC BY 4.0. Selección, traducción y agrupación adaptadas. */
const catalogoDatos={
 "version": 3,
 "categorias": [
  {
   "id": "K",
   "archivo": "datos-k-guaridas.json",
   "hash": "9aeffc9d4cfe",
   "nombre": "Guaridas y bases",
   "icono": "🏴",
   "nota": "Operaciones ilegales y bases, con sus objetos clave. Los códigos vienen de la comunidad.",
   "fichas": 41,
   "piezas": 41,
   "conPunto": 39,
   "sinCapitulo": 0,
   "tipos": {
    "base": 1,
    "guarida": 40
   },
   "capitulos": [
    36,
    5,
    0,
    0,
    0
   ]
  },
  {
   "id": "A",
   "archivo": "datos-a-vehiculos.json",
   "hash": "424c89da7d2e",
   "nombre": "Vehículos",
   "icono": "🚘",
   "nota": "Modelos base y variantes Standout. Muchos puntos son zonas donde puede aparecer, no apariciones fijas.",
   "fichas": 558,
   "piezas": 558,
   "conPunto": 523,
   "sinCapitulo": 38,
   "tipos": {
    "carro": 390,
    "moto": 84,
    "barco": 48,
    "aereo": 36
   },
   "capitulos": [
    481,
    2,
    33,
    3,
    1
   ]
  },
  {
   "id": "B",
   "archivo": "datos-b-armas.json",
   "hash": "be6cc49f8b5b",
   "nombre": "Armas y accesorios",
   "icono": "🎯",
   "nota": "Armas, variantes únicas y accesorios. Una pieza compatible puede no venderse en todas las tiendas.",
   "fichas": 221,
   "piezas": 221,
   "conPunto": 218,
   "sinCapitulo": 5,
   "tipos": {
    "arma": 196,
    "accesorio": 25
   },
   "capitulos": [
    193,
    9,
    7,
    6,
    1
   ]
  },
  {
   "id": "C",
   "archivo": "datos-c-estilo.json",
   "hash": "cfa142b66fef",
   "nombre": "Ropa y estilo",
   "icono": "👕",
   "nota": "Prendas, accesorios, peinados y tatuajes. El punto señala una tienda que lo vende.",
   "fichas": 2302,
   "piezas": 2302,
   "conPunto": 1552,
   "sinCapitulo": 853,
   "tipos": {
    "gorra": 346,
    "calzado": 144,
    "lentes": 124,
    "ropa": 1240,
    "peinado": 196,
    "tatuaje": 252
   },
   "capitulos": [
    1436,
    2,
    10,
    1,
    0
   ]
  },
  {
   "id": "D",
   "archivo": "datos-d-tuneo.json",
   "hash": "c5c0f70e844c",
   "nombre": "Tuneo",
   "icono": "🛠️",
   "nota": "14 talleres y un kit con plazo. Las opciones dependen del vehículo.",
   "fichas": 15,
   "piezas": 15,
   "conPunto": 15,
   "sinCapitulo": 0,
   "tipos": {
    "tuneo": 15
   },
   "capitulos": [
    15,
    0,
    0,
    0,
    0
   ]
  },
  {
   "id": "M",
   "archivo": "datos-m-misiones-escondidas.json",
   "hash": "79c74a00ee68",
   "nombre": "Misiones escondidas",
   "icono": "🗝️",
   "nota": "Tienen inicio, pasos y final, y el juego no las marca. No son encuentros aleatorios.",
   "fichas": 16,
   "piezas": 16,
   "conPunto": 15,
   "sinCapitulo": 5,
   "tipos": {
    "mision": 16
   },
   "capitulos": [
    4,
    5,
    2,
    0,
    0
   ]
  },
  {
   "id": "E",
   "archivo": "datos-e-encuentros.json",
   "hash": "64c6444e2821",
   "nombre": "Encuentros",
   "icono": "⚡",
   "nota": "Son avistamientos. Un mismo evento puede repetirse en varios lugares, por eso no hay un total por completar.",
   "fichas": 1291,
   "piezas": 1291,
   "conPunto": 1286,
   "sinCapitulo": 1177,
   "tipos": {
    "encuentro": 1291
   },
   "capitulos": [
    38,
    58,
    16,
    1,
    1
   ]
  },
  {
   "id": "F",
   "archivo": "datos-f-secretos.json",
   "hash": "788b03ca1ce6",
   "nombre": "Easter eggs y misterios",
   "icono": "👽",
   "nota": "Un lugar ligado a un misterio puede ser solo una pista.",
   "fichas": 325,
   "piezas": 325,
   "conPunto": 317,
   "sinCapitulo": 20,
   "tipos": {
    "easteregg": 316,
    "misterio": 9
   },
   "capitulos": [
    303,
    2,
    0,
    0,
    0
   ]
  },
  {
   "id": "L",
   "archivo": "datos-l-romance.json",
   "hash": "abc1636aac3c",
   "nombre": "Romance y citas",
   "icono": "💞",
   "nota": "Lugares y actividades para Jason y Lucia. Algunas escenas piden un nivel mínimo de relación.",
   "fichas": 17,
   "piezas": 17,
   "conPunto": 7,
   "sinCapitulo": 16,
   "tipos": {
    "cita": 17
   },
   "capitulos": [
    0,
    0,
    1,
    0,
    0
   ]
  },
  {
   "id": "G",
   "archivo": "datos-g-colecciones.json",
   "hash": "141acf5cb8aa",
   "nombre": "Coleccionables y océano",
   "icono": "💎",
   "nota": "Las cartas repetidas cuentan una sola vez. En varias series la fuente tiene más puntos que piezas.",
   "fichas": 2718,
   "piezas": 2624,
   "conPunto": 2718,
   "sinCapitulo": 55,
   "tipos": {
    "coleccionable": 2553,
    "oceano": 165
   },
   "capitulos": [
    2641,
    17,
    4,
    0,
    1
   ]
  },
  {
   "id": "H",
   "archivo": "datos-h-snapmatic.json",
   "hash": "78768fb349e9",
   "nombre": "Snapmatic y perdibles",
   "icono": "📸",
   "nota": "Avisos y ventanas por capítulo. Que falte un aviso no garantiza que puedas volver.",
   "fichas": 35,
   "piezas": 35,
   "conPunto": 2,
   "sinCapitulo": 17,
   "tipos": {
    "snapmatic": 20,
    "interior": 2,
    "lentes": 1,
    "ropa": 2,
    "encuentro": 9,
    "arma": 1
   },
   "capitulos": [
    6,
    5,
    5,
    1,
    1
   ]
  },
  {
   "id": "I",
   "archivo": "datos-i-interiores.json",
   "hash": "d293a237f64d",
   "nombre": "Interiores",
   "icono": "💰",
   "nota": "Hallazgos y accesos descritos por la comunidad. Una entrada sin punto solo tiene indicaciones.",
   "fichas": 352,
   "piezas": 352,
   "conPunto": 342,
   "sinCapitulo": 1,
   "tipos": {
    "entrada": 55,
    "interior": 297
   },
   "capitulos": [
    350,
    0,
    1,
    0,
    0
   ]
  },
  {
   "id": "J",
   "archivo": "datos-j-mejoras.json",
   "hash": "42a5fccc341d",
   "nombre": "Mejoras permanentes",
   "icono": "💪",
   "nota": "Incluye pasos y alternativas. No todas las mejoras se suman.",
   "fichas": 17,
   "piezas": 17,
   "conPunto": 17,
   "sinCapitulo": 3,
   "tipos": {
    "mejora": 17
   },
   "capitulos": [
    7,
    6,
    1,
    0,
    0
   ]
  },
  {
   "id": "N",
   "archivo": "datos-n-guias.json",
   "hash": "5914f390ca1a",
   "nombre": "Tips",
   "icono": "💡",
   "nota": "Guías cortas. Botones en orden PS5 / Xbox.",
   "fichas": 193,
   "piezas": 193,
   "conPunto": 49,
   "sinCapitulo": 31,
   "tipos": {
    "guia": 193
   },
   "clases": {
    "Controles ocultos": 9,
    "Romance": 1,
    "Perfil profesional": 1,
    "Dinero": 5,
    "Consejos ocultos": 1,
    "Armas": 1,
    "Snapmatic": 1,
    "Ultimate Edition": 3,
    "Progreso": 4,
    "Pesca": 2,
    "Vivienda": 5,
    "Venta de botín": 14,
    "Pedido de vehículo": 27,
    "Historia principal": 118,
    "Exploración": 2
   },
   "capitulos": [
    32,
    29,
    54,
    36,
    11
   ]
  }
 ],
 "inicia": {
  "encuentro-random-event-065": "mision-no-paws-clause",
  "encuentro-random-event-093": "mision-ghost-ship-cursed-knife",
  "encuentro-random-event-387": "mision-hyde-island-manhunt",
  "encuentro-random-event-110": "mision-freddies-bunker"
 },
 "origenes": {
  "ahol-street-art": [
   "G"
  ],
  "ammu-nation": [
   "B",
   "C"
  ],
  "base-jump": [
   "G"
  ],
  "book-swap": [
   "G"
  ],
  "bus-stop": [
   "I"
  ],
  "card-americas-next-top-hooker": [
   "G"
  ],
  "card-backyard-wrestling": [
   "G"
  ],
  "card-delights": [
   "G"
  ],
  "card-ed-comics": [
   "G"
  ],
  "card-legends-of-ratface": [
   "G"
  ],
  "card-liberty-city-penetrators": [
   "G"
  ],
  "card-liberty-city-swingers": [
   "G"
  ],
  "card-liberty-city-wrath": [
   "G"
  ],
  "card-los-santos-corkers": [
   "G"
  ],
  "card-los-santos-panic": [
   "G"
  ],
  "card-los-santos-pounders": [
   "G"
  ],
  "card-right-wing": [
   "G"
  ],
  "card-vice-city-club-de-futbol": [
   "G"
  ],
  "card-vice-city-flamingos": [
   "G"
  ],
  "card-vice-city-manatees": [
   "G"
  ],
  "card-vice-city-narcos": [
   "G"
  ],
  "clothing": [
   "C",
   "I",
   "N"
  ],
  "clothing-pickups": [
   "C"
  ],
  "cocaine-flamingo": [
   "G"
  ],
  "collectible-card": [
   "G"
  ],
  "comics": [
   "G"
  ],
  "convenience-store": [
   "C"
  ],
  "doubloon": [
   "G"
  ],
  "drone-race": [
   "G"
  ],
  "easter-egg": [
   "C",
   "F",
   "G",
   "I",
   "J",
   "L",
   "M"
  ],
  "electronics": [
   "C"
  ],
  "fence": [
   "N"
  ],
  "fishing": [
   "G"
  ],
  "footwear": [
   "C"
  ],
  "gas-station": [
   "C"
  ],
  "gym": [
   "C",
   "I"
  ],
  "haircut": [
   "C",
   "N"
  ],
  "hidden-package": [
   "C",
   "F",
   "G",
   "I",
   "J"
  ],
  "knife-flight": [
   "G"
  ],
  "landmark": [
   "I",
   "L"
  ],
  "luxury-watch": [
   "G",
   "I"
  ],
  "magazine": [
   "G"
  ],
  "marina": [
   "A"
  ],
  "meditation": [
   "J"
  ],
  "meteorite": [
   "G",
   "I"
  ],
  "mini-golf": [
   "L"
  ],
  "parachuting": [
   "G"
  ],
  "public-transport": [
   "I"
  ],
  "random-event": [
   "E",
   "F",
   "I",
   "J",
   "M"
  ],
  "safe": [
   "I",
   "K",
   "M"
  ],
  "shipwreck": [
   "G"
  ],
  "shooting-range": [
   "B",
   "J"
  ],
  "standout-vehicle": [
   "A",
   "K",
   "M",
   "F",
   "G"
  ],
  "stunt-jump": [
   "G"
  ],
  "style-magazine": [
   "G"
  ],
  "tattoo": [
   "C",
   "L",
   "N"
  ],
  "treasure": [
   "G"
  ],
  "under-the-bridge": [
   "G"
  ],
  "underwater": [
   "G"
  ],
  "unique-weapon": [
   "B",
   "K",
   "M"
  ],
  "vehicle-mod-shop": [
   "C",
   "D"
  ],
  "vehicle-request": [
   "N",
   "M"
  ],
  "vehicle-spawn": [
   "A",
   "K",
   "F",
   "G"
  ],
  "waink-landmark": [
   "G",
   "L",
   "M"
  ],
  "waink-sculpture": [
   "G"
  ],
  "weapon-spawn": [
   "B",
   "K"
  ],
  "yellow-loot-box": [
   "I"
  ],
  "wyman-car": [
   "M"
  ],
  "vice-city-portal": [
   "M"
  ],
  "side-mission": [
   "M",
   "J"
  ],
  "safehouse": [
   "M"
  ],
  "garage": [
   "M"
  ],
  "hunting": [
   "F"
  ],
  "mural": [
   "G"
  ],
  "waink-curiosity": [
   "G"
  ],
  "waink-noflusher": [
   "G"
  ]
 },
 "une": {
  "easteregg-easter-egg-124": "easteregg-easter-egg-123",
  "easteregg-easter-egg-125": "easteregg-easter-egg-123",
  "easteregg-easter-egg-126": "easteregg-easter-egg-123",
  "easteregg-easter-egg-127": "easteregg-easter-egg-123",
  "easteregg-easter-egg-149": "mision-president-russos-bunkers",
  "easteregg-easter-egg-151": "mision-president-russos-bunkers",
  "easteregg-easter-egg-325": "mision-president-russos-bunkers",
  "easteregg-easter-egg-081": "mision-old-vice-city-malibu-club",
  "easteregg-easter-egg-082": "mision-old-vice-city-malibu-club",
  "easteregg-easter-egg-083": "mision-old-vice-city-malibu-club",
  "easteregg-easter-egg-085": "mision-old-vice-city-malibu-club",
  "easteregg-easter-egg-074": "mision-ghost-ship-cursed-knife",
  "easteregg-easter-egg-075": "mision-ghost-ship-cursed-knife",
  "easteregg-easter-egg-231": "mision-gellhorns-missing-tourists",
  "easteregg-easter-egg-261": "mision-gellhorns-missing-tourists",
  "wyman-67-transgressor-1": "mision-wyman-coches",
  "wyman-67-transgressor-2": "mision-wyman-coches",
  "guia-67-transgressor-wyman-s-request": "mision-wyman-coches",
  "wyman-67-transgressor-3": "mision-wyman-coches",
  "wyman-70-riata-1": "mision-wyman-coches",
  "wyman-70-riata-2": "mision-wyman-coches",
  "wyman-70-riata-3": "mision-wyman-coches",
  "wyman-64-mamba-gt-1": "mision-wyman-coches",
  "guia-mamba-gt-shell-wyman-s-request": "mision-wyman-coches",
  "wyman-64-mamba-gt-2": "mision-wyman-coches",
  "wyman-64-mamba-gt-3": "mision-wyman-coches",
  "wyman-64-mamba-gt-4": "mision-wyman-coches",
  "wyman-reynolds-kit-car-1": "mision-wyman-coches",
  "wyman-reynolds-kit-car-2": "mision-wyman-coches",
  "wyman-reynolds-kit-car-3": "mision-wyman-coches",
  "wyman-reynolds-kit-car-4": "mision-wyman-coches",
  "wyman-reynolds-kit-car-5": "mision-wyman-coches",
  "coleccionable-waink-no-flusher-tag-ocean-beach-10": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-049": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-ocean-beach-9": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-050": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-ocean-beach-8": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-051": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-ocean-beach-7": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-052": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-ocean-beach-6": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-053": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-ocean-beach-5": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-054": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-ocean-beach-4": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-046": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-ocean-beach-3": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-056": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-ocean-beach-2": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-noflusher-002": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-ocean-beach-1": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-055": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-washington-beach-5": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-057": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-washington-beach-4": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-058": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-washington-beach-3": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-066": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-washington-beach-2": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-curiosity-060": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-no-flusher-tag-washington-beach-1": "coleccionable-grafitis-no-flushers",
  "coleccionable-waink-noflusher-001": "coleccionable-grafitis-no-flushers",
  "coleccionable-mural-001": "coleccionable-murales-1010",
  "coleccionable-mural-002": "coleccionable-murales-1010",
  "coleccionable-mural-003": "coleccionable-murales-1010",
  "coleccionable-mural-004": "coleccionable-murales-1010",
  "coleccionable-mural-005": "coleccionable-murales-1010"
 },
 "tambien": {
  "Pedido de vehículo": [
   "M",
   "mision-wyman-coches"
  ]
 },
 "build": "b57f9079b321"
};
