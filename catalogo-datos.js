/* My Leonida · catalogo-datos.js · revision 7.1.0
   Índice del catálogo. Lo genera qa/base_datos.py; las fichas están en datos-*.json y se piden al abrirlas.
   Map data from Open GTA 6 Map (fbritoferreira), CC BY 4.0. Selección, traducción y agrupación adaptadas. */
const catalogoDatos={
 "version": 3,
 "categorias": [
  {
   "id": "K",
   "archivo": "datos-k-guaridas.json",
   "hash": "52a929ce3457",
   "nombre": "Guaridas y bases",
   "icono": "🏴",
   "nota": "Operaciones ilegales y bases, con sus objetos clave. Los códigos vienen de la comunidad.",
   "fichas": 41,
   "piezas": 41,
   "conPunto": 39,
   "sinCapitulo": 37,
   "tipos": {
    "base": 1,
    "guarida": 40
   }
  },
  {
   "id": "A",
   "archivo": "datos-a-vehiculos.json",
   "hash": "c4b20b5cc52c",
   "nombre": "Vehículos",
   "icono": "🚘",
   "nota": "Modelos base y variantes Standout. Muchos puntos son zonas donde puede aparecer, no apariciones fijas.",
   "fichas": 558,
   "piezas": 558,
   "conPunto": 523,
   "sinCapitulo": 548,
   "tipos": {
    "carro": 390,
    "moto": 84,
    "barco": 48,
    "aereo": 36
   }
  },
  {
   "id": "B",
   "archivo": "datos-b-armas.json",
   "hash": "c77c0110a0e9",
   "nombre": "Armas y accesorios",
   "icono": "🎯",
   "nota": "Armas, variantes únicas y accesorios. Una pieza compatible puede no venderse en todas las tiendas.",
   "fichas": 221,
   "piezas": 221,
   "conPunto": 218,
   "sinCapitulo": 204,
   "tipos": {
    "arma": 196,
    "accesorio": 25
   }
  },
  {
   "id": "C",
   "archivo": "datos-c-estilo.json",
   "hash": "f5890c306800",
   "nombre": "Ropa y estilo",
   "icono": "👕",
   "nota": "Prendas, accesorios, peinados y tatuajes. El punto señala una tienda que lo vende.",
   "fichas": 2302,
   "piezas": 2302,
   "conPunto": 1552,
   "sinCapitulo": 2259,
   "tipos": {
    "gorra": 346,
    "calzado": 144,
    "lentes": 124,
    "ropa": 1240,
    "peinado": 196,
    "tatuaje": 252
   }
  },
  {
   "id": "D",
   "archivo": "datos-d-tuneo.json",
   "hash": "dc01b4022c2d",
   "nombre": "Tuneo",
   "icono": "🛠️",
   "nota": "14 talleres y un kit con plazo. Las opciones dependen del vehículo.",
   "fichas": 15,
   "piezas": 15,
   "conPunto": 15,
   "sinCapitulo": 11,
   "tipos": {
    "tuneo": 15
   }
  },
  {
   "id": "M",
   "archivo": "datos-m-misiones-escondidas.json",
   "hash": "605e4586cb7d",
   "nombre": "Misiones escondidas",
   "icono": "🗝️",
   "nota": "Tienen inicio, pasos y final, y el juego no las marca. No son encuentros aleatorios.",
   "fichas": 15,
   "piezas": 15,
   "conPunto": 14,
   "sinCapitulo": 7,
   "tipos": {
    "mision": 15
   }
  },
  {
   "id": "W",
   "archivo": "datos-w-wyman.json",
   "hash": "0fe07d752288",
   "nombre": "Piezas de Wyman",
   "icono": "🔩",
   "nota": "Las 15 piezas de sus cuatro coches clásicos. Solo con la Ultimate Edition.",
   "fichas": 15,
   "piezas": 15,
   "conPunto": 15,
   "sinCapitulo": 0,
   "tipos": {
    "pieza": 15
   }
  },
  {
   "id": "E",
   "archivo": "datos-e-encuentros.json",
   "hash": "f26f291f7718",
   "nombre": "Encuentros",
   "icono": "⚡",
   "nota": "Son avistamientos. Un mismo evento puede repetirse en varios lugares, por eso no hay un total por completar.",
   "fichas": 1291,
   "piezas": 1291,
   "conPunto": 1286,
   "sinCapitulo": 1243,
   "tipos": {
    "encuentro": 1291
   }
  },
  {
   "id": "F",
   "archivo": "datos-f-secretos.json",
   "hash": "4777cf55af6c",
   "nombre": "Easter eggs y misterios",
   "icono": "👽",
   "nota": "Un lugar ligado a un misterio puede ser solo una pista.",
   "fichas": 340,
   "piezas": 340,
   "conPunto": 332,
   "sinCapitulo": 340,
   "tipos": {
    "easteregg": 331,
    "misterio": 9
   }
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
   }
  },
  {
   "id": "G",
   "archivo": "datos-g-colecciones.json",
   "hash": "1d6f2ea729a4",
   "nombre": "Coleccionables y océano",
   "icono": "💎",
   "nota": "Las cartas repetidas cuentan una sola vez. En varias series la fuente tiene más puntos que piezas.",
   "fichas": 2751,
   "piezas": 2657,
   "conPunto": 2751,
   "sinCapitulo": 2733,
   "tipos": {
    "coleccionable": 2586,
    "oceano": 165
   }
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
   }
  },
  {
   "id": "I",
   "archivo": "datos-i-interiores.json",
   "hash": "27b2fe8ae37d",
   "nombre": "Interiores",
   "icono": "💰",
   "nota": "Hallazgos y accesos descritos por la comunidad. Una entrada sin punto solo tiene indicaciones.",
   "fichas": 352,
   "piezas": 352,
   "conPunto": 342,
   "sinCapitulo": 352,
   "tipos": {
    "entrada": 55,
    "interior": 297
   }
  },
  {
   "id": "J",
   "archivo": "datos-j-mejoras.json",
   "hash": "b4f431e45a59",
   "nombre": "Mejoras permanentes",
   "icono": "💪",
   "nota": "Incluye pasos y alternativas. No todas las mejoras se suman.",
   "fichas": 17,
   "piezas": 17,
   "conPunto": 17,
   "sinCapitulo": 5,
   "tipos": {
    "mejora": 17
   }
  },
  {
   "id": "N",
   "archivo": "datos-n-guias.json",
   "hash": "50904f9ea42d",
   "nombre": "Tips",
   "icono": "💡",
   "nota": "Guías cortas. Botones en orden PS5 / Xbox.",
   "fichas": 195,
   "piezas": 195,
   "conPunto": 51,
   "sinCapitulo": 33,
   "tipos": {
    "guia": 195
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
    "Pedido de vehículo": 28,
    "Historia principal": 118,
    "Exploración": 2
   }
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
   "K"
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
   "K"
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
   "W"
  ],
  "vehicle-spawn": [
   "A",
   "K"
  ],
  "waink-landmark": [
   "G",
   "L"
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
   "W"
  ]
 }
};
