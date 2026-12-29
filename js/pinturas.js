/* PINTURAS: los colores que se compran en El Taller.
   Cada moto tiene un color principal y su sombra (ORIGINAL). Pintarla es cambiar esos dos al dibujar: no cambia cómo anda. */

// id: [nombre, color, sombra, precio en monedas].
const PINTURAS = {
  roja:    ["Roja", "#d8322b", "#a8231f", 100],
  azul:    ["Azul", "#2563d4", "#184799", 100],
  naranja: ["Naranja", "#f57c1f", "#c25a0d", 100],
  blanca:  ["Blanca", "#fbfbf9", "#cfd3d6", 150],
  morada:  ["Morada", "#8240bd", "#5c2b8b", 150],
  rosada:  ["Rosada", "#ff5fa2", "#cf3f7d", 150],
  negra:   ["Negra", "#343b43", "#1f242a", 200],
  dorada:  ["Dorada", "#e3b23c", "#a87c1c", 400]
};
// Los colores de fábrica. ya: la pintura que no se le ofrece porque ya viene así. rayas: adornos que pasan a blanco al pintarla.
// numero: con qué pintura el número no se vería, y de qué color a cuál cambia.
const ORIGINAL = {
  la450:        { colores: ["#9CC634", "#789a28"] },
  laGigante:    { colores: ["#0093B5", "#007392"] },
  laCien:       { colores: ["#635346", "#4b3a30"], numero: { blanca: ["#fff", "#1b1e23"] } },
  la175:        { colores: ["#d8322b", "#a8231f"], ya: "roja" },
  laAutomatica: { colores: ["#fbfbf9", "#cfd3d6"], ya: "blanca" },
  la250:        { colores: ["#ffd91a", "#dcae08"], numero: { negra: ["#1b1e23", "#fff"] } },
  la650:        { colores: ["#fff", "#d8dadb"], ya: "blanca", rayas: ["#2350b8", "#183a8a"] },
  laParcera:    { colores: ["#34303e", "#201d27"], ya: "negra", numero: { blanca: ["#fff", "#1b1e23"] } },
  laRana:       { colores: ["#5fae2e", "#437f1f"], numero: { blanca: ["#ffe14d", "#1b1e23"] } },
  la500:        { colores: ["#fbfaf6", "#d6d3ca"], ya: "blanca", rayas: ["#c9252f", "#931a22"] },
  laPatrona:    { colores: ["#f7f3ea", "#cfc9ba"], ya: "blanca", rayas: ["#cf2a30", "#2746a8"] },
  laLlorona:    { colores: ["#2140cf", "#152a92"], ya: "azul", numero: { blanca: ["#fff", "#1b1e23"] } },
  la200:        { colores: ["#fafbfa", "#d3d8db"], ya: "blanca", rayas: ["#d42a3c", "#4b3f96"], numero: { roja: ["#d42a3c", "#fff"], naranja: ["#d42a3c", "#fff"], rosada: ["#d42a3c", "#fff"], morada: ["#d42a3c", "#fff"], azul: ["#d42a3c", "#fff"], negra: ["#d42a3c", "#fff"], dorada: ["#d42a3c", "#fff"] } },
  la125:        { colores: ["#1c46d8", "#122f99"], ya: "azul" },
  laSuper:      { colores: ["#0093B5", "#00718c"] },
  la660:        { colores: ["#2450e2", "#1737a4"], ya: "azul" },
  la700:        { colores: ["#1f3fe0", "#142a9c"], ya: "azul", rayas: ["#1b9cf0", "#1b9cf0"], numero: { blanca: ["#f7f9fa", "#1b1e23"] } }
};

const Pintura = {
  puestas: {},   // Qué color lleva cada moto. Lo llena taller.js con lo guardado.
  probando: {},  // Lo que se está mirando en El Taller sin comprar.
  mapas: {},
  // Devuelve qué color cambia por cuál, o null si va original.
  // c y giro: para los exclusivos, que son degradados y cambian al moverse (lujos.js).
  de(nombre, c, giro) {
    const id = Object.keys(MOTOS).find(k => MOTOS[k].nombre === nombre), color = this.probando[id] ?? this.puestas[id], p = PINTURAS[color];
    const x = EXCLUSIVAS[color], cambia = (a, b, como) => { const { colores, rayas = [], numero = {} } = ORIGINAL[id], n = numero[como]; return { [colores[0]]: a, [colores[1]]: b, ...(rayas.length && { [rayas[0]]: "#fff", [rayas[1]]: "#d8dadb" }), ...(n && { ["n" + n[0]]: n[1] }) }; };
    if (color === "callesblack") { const { rayas = [] } = ORIGINAL[id]; return Black.tinta({ ...cambia(...Lujos.pintura(c, color, giro), ""), ...(rayas.length && { [rayas[0]]: Black.VERDE, [rayas[1]]: Black.AZUL }) }); }
    if (x) return cambia(...Lujos.pintura(c, color, giro), x.como);
    if (!p) return null;
    return this.mapas[id + color] ??= cambia(p[1], p[2], color);
  }
};
