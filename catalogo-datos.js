/* My Leonida · catalogo-datos.js · revision 6.7.1
   Índice del catálogo. Lo genera qa/base_datos.py; las fichas están en datos/ y se piden al abrirlas.
   Map data from Open GTA 6 Map (fbritoferreira), CC BY 4.0. Selección, traducción y agrupación adaptadas. */
const catalogoDatos={
 "version": 2,
 "categorias": [
  {
   "id": "A",
   "archivo": "datos/a-vehiculos.json",
   "hash": "de068279caf0",
   "nombre": "Vehículos",
   "icono": "🚘",
   "nota": "Modelos base y variantes Standout. Algunos puntos son avistamientos, no apariciones fijas.",
   "fichas": 558,
   "piezas": 558,
   "conPunto": 424,
   "sinCapitulo": 553,
   "tipos": {
    "carro": 390,
    "moto": 84,
    "barco": 48,
    "aereo": 36
   }
  },
  {
   "id": "B",
   "archivo": "datos/b-armas.json",
   "hash": "a9e24e87a110",
   "nombre": "Armas y accesorios",
   "icono": "🎯",
   "nota": "Armas, variantes únicas y combinaciones de accesorios. No hay un total universal de accesorios.",
   "fichas": 221,
   "piezas": 221,
   "conPunto": 137,
   "sinCapitulo": 212,
   "tipos": {
    "arma": 196,
    "accesorio": 25
   }
  },
  {
   "id": "C",
   "archivo": "datos/c-estilo.json",
   "hash": "8ea146638c98",
   "nombre": "Ropa y estilo",
   "icono": "👕",
   "nota": "Catálogo parcial. La fuente más amplia declara 1.796 prendas.",
   "fichas": 533,
   "piezas": 533,
   "conPunto": 386,
   "sinCapitulo": 498,
   "tipos": {
    "gorra": 23,
    "calzado": 9,
    "lentes": 12,
    "ropa": 41,
    "peinado": 196,
    "tatuaje": 252
   }
  },
  {
   "id": "D",
   "archivo": "datos/d-tuneo.json",
   "hash": "43af9ba03c4f",
   "nombre": "Tuneo",
   "icono": "🛠️",
   "nota": "14 talleres y un kit con plazo. Las opciones dependen del vehículo.",
   "fichas": 15,
   "piezas": 15,
   "conPunto": 15,
   "sinCapitulo": 14,
   "tipos": {
    "tuneo": 15
   }
  },
  {
   "id": "E",
   "archivo": "datos/e-encuentros.json",
   "hash": "5328f17bab34",
   "nombre": "Encuentros",
   "icono": "⚡",
   "nota": "Son avistamientos. Un mismo evento puede repetirse en varios lugares, por eso no hay un total por completar.",
   "fichas": 1221,
   "piezas": 1221,
   "conPunto": 1216,
   "sinCapitulo": 1211,
   "tipos": {
    "encuentro": 1221
   }
  },
  {
   "id": "F",
   "archivo": "datos/f-secretos.json",
   "hash": "b07aa15099de",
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
   "id": "G",
   "archivo": "datos/g-colecciones.json",
   "hash": "64eab9d20f64",
   "nombre": "Coleccionables y océano",
   "icono": "💎",
   "nota": "Las cartas repetidas cuentan una sola vez. En varias series la fuente tiene más puntos que piezas.",
   "fichas": 2736,
   "piezas": 2642,
   "conPunto": 2736,
   "sinCapitulo": 2730,
   "tipos": {
    "coleccionable": 2571,
    "oceano": 165
   }
  },
  {
   "id": "H",
   "archivo": "datos/h-snapmatic.json",
   "hash": "31df8e842b02",
   "nombre": "Snapmatic y perdibles",
   "icono": "📸",
   "nota": "Avisos y ventanas por capítulo. Que falte un aviso no garantiza que puedas volver.",
   "fichas": 35,
   "piezas": 35,
   "conPunto": 2,
   "sinCapitulo": 18,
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
   "archivo": "datos/i-interiores.json",
   "hash": "e228ced882aa",
   "nombre": "Interiores",
   "icono": "💰",
   "nota": "Hallazgos y accesos descritos por la comunidad. Una entrada sin punto solo tiene indicaciones.",
   "fichas": 306,
   "piezas": 306,
   "conPunto": 294,
   "sinCapitulo": 306,
   "tipos": {
    "entrada": 9,
    "interior": 297
   }
  },
  {
   "id": "K",
   "archivo": "datos/k-guaridas.json",
   "hash": "373be15367ff",
   "nombre": "Guaridas y bases",
   "icono": "🏴",
   "nota": "39 operaciones ilegales, una de la edición Ultimate y la base militar, con sus objetos clave. Los códigos vienen de la comunidad.",
   "fichas": 41,
   "piezas": 41,
   "conPunto": 39,
   "sinCapitulo": 40,
   "tipos": {
    "base": 1,
    "guarida": 40
   }
  },
  {
   "id": "J",
   "archivo": "datos/j-mejoras.json",
   "hash": "f9796bab40bb",
   "nombre": "Mejoras permanentes",
   "icono": "💪",
   "nota": "Incluye pasos y alternativas. No todas las mejoras se suman.",
   "fichas": 17,
   "piezas": 17,
   "conPunto": 10,
   "sinCapitulo": 6,
   "tipos": {
    "mejora": 17
   }
  }
 ],
 "origenes": {
  "ahol-street-art": [
   "G"
  ],
  "ammu-nation": [
   "B"
  ],
  "base-jump": [
   "G"
  ],
  "book-swap": [
   "G"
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
   "C"
  ],
  "clothing-pickups": [
   "C",
   "H"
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
   "J"
  ],
  "fishing": [
   "G"
  ],
  "haircut": [
   "C"
  ],
  "hidden-package": [
   "C",
   "F",
   "G",
   "I",
   "J"
  ],
  "hunting": [
   "G"
  ],
  "knife-flight": [
   "G"
  ],
  "luxury-watch": [
   "G",
   "I"
  ],
  "magazine": [
   "G"
  ],
  "meditation": [
   "J"
  ],
  "message-bottle": [
   "G"
  ],
  "meteorite": [
   "G",
   "I"
  ],
  "mural": [
   "G",
   "H"
  ],
  "parachuting": [
   "G"
  ],
  "playlist": [
   "G"
  ],
  "random-event": [
   "E",
   "F",
   "J"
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
  "target-deck": [
   "G"
  ],
  "tattoo": [
   "C"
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
   "K"
  ],
  "vehicle-mod-shop": [
   "D"
  ],
  "vehicle-spawn": [
   "A",
   "K"
  ],
  "waink-curiosity": [
   "G",
   "J"
  ],
  "waink-landmark": [
   "G"
  ],
  "waink-noflusher": [
   "G"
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
  ]
 }
};
