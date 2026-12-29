/* LUJOS: colores exclusivos, neón y humo. Es solo apariencia: no cambia cómo anda la moto.
   Lo que se compra aquí sirve para todas las motos. Los que tienen "gana" no se venden: se ganan jugando. */

// id: { nombre, muestra: cómo se ve en el botón, precio o gana, como: qué número le sirve (blanca o negra) }.
const EXCLUSIVAS = {
  tricolor: { nombre: "Tricolor", precio: 500, muestra: "linear-gradient(180deg, #ffd21f 50%, #1f49b6 50% 75%, #d8262c 75%)" },
  cromada:  { nombre: "Cromada",  precio: 600, como: "blanca", muestra: "linear-gradient(180deg, #dcebf2, #fff 30%, #8ba1ac 48%, #41525c 52%, #e6f0f4 62%, #fff)" },
  candela:  { nombre: "Candela",  precio: 600, como: "negra",  muestra: "radial-gradient(circle at 85% 60%, #ffe14d 18%, #ff8a1f 40%, #d8322b 62%, #1d1a1c 64%)" },
  galaxia:  { nombre: "Galaxia",  precio: 700, como: "negra",  muestra: "radial-gradient(circle at 30% 30%, #ff5fc8, #6a32c9 45%, #131a4a 85%)" },
  camaleon: { nombre: "Camaleón", precio: 800, muestra: "linear-gradient(120deg, #12c7a8, #3b6df0 45%, #b13ee0 75%, #ff7a59)" },
  marrano:  { nombre: "Marrano",  gana: "escapes", meta: 10, pide: "Volate de 10 enemigos", muestra: "radial-gradient(circle at 32% 35%, #5a4a4c 20%, transparent 22%), radial-gradient(circle at 70% 68%, #5a4a4c 15%, transparent 17%), #f2a3ad" },
  oro:      { nombre: "Oro puro", gana: "segundos", meta: 60, pide: "Aguantá 60 s en una rueda", como: "blanca", muestra: "linear-gradient(135deg, #a8730f, #ffd75e 38%, #fff6cf 50%, #ffd75e 62%, #a8730f)" },
  esmeralda: { nombre: "Esmeralda", gana: "segundos", meta: 350, pide: "Aguantá 350 s en una rueda", como: "blanca", muestra: "linear-gradient(135deg, #04583a 18%, #12b877 18% 40%, #b8ffe0 40% 50%, #0c9a63 50% 74%, #046b46 74%)" }
};
// luz: tono del color (0 a 360) y saturación. Sin tono = va cambiando.
const NEONES = {
  verde:   { nombre: "Verde",    precio: 200, tono: 88 },
  azul:    { nombre: "Azul",     precio: 200, tono: 188 },
  morado:  { nombre: "Morado",   precio: 200, tono: 272 },
  rosado:  { nombre: "Rosado",   precio: 200, tono: 324 },
  rojo:    { nombre: "Rojo",     precio: 200, tono: 2 },
  fiesta:  { nombre: "Fiesta",   precio: 500, muestra: "conic-gradient(#ff3b5c, #ffd21f, #58e05a, #19d3ff, #a45cff, #ff3b5c)" },
  leyenda: { nombre: "Aura legendaria", gana: "segundos", meta: 500, pide: "Aguantá 500 s en una rueda", tono: 44, aura: true, muestra: "radial-gradient(circle, #fff 14%, #ffe27a 34%, #ff9d1f 58%, #4a2305)" }
};
// colores: en rojo, verde y azul. Con varios, se turnan.
const HUMOS = {
  verde:    { nombre: "Verde",    precio: 150, colores: ["156,214,52"] },
  azul:     { nombre: "Azul",     precio: 150, colores: ["40,170,235"] },
  rosado:   { nombre: "Rosado",   precio: 150, colores: ["255,105,180"] },
  morado:   { nombre: "Morado",   precio: 150, colores: ["150,80,220"] },
  negro:    { nombre: "Negro",    precio: 150, colores: ["48,52,58"] },
  tricolor: { nombre: "Tricolor", precio: 400, colores: ["255,210,31", "45,95,215", "225,45,50"], muestra: EXCLUSIVAS.tricolor.muestra }
};

const Lujos = {
  puestos: {},    // { neon, humo }: lo que se lleva puesto. Lo llena pintar.js.
  probando: {},   // Lo que se está mirando sin comprar.
  de(que) { const id = this.probando[que] ?? this.puestos[que]; return (que === "neon" ? NEONES : HUMOS)[id] || null; },

  /* ---------- Colores exclusivos: devuelve [color, sombra] para pintar.
     Todo va en las medidas del dibujo de la moto: de 0 a 1500 de cola a trompa. ---------- */
  telas: {},
  pintura(c, id, giro = 0) {
    const t = performance.now() / 1000, franjas = (x1, y1, x2, y2, pasos) => { const g = c.createLinearGradient(x1, y1, x2, y2); for (const [f, color] of pasos) g.addColorStop(Math.min(1, Math.max(0, f)), color); return g; };
    if (id === "camaleon") { const tono = t * 22 + giro * 130, uno = luz => franjas(0, 120, 1300, 620, [0, .2, .4, .6, .8, 1].map(f => [f, `hsl(${165 + 75 * Math.sin(f * 5 + tono / 57)  + 60 * f},82%,${luz}%)`])); return [uno(54), uno(36)]; }
    if (id === "callesblack") return Black.pintura(franjas, t); // black.js
    if (id === "oro") { const b = (t * .42) % 1.9 - .3, uno = (a, m, z) => franjas(100, 0, 1250, 380, [[0, a], [b - .13, m], [b, z], [b + .13, m], [1, a]].sort((p, q) => p[0] - q[0])); return [uno("#dc9f1c", "#f0ba37", "#fff8dc"), uno("#94640c", "#b07c18", "#f0ca62")]; }
    if (id === "esmeralda") { const b = (t * .34) % 1.9 - .3, uno = (a, m, z) => franjas(60, 60, 1200, 520, [[0, a], [.2, m], [.205, a], [.42, m], [.425, a], [.66, m], [.665, a], [1, m], [b - .07, m], [b, z], [b + .07, m]].sort((p, q) => p[0] - q[0])); return [uno("#0a8f5c", "#1fd08c", "#e6fff5"), uno("#045237", "#0b7d52", "#8ff0c8")]; }
    return this.telas[id] ??= id === "cromada" ? [
      franjas(0, 130, 40, 610, [[0, "#c9dde6"], [.22, "#ffffff"], [.43, "#a9bdc7"], [.5, "#465963"], [.56, "#cddae0"], [.78, "#ffffff"], [1, "#8ba1ac"]]),
      franjas(0, 130, 40, 610, [[0, "#8fa6b1"], [.3, "#c4d3da"], [.5, "#303f48"], [.62, "#8ea3ae"], [1, "#5d717c"]])
    ] : id === "tricolor" ? [["#ffd21f", "#1f49b6", "#d8262c"], ["#d3a508", "#15338a", "#9f161c"]].map(([a, b, r]) => franjas(150, 250, 1080, 420, [[0, a], [.52, a], [.525, b], [.74, b], [.745, r], [1, r]]))
      : [false, true].map(sombra => c.createPattern(this.tela(id, sombra), "no-repeat"));
  },
  // Los que llevan dibujo se pintan una sola vez en un lienzo aparte.
  tela(id, sombra) {
    const l = document.createElement("canvas"); l.width = 1500; l.height = 900; const c = l.getContext("2d"); let s = 7; const az = () => (s = s * 16807 % 2147483647) / 2147483647;
    const fondo = color => { c.fillStyle = color; c.fillRect(0, 0, 1500, 900); };
    if (id === "candela") {
      fondo("#201c1f");
      // Lenguas de fuego que salen de la trompa hacia la cola, de la más larga a la más corta.
      for (const [color, corre] of [["#b3201f", 0], ["#f0531c", 120], ["#ff9a1f", 260], ["#ffe14d", 430]]) {
        c.fillStyle = color; c.beginPath(); c.moveTo(1500, 0); c.lineTo(900 + corre, 0);
        for (let i = 0; i < 12; i++) { const y = i * 72, punta = [470, 610, 400, 560, 330, 520, 420, 600, 360, 540, 450, 580][i] + corre * 1.15, base = 820 + corre * .8; c.bezierCurveTo(base - 60, y + 4, punta + 190, y + 42, punta, y + 22); c.bezierCurveTo(punta + 150, y + 66, base - 90, y + 50, base + 20, y + 72); }
        c.lineTo(1500, 900); c.fill();
      }
    } else if (id === "galaxia") {
      const g = c.createLinearGradient(0, 100, 1400, 700); g.addColorStop(0, "#1a1258"); g.addColorStop(.45, "#4a1f9c"); g.addColorStop(.75, "#1b2a86"); g.addColorStop(1, "#0c1240"); fondo(g);
      for (const [x, y, r, color] of [[300, 300, 230, "255,70,190"], [640, 420, 260, "150,70,255"], [860, 280, 210, "40,190,255"], [1180, 330, 240, "255,90,170"], [500, 210, 170, "90,120,255"]]) { const n = c.createRadialGradient(x, y, 0, x, y, r); n.addColorStop(0, `rgba(${color},.75)`); n.addColorStop(1, `rgba(${color},0)`); c.fillStyle = n; c.fillRect(0, 0, 1500, 900); }
      for (let i = 0; i < 260; i++) { const x = az() * 1500, y = 90 + az() * 620, r = az() < .16 ? 6 : 2.6 + az() * 3.4; c.fillStyle = `rgba(255,255,255,${.5 + az() * .5})`; c.beginPath(); if (r === 6) { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, q = k % 2 ? 4 : 19; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } } else c.arc(x, y, r, 0, 7); c.fill(); }
    } else if (id === "marrano") {
      fondo("#f5a9b3"); c.fillStyle = "#5a4a4c";
      for (let i = 0; i < 46; i++) { const x = (i % 12) * 125 + az() * 70, y = 110 + Math.floor(i / 12) * 150 + az() * 80, r = 24 + az() * 26; c.beginPath(); for (let k = 0; k <= 10; k++) { const a = k * Math.PI / 5, q = r * (.8 + .3 * Math.sin(a * 3 + i)); c.lineTo(x + Math.cos(a) * q * 1.25, y + Math.sin(a) * q); } c.fill(); }
    }
    if (sombra) { c.fillStyle = id === "marrano" ? "rgba(150,30,60,.28)" : "rgba(8,6,20,.36)"; c.fillRect(0, 0, 1500, 900); }
    return l;
  },

  /* ---------- Neón: en metros, con la "y" hacia arriba ---------- */
  // Devuelve una función que da el color con la fuerza que se pida.
  luz(neon, corre = 0) { const tono = neon.tono ?? (performance.now() * .12 + corre) % 360; return (f, claro = 58) => `hsla(${tono},100%,${claro}%,${f})`; },
  // El aura legendaria: un resplandor dorado detrás de la moto y el piloto, con rayos que giran y chispas que suben.
  aura(d, tr, de) {
    const c = d.c, t = performance.now() / 1000, x = (tr.x + de.x) / 2 - .1, y = (tr.y + de.y) / 2 + .5, R = 1.75 + .06 * Math.sin(t * 5);
    const brillo = (r, pasos) => { const g = c.createRadialGradient(0, 0, 0, 0, 0, r); for (const [f, color] of pasos) g.addColorStop(f, color); return g; };
    c.save(); c.translate(x, y); c.fillStyle = brillo(R, [[0, "rgba(255,214,92,.72)"], [.5, "rgba(255,166,40,.42)"], [1, "rgba(255,140,20,0)"]]); c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill();
    c.fillStyle = brillo(R * 1.15, [[0, "rgba(255,244,190,.6)"], [1, "rgba(255,200,70,0)"]]); c.beginPath();
    for (let i = 0; i < 12; i++) { const a = t * .35 + i * Math.PI / 6, r = R * (i % 2 ? 1.15 : .92); c.moveTo(0, 0); c.lineTo(Math.cos(a - .07) * r, Math.sin(a - .07) * r); c.lineTo(Math.cos(a + .07) * r, Math.sin(a + .07) * r); } c.fill();
    for (let i = 0; i < 14; i++) { const f = (t * (.35 + i % 3 * .08) + i * .37) % 1; c.fillStyle = `rgba(255,240,170,${.95 * Math.sin(Math.PI * f)})`; c.beginPath(); c.arc(Math.sin(i * 2.4) * 1.15 + .08 * Math.sin(t * 3 + i), -.75 + 2.2 * f, .018 + i % 3 * .009, 0, 7); c.fill(); }
    c.restore();
  },
  // La luz en la calle. suelo(x): altura de la calle. alza: metros que va levantada la moto en la mitad.
  debajo(d, neon, tr, de, suelo, alza = 0) {
    if (neon.aura) this.aura(d, tr, de);
    const c = d.c, luz = this.luz(neon), late = 1 + .05 * Math.sin(d.tiempo * 9), x = (tr.x + de.x) / 2, giro = Math.atan2(suelo(x + .5) - suelo(x - .5), 1), f = Math.max(.35, 1 - alza * .7);
    c.save(); c.translate(x, suelo(x) - .02); c.rotate(giro);
    // Una capa de color y otra que alumbra, para que se note también de día.
    for (const [modo, ancho, alto, fuerza] of [["source-over", 1.65, .23, .62], ["lighter", 1.35, .17, .75]]) {
      c.save(); c.globalCompositeOperation = modo; c.scale(ancho * late, alto); const g = c.createRadialGradient(0, 0, .05, 0, 0, 1); g.addColorStop(0, luz(fuerza * f, 62)); g.addColorStop(.45, luz(fuerza * .62 * f)); g.addColorStop(1, luz(0)); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore();
    }
    c.restore();
  },
  // El tubo debajo del motor y el aro de los rines.
  tubo(d, neon, ch, tr, de, m) {
    const c = d.c; c.save(); c.lineCap = "round";
    [tr, de].forEach((p, i) => { const luz = this.luz(neon, 70 * (i + 1)), r = m.radioLlanta * .7; for (const [g, a, claro] of [[.1, .3, 58], [.045, .9, 60], [.014, 1, 90]]) { c.strokeStyle = luz(a, claro); c.lineWidth = g; c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.stroke(); } });
    c.translate(ch.x, ch.y); c.rotate(ch.a); const luz = this.luz(neon), a = m.entreEjes * .36, b = m.entreEjes * .69, y = -.135;
    for (const [g, f, claro] of [[.2, .18, 58], [.11, .4, 58], [.05, 1, 62], [.02, 1, 94]]) { c.strokeStyle = luz(f, claro); c.lineWidth = g; c.beginPath(); c.moveTo(a, y); c.lineTo(b, y); c.stroke(); }
    c.restore();
  },

  /* ---------- Humo de color ---------- */
  // Una bocanada esponjosa. Se dibuja una vez por color y después solo se estampa. f: de 0 (nace) a 1 (se deshace).
  copos: {},
  copo(color) {
    if (this.copos[color]) return this.copos[color];
    const l = document.createElement("canvas"); l.width = l.height = 128; const c = l.getContext("2d");
    const bola = (x, y, r, tono, fuerza) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${tono},${fuerza})`); g.addColorStop(.55, `rgba(${tono},${fuerza * .72})`); g.addColorStop(1, `rgba(${tono},0)`); c.fillStyle = g; c.fillRect(0, 0, 128, 128); };
    for (const [x, y, r] of [[64, 68, 52], [40, 74, 34], [88, 72, 36], [54, 44, 34], [80, 46, 30]]) bola(x, y, r, color, .62);
    for (const [x, y, r] of [[52, 38, 22], [82, 42, 18]]) bola(x, y, r, "255,255,255", .3); // La luz de arriba
    return this.copos[color] = l;
  },
  bocanada(d, x, y, r, f, color) {
    const c = d.c, R = r * 1.45; c.save(); c.globalAlpha *= .85 * Math.min(1, f * 9) * (1 - f) ** 1.2; c.translate(x, y); c.rotate((x * 1.7) % 6); c.scale(1, -1); c.drawImage(this.copo(color), -R, -R, R * 2, R * 2); c.restore();
  },

  /* ---------- El garaje: la moto quieta en la pantalla de Tunear ---------- */
  garaje(c, ancho, alto, piso) {
    const g = c.createLinearGradient(0, 0, 0, piso); g.addColorStop(0, "#222b34"); g.addColorStop(1, "#4b5c69"); c.fillStyle = g; c.fillRect(0, 0, ancho, piso);
    c.strokeStyle = "rgba(10,14,18,.28)"; c.lineWidth = Math.max(1, alto * .008); for (let i = 1; i < 7; i++) { const y = piso * i / 7; c.beginPath(); c.moveTo(0, y); c.lineTo(ancho, y); c.stroke(); } // Cortina metálica
    const l = c.createRadialGradient(ancho / 2, piso * .55, 0, ancho / 2, piso * .55, ancho * .42); l.addColorStop(0, "rgba(214,236,246,.42)"); l.addColorStop(1, "rgba(214,236,246,0)"); c.fillStyle = l; c.fillRect(0, 0, ancho, piso);
    c.fillStyle = "#171c21"; c.fillRect(0, piso, ancho, alto - piso); c.fillStyle = "rgba(255,255,255,.12)"; c.fillRect(0, piso, ancho, Math.max(1, alto * .008));
  }
};
