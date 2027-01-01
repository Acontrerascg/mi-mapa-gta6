/* My Leonida · catalogo-datos.js · revision 8.3.0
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
   "hash": "ae02c314d1ae",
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
   "hash": "e784fbf320cb",
   "nombre": "Ropa y estilo",
   "icono": "👕",
   "nota": "Prendas, accesorios, peinados y tatuajes. El punto señala una tienda que lo vende.",
   "fichas": 2304,
   "piezas": 2304,
   "conPunto": 1600,
   "sinCapitulo": 838,
   "tipos": {
    "gorra": 346,
    "calzado": 144,
    "lentes": 124,
    "ropa": 1242,
    "peinado": 196,
    "tatuaje": 252
   },
   "capitulos": [
    1440,
    8,
    15,
    3,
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
   "hash": "dcb236dfa7f2",
   "nombre": "Easter eggs y misterios",
   "icono": "👽",
   "nota": "Un lugar ligado a un misterio puede ser solo una pista.",
   "fichas": 326,
   "piezas": 326,
   "conPunto": 318,
   "sinCapitulo": 20,
   "tipos": {
    "easteregg": 317,
    "misterio": 9
   },
   "capitulos": [
    303,
    2,
    1,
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
 "build": "b57f9079b321",
 "taller": "bc21d9748c70",
 "sucursales": {
  "hash": "2b50a7ba3c27",
  "puntos": [
   "L2757",
   "L512",
   "ammu-nation-001",
   "ammu-nation-002",
   "ammu-nation-003",
   "ammu-nation-004",
   "ammu-nation-005",
   "ammu-nation-006",
   "ammu-nation-007",
   "ammu-nation-008",
   "ammu-nation-009",
   "ammu-nation-010",
   "ammu-nation-011",
   "ammu-nation-012",
   "ammu-nation-013",
   "ammu-nation-014",
   "ammu-nation-015",
   "ammu-nation-016",
   "ammu-nation-017",
   "ammu-nation-018",
   "ammu-nation-019",
   "ammu-nation-021",
   "ammu-nation-022",
   "ammu-nation-023",
   "ammu-nation-024",
   "ammu-nation-025",
   "cafe-takeout-015",
   "clothing-001",
   "clothing-005",
   "clothing-006",
   "clothing-007",
   "clothing-008",
   "clothing-009",
   "clothing-010",
   "clothing-011",
   "clothing-012",
   "clothing-013",
   "clothing-014",
   "clothing-015",
   "clothing-016",
   "clothing-017",
   "clothing-018",
   "clothing-019",
   "clothing-020",
   "clothing-021",
   "clothing-022",
   "clothing-023",
   "clothing-024",
   "clothing-026",
   "clothing-028",
   "clothing-031",
   "clothing-032",
   "clothing-033",
   "clothing-034",
   "clothing-035",
   "clothing-036",
   "clothing-037",
   "clothing-038",
   "clothing-039",
   "clothing-040",
   "clothing-041",
   "clothing-042",
   "clothing-043",
   "clothing-045",
   "clothing-046",
   "clothing-047",
   "clothing-048",
   "clothing-049",
   "clothing-050",
   "clothing-051",
   "clothing-052",
   "clothing-053",
   "clothing-054",
   "clothing-055",
   "clothing-056",
   "clothing-057",
   "clothing-058",
   "clothing-059",
   "clothing-060",
   "clothing-061",
   "clothing-062",
   "clothing-063",
   "clothing-064",
   "clothing-065",
   "clothing-066",
   "clothing-067",
   "clothing-068",
   "clothing-069",
   "clothing-070",
   "clothing-pickups-085",
   "clothing-souvenir-001",
   "clothing-sportswear-001",
   "convenience-store-002",
   "convenience-store-009",
   "convenience-store-010",
   "convenience-store-011",
   "convenience-store-014",
   "convenience-store-016",
   "convenience-store-018",
   "convenience-store-019",
   "convenience-store-021",
   "convenience-store-022",
   "convenience-store-024",
   "convenience-store-025",
   "convenience-store-026",
   "convenience-store-027",
   "convenience-store-028",
   "convenience-store-029",
   "convenience-store-030",
   "convenience-store-031",
   "convenience-store-032",
   "convenience-store-033",
   "convenience-store-039",
   "convenience-store-040",
   "convenience-store-041",
   "convenience-store-042",
   "convenience-store-043",
   "convenience-store-044",
   "convenience-store-045",
   "convenience-store-046",
   "convenience-store-047",
   "convenience-store-048",
   "convenience-store-049",
   "convenience-store-050",
   "convenience-store-054",
   "convenience-store-055",
   "convenience-store-057",
   "convenience-store-058",
   "convenience-store-059",
   "convenience-store-061",
   "convenience-store-062",
   "convenience-store-064",
   "convenience-store-065",
   "convenience-store-066",
   "convenience-store-072",
   "convenience-store-074",
   "convenience-store-076",
   "electronics-001",
   "electronics-002",
   "electronics-003",
   "electronics-004",
   "electronics-005",
   "electronics-006",
   "electronics-007",
   "electronics-008",
   "electronics-009",
   "electronics-010",
   "electronics-011",
   "electronics-012",
   "electronics-013",
   "electronics-014",
   "electronics-015",
   "electronics-016",
   "food-and-drink-002",
   "footwear-001",
   "footwear-002",
   "footwear-003",
   "footwear-004",
   "footwear-005",
   "footwear-006",
   "footwear-007",
   "footwear-008",
   "footwear-009",
   "footwear-010",
   "footwear-011",
   "footwear-012",
   "footwear-013",
   "footwear-014",
   "footwear-015",
   "footwear-016",
   "footwear-017",
   "gas-station-059",
   "golf-002",
   "gym-001",
   "gym-006",
   "gym-007",
   "gym-008",
   "haircut-001",
   "haircut-002",
   "haircut-004",
   "haircut-005",
   "haircut-006",
   "haircut-007",
   "haircut-008",
   "haircut-009",
   "haircut-010",
   "haircut-011",
   "haircut-012",
   "haircut-013",
   "haircut-014",
   "haircut-015",
   "haircut-016",
   "haircut-017",
   "haircut-018",
   "haircut-019",
   "landmark-022",
   "landmark-026",
   "landmark-027",
   "mini-golf-002",
   "mini-golf-003",
   "phone-store-002",
   "phone-store-003",
   "random-event-028",
   "random-event-030",
   "random-event-088",
   "shooting-range-004",
   "shooting-range-014",
   "street-food-041",
   "street-food-048",
   "street-food-054",
   "street-food-117",
   "street-food-176",
   "street-food-179",
   "street-food-187",
   "tattoo-001",
   "tattoo-002",
   "tattoo-003",
   "tattoo-004",
   "tattoo-005",
   "tattoo-006",
   "tattoo-007",
   "tattoo-008",
   "tattoo-009",
   "tattoo-010",
   "tattoo-011",
   "vehicle-mod-shop-006",
   "vehicle-mod-shop-013"
  ]
 },
 "stats": "12d209165a4a"
};
