/* SANCOCHO: la tercera cuadra del fondo, la marranada de diciembre.
   Sancocho en leña, el del parlante y el marrano que no se deja coger. Es solo fondo y sin sangre.
   Usa las mismas ayudas de barrio.js (linea, caja, curva, humo...) y las mismas medidas. */

const Sancocho = Object.assign(Object.create(Barrio), {
  ancho: 1510, alto: 480,
  cortes: [0, 316, 850, 1236, 1510],
  locales: [[20, 280], [360, 440], [880, 330], [1252, 236]],

  /* ---------- Lo quieto: se dibuja una sola vez, de día y de noche ---------- */
  tira(c, noche) {
    const B = this, NEGRO = "#1b1e23", HUECO = "#4b3a33", r = (x, y, w, h, color, borde) => B.caja(c, x, y, w, h, color, borde), ventanas = [];
    c.translate(0, B.alto);
    const pared = (x, w, h, color, ladrillo) => { r(x, -h, w, h, color); if (ladrillo) for (let y = -h + 26; y < 0; y += 20) r(x, y, w, 2.5, "rgba(60,20,5,.13)"); r(x + w * .87, -h, w * .13, h, "rgba(40,15,5,.15)"); r(x - 5, -h - 1, w + 10, 13, "#efe8dc"); };
    const ventana = (x, y, w = 48, h = 48) => { r(x, y, w, h, "#fff"); r(x + 5, y + 5, w - 10, h - 10, "#2f3e45"); ventanas.push([x + 5, y + 5, w - 10, h - 10]); };
    const puerta = (x, color) => { r(x, -114, 60, 114, "#74392b"); r(x + 6, -107, 48, 107, color); B.circulo(c, x + 46, -52, 4, "#ffe14d"); };
    // Bombillitos de Navidad colgados entre dos puntos.
    const luces = (x1, x2, y, cae, brilla) => {
      const p = f => [x1 + (x2 - x1) * f, y + cae * 4 * f * (1 - f)], n = Math.round((x2 - x1) / 19); B.linea(c, Array.from({ length: 21 }, (_, i) => p(i / 20)), NEGRO, 2.5);
      c.save(); for (let i = 1; i < n; i++) { const [a, b] = p(i / n), color = ["#ff5a4d", "#ffe14d", "#9CC634", "#19b5e3", "#ff7cc4"][i % 5]; if (brilla) { c.shadowColor = color; c.shadowBlur = 16; } B.circulo(c, a, b + 6, brilla ? 6 : 5, color); } c.restore();
    };
    const guirnaldas = brilla => { luces(24, 296, -236, 20, brilla); luces(350, 600, -262, 34, brilla); luces(600, 834, -262, 34, brilla); luces(884, 1216, -276, 22, brilla); };

    // La casa de la esquina
    pared(20, 280, 250, "#d18a5c", true); ventana(48, -204); ventana(214, -204); puerta(52, "#0093B5"); ventana(150, -118, 116, 60); for (let i = 0; i < 6; i++) r(162 + i * 18, -118, 3, 60, "#fff");
    // El solar: palmas de plátano detrás de la tapia
    for (const [x, h, z] of [[392, 176, 1], [470, 206, 1.15], [724, 196, 1.1], [806, 168, .95]]) {
      B.linea(c, [[x, 0], [x + 3, -h]], "#7c8f3a", 13 * z);
      for (const [a, b] of [[-62, 4], [62, 6], [-44, -38], [46, -36], [4, -58]]) B.curva(c, `M${x + 3} ${-h} Q${x + 3 + (a * .6 - b * .3) * z} ${-h + (b * .4 - 34) * z} ${x + 3 + a * z} ${-h + b * z} Q${x + 3 + (a * .5 + b * .2) * z} ${-h + (b * .5 + 2) * z} ${x + 3} ${-h} Z`, b < -30 ? "#4f9440" : "#3f7f38");
    }
    pared(336, 508, 122, "#a35134", true);
    for (const x of [348, 600, 834]) r(x - 4, -270, 8, 270, "#7d5229"); // Los postes de las luces
    r(486, -216, 226, 44, "#fff", 4); B.texto(c, "¡Hay sancocho!", 599, -193, 27, "#d8322b", 206);
    // La casa del balcón
    pared(880, 340, 290, "#9CC634"); ventana(906, -250, 60, 54); r(1000, -256, 76, 98, HUECO); r(1036, -256, 4, 98, "#8a4731"); ventana(1130, -250, 60, 54); r(986, -160, 104, 8, "#efe8dc"); for (let x = 990; x < 1088; x += 13) r(x, -198, 3.5, 40, NEGRO); r(986, -201, 104, 6, NEGRO);
    puerta(906, "#c4714a"); ventana(1020, -120, 84, 58); ventana(1126, -120, 66, 58);
    guirnaldas(false);

    if (!noche) return Vending.local(c, 1252, 0, false); // OncExpress (vending.js)
    c.save(); c.globalCompositeOperation = "source-atop"; c.fillStyle = "rgba(12,12,44,.74)"; c.fillRect(0, -B.alto, B.ancho, B.alto); c.restore();
    c.save(); c.shadowColor = "#ffb347"; c.shadowBlur = 18; ventanas.forEach(([x, y, w, h], i) => { if (i % 4 !== 2) r(x, y, w, h, BOMBILLOS[i % 5]); }); c.restore();
    const cartel = Noche.caja(486, -216, 226, 44, 6); c.fillStyle = "#14122e"; c.fill(cartel); Noche.tubo(c, cartel, NEON.naranja, 3); c.save(); c.shadowColor = NEON.naranja; c.shadowBlur = 16; B.texto(c, "¡Hay sancocho!", 599, -193, 27, "#fff", 206); c.restore();
    guirnaldas(true); Vending.local(c, 1252, 0, true);
  },

  /* ---------- La gente: se mueve, así que va en cada cuadro ---------- */
  gente(c, e, p, base, baja, n, t) {
    const u = e.u, poner = (x, y, z, ancho, dibujar) => {
      const q = p + x * u; if (q < -ancho * u || q > e.ancho + ancho * u) return;
      c.save(); c.translate(q, base + y * u + baja(q)); c.scale(u * z, u * z); dibujar.call(this, c, t, color => Noche.tinte(color, n, .42)); c.restore();
    };
    poner(462, 14, 1.15, 170, this.olla);
    poner(724, 14, 1.15, 130, this.parlante);
    poner(1046, 17, 1.15, 230, this.marrano);
  },
  // Un trazo que cambia en cada cuadro: no se guarda, para no llenar la memoria.
  suelta(c, trazo, color) { c.fillStyle = color; c.fill(new Path2D(trazo)); },
  // Cabeza de frente a la derecha: x, y son el centro.
  cara(c, q, x, y, piel, contento = true) {
    this.circulo(c, x, y, 14, q(piel)); this.circulo(c, x + 13, y + 3, 3.6, q(piel)); this.circulo(c, x + 7, y - 2, 1.9, "#1b1e23");
    c.strokeStyle = "#7a2f24"; c.lineWidth = 2.4; c.beginPath(); if (contento) c.arc(x + 7, y + 4, 4.5, .2, 2.3); else c.arc(x + 8, y + 9, 3.5, 3.4, 6.1); c.stroke();
  },

  // La señora revuelve la olla en el fogón de leña y el señor pela yuca.
  olla(c, t, q) {
    const L = (a, b, g) => this.linea(c, a, q(b), g), C = (trazo, b) => this.curva(c, trazo, q(b)), va = Math.sin(t * 2.6);
    this.sombra(c, 8, 128);
    // La señora
    C("M-78 0 Q-78 -70 -68 -112 Q-52 -122 -36 -112 Q-26 -70 -24 0 Z", "#0093B5"); C("M-64 -104 L-38 -104 L-30 -40 L-68 -40 Z", "#ffe14d"); this.circulo(c, -68, -142, 9, q("#2a1712")); this.cara(c, q, -52, -132, "#b97a50"); C("M-68 -130 Q-71 -152 -52 -151 Q-36 -150 -38 -136 Q-48 -144 -58 -136 Q-62 -130 -68 -130 Z", "#2a1712");
    // Fogón: piedras, leña y candela
    for (const x of [-14, 62]) { this.circulo(c, x, -9, 13, q("#8f9aa1")); this.circulo(c, x - 3, -13, 6, q("#b9c2c7")); }
    L([[-20, -5], [44, -10]], "#7d5229", 9); L([[68, -5], [6, -12]], "#5a3a1c", 9);
    for (let i = 0; i < 5; i++) { const x = 2 + i * 11, h = 24 + 9 * Math.sin(t * 13 + i * 2.1); this.suelta(c, `M${x - 9} -8 Q${x - 6} ${(-h * .6).toFixed(1)} ${x + 2} ${(-8 - h).toFixed(1)} Q${x + 9} ${(-h * .5).toFixed(1)} ${x + 8} -8 Z`, i % 2 ? "#ffb52e" : "#ff7a1a"); }
    // La olla tiznada, con mazorca y plátano asomados
    this.humo(c, 24, -88, t, 7, 104, 12, .6);
    for (const [x, b] of [[4, "#ffd23e"], [24, "#e8efc0"], [43, "#ffd23e"]]) this.circulo(c, x, -84 + Math.sin(t * 5 + x) * 1.6, 7, q(b));
    C("M-26 -82 H74 L70 -38 Q66 -22 48 -22 H0 Q-18 -22 -22 -38 Z", "#23272c"); C("M-26 -82 H74 L73 -70 H-25 Z", "#4a5259"); L([[-30, -66], [-24, -66]], "#4a5259", 7); L([[72, -66], [79, -66]], "#4a5259", 7);
    // Cuchara de palo
    const m = [2 + 9 * va, -116 - 3 * va]; L([[10 + 20 * va, -80], [m[0] - 6, m[1] - 12]], "#c79a62", 5); L([[-42, -108], [-22, -92], m], "#b97a50", 9);
    // El señor en su butaco, pelando yuca
    c.save(); c.translate(128, 0); c.scale(-1, 1); const pela = Math.sin(t * 7) * 5;
    this.caja(c, -26, -30, 36, 30, q("#d8322b"), 4); L([[-8, -36], [22, -40], [24, -4]], "#3f5f88", 15); L([[24, -3], [36, -3]], "#fff", 8); L([[-9, -40], [-5, -74]], "#f1f1ee", 27); this.cara(c, q, -2, -101, "#d9a57e"); C("M-24 -105 H22 L19 -110 H12 Q11 -124 -2 -123 Q-14 -124 -15 -110 H-21 Z", "#efe3c4"); L([[-15, -111], [11, -111]], "#1b1e23", 4);
    L([[14, -58], [38, -66]], "#8a5a34", 10); L([[26, -62], [38, -66]], "#fff", 9); L([[-4, -72], [10, -56], [20, -58]], "#d9a57e", 8); L([[24 + pela, -72], [32 + pela, -66]], "#d2d9dc", 4); c.restore();
  },

  // El del parlante, con su trago, bailando solo.
  parlante(c, t, q) {
    const L = (a, b, g) => this.linea(c, a, q(b), g), C = (trazo, b) => this.curva(c, trazo, q(b)), va = Math.sin(t * 5.4), pum = 1 + .1 * Math.max(0, Math.sin(t * 10.8));
    this.sombra(c, 0, 84);
    this.caja(c, 22, -104, 54, 104, q("#23272c"), 5); for (const [y, r] of [[-76, 12], [-34, 20]]) { this.circulo(c, 49, y, r + 3, q("#4a5259")); this.circulo(c, 49, y, r * pum, q("#14171a")); this.circulo(c, 49, y, r * .35, q("#8f9aa1")); }
    this.caja(c, 40, -122, 10, 18, q("#d9f0f5"), 2); this.caja(c, 43, -130, 4, 9, q("#d8322b"), 1); this.caja(c, 56, -113, 8, 9, q("#fff"), 1); // Guaro y copita
    const x = -30 + va * 5; for (const s of [-1, 1]) { L([[x + s * 7, -66], [-30 + s * 13, -36], [-30 + s * 9, -5]], "#2f3e55", 15); L([[-30 + s * 9 - 3, -3], [-30 + s * 9 + 9, -3]], "#fff", 8); }
    L([[x, -72], [x + 3 * va, -106]], "#ff7a1a", 31); L([[x - 13, -84], [x + 15, -84]], "#fff", 5); L([[x - 12 + 3 * va, -112], [x - 34, -92 - 8 * va], [x - 20, -72 - 6 * va]], "#a86f49", 9);
    const m = [x + 34, -128 - 5 * va]; L([[x + 12 + 3 * va, -112], [x + 28, -104], m], "#a86f49", 9); this.caja(c, m[0] - 4, m[1] - 12, 9, 12, q("#d9f0f5"), 2);
    const k = [x + 5 * va, -134]; this.cara(c, q, k[0], k[1], "#a86f49"); this.suelta(c, `M${(k[0] - 16).toFixed(1)} -133 Q${(k[0] - 18).toFixed(1)} -155 ${k[0].toFixed(1)} -154 Q${(k[0] + 16).toFixed(1)} -153 ${(k[0] + 15).toFixed(1)} -141 L${(k[0] - 8).toFixed(1)} -141 Z`, q("#1b1e23"));
  },

  // El marrano corre de lado a lado y el señor del cuchillo atrás. Nunca lo coge.
  marrano(c, t, q) {
    const L = (a, b, g) => this.linea(c, a, q(b), g), C = (trazo, b) => this.curva(c, trazo, q(b)), w = 1.25, donde = f => 118 * Math.sin(f), lado = f => Math.cos(f) < 0 ? -1 : 1;
    const f = t * w, h = f - .78, xh = donde(h), xm = donde(f), paso = t * 13;
    // El señor
    c.save(); c.translate(xh, 0); this.sombra(c, 0, 28); c.scale(lado(h), 1); const brinca = -Math.abs(Math.sin(paso)) * 5; c.translate(0, brinca);
    for (const s of [0, Math.PI]) { const a = Math.sin(paso + s) * 20; L([[-4, -62], [4 + a * .6, -34], [a - 4, -6]], "#4a5259", 15); L([[a - 6, -3], [a + 8, -3]], "#1b1e23", 9); }
    L([[-4, -66], [4, -104]], "#d8322b", 32); L([[4, -60], [10, -98]], "#fff", 17); this.cara(c, q, 10, -132, "#c98f68"); L([[14, -127], [23, -127]], "#2a1712", 5); C("M-14 -136 H36 L33 -141 H25 Q24 -157 10 -156 Q-3 -157 -4 -141 H-11 Z", "#efe3c4"); L([[-4, -142], [24, -142]], "#1b1e23", 4);
    const alza = Math.sin(t * 9) * 5; L([[-2, -106], [-16, -122], [-6, -148 + alza]], "#c98f68", 9); L([[-6, -150 + alza], [-3, -160 + alza]], "#5a3a1c", 7); C(`M-8 -160 L-2 -160 L6 -196 Q-10 -186 -8 -160 Z`, "#d2d9dc"); L([[6, -104], [26, -94], [42, -100 - alza]], "#c98f68", 9);
    c.restore();
    // El marrano
    c.save(); c.translate(xm, 0); this.sombra(c, 0, 40); c.scale(lado(f), 1); c.translate(0, -Math.abs(Math.sin(paso * 1.2)) * 7); c.rotate(Math.sin(paso * 1.2) * .06);
    const ROSA = "#f2a3ad", OSC = "#d97f8c"; for (const [x, s] of [[-24, 0], [18, 2], [-16, 3.1], [26, 5.1]]) { const a = Math.sin(paso * 1.2 + s) * 13; L([[x, -20], [x + a, -4]], s > 2.5 ? ROSA : OSC, 9); this.circulo(c, x + a, -3, 4, q("#7a4a50")); }
    c.strokeStyle = q(OSC); c.lineWidth = 4; c.beginPath(); c.arc(-46, -42, 6, 0, 5); c.stroke();
    c.fillStyle = q(ROSA); c.beginPath(); c.ellipse(0, -36, 43, 25, 0, 0, 7); c.fill(); this.circulo(c, -12, -44, 8, q("#5a4a4c")); this.circulo(c, 6, -26, 5, q("#5a4a4c"));
    this.circulo(c, 38, -46, 18, q(ROSA)); this.caja(c, 48, -51, 15, 16, q(OSC), 6); this.circulo(c, 58, -46, 2, "#7a2f3a"); this.circulo(c, 58, -40, 2, "#7a2f3a"); C("M26 -58 L22 -76 L40 -64 Z", OSC); this.circulo(c, 43, -52, 5.5, "#fff"); this.circulo(c, 41, -52, 2.6, "#1b1e23"); C("M42 -35 Q50 -32 54 -34 Q52 -24 45 -27 Z", "#7a2f3a"); // Ojo mirando para atrás
    for (let i = 0; i < 3; i++) { const g = (t * 2.2 + i / 3) % 1; this.circulo(c, 24 - 34 * g, -72 - 14 * Math.sin(g * 3.1) - i * 3, 3 * (1 - g), "#bfe6ee"); } // Sudor
    c.restore();
    this.humo(c, xm - lado(f) * 48, -6, t * 1.6, 3, 16, 7, .5);
  }
});
