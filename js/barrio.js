/* BARRIO: la segunda cuadra. Se turna con la de las tiendas de escenario.js.
   Montallantas, los peludos en la acera, la iglesia con la señora de las empanadas,
   la barbería y los señores del dominó. Todo es fondo: nada toca la moto.
   Medidas en una pantalla de 1080 de alto. La "y" va negativa hacia arriba y 0 es el piso. */

const Barrio = {
  ancho: 2540, alto: 480, puerta: 2352, // puerta: por donde sale la viejita.
  // Por dónde se parte la cuadra para subir y bajar con la loma. Ningún edificio cruza un corte.
  cortes: [0, 400, 660, 704, 1134, 1338, 1578, 1874, 2200, 2540],
  // Para los reflejos de noche en la calle: [x, ancho].
  locales: [[20, 370], [410, 240], [720, 400], [1140, 160], [1346, 226], [1584, 284], [1882, 300], [2214, 310]],

  /* ---------- Ayudas ---------- */
  linea(c, puntos, color, grosor) { c.strokeStyle = color; c.lineWidth = grosor; c.lineCap = c.lineJoin = "round"; c.beginPath(); puntos.forEach(p => c.lineTo(p[0], p[1])); c.stroke(); },
  circulo(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); },
  caja(c, x, y, w, h, color, r = 0) { c.fillStyle = color; if (!r) return c.fillRect(x, y, w, h); c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); },
  trazos: {},
  curva(c, trazo, color) { c.fillStyle = color; c.fill(this.trazos[trazo] ??= new Path2D(trazo)); },
  texto(c, t, x, y, tam, color, ancho) { c.fillStyle = color; c.font = `800 ${tam}px Lexend, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, x, y, ancho); },
  llanta(c, x, y, r, rin) { this.circulo(c, x, y, r, "#14171a"); this.circulo(c, x, y, r * .8, "#2b3036"); this.circulo(c, x, y, r * .55, rin || "#0d0f11"); if (rin) this.circulo(c, x, y, r * .18, "#4a5259"); },
  arrume(c, x, cuantas, w = 62) { for (let i = 0; i < cuantas; i++) { const y = -19 - i * 19, d = i % 2 ? 3 : -2; this.caja(c, x + d, y, w, 18, i % 2 ? "#23282d" : "#14171a", 8); this.caja(c, x + d + 8, y + 7, w - 16, 3, "#3f474e"); } },

  /* ---------- Los edificios: se dibujan una sola vez, de día y de noche ---------- */
  tira(c, noche) {
    const B = this, LADRILLO = "#a35134", NARANJA = "#c4714a", CLARO = "#d18a5c", CREMA = "#e8dfd0", AZUL = "#0093B5", VERDE = "#9CC634", NEGRO = "#1b1e23", CAFE = "#635346", HUECO = "#4b3a33";
    const r = (x, y, w, h, color, borde) => B.caja(c, x, y, w, h, color, borde);
    c.translate(0, B.alto);
    const pared = (x, w, h, color, ladrillo) => {
      r(x, -h, w, h, color);
      if (ladrillo) for (let y = -h + 26; y < 0; y += 20) r(x, y, w, 2.5, "rgba(60,20,5,.13)");
      r(x + w * .87, -h, w * .13, h, "rgba(40,15,5,.15)"); r(x - 5, -h - 1, w + 10, 13, "#efe8dc");
    };
    const ventanas = []; // Las que se prenden de noche.
    const ventana = (x, y, w = 40, h = 42) => { r(x, y, w, h, "#fff"); r(x + 5, y + 5, w - 10, h - 10, "#2f3e45"); ventanas.push([x + 5, y + 5, w - 10, h - 10]); };
    const letreros = [];
    const letrero = (t, x, y, w, h, fondo, color, tam = 24) => { r(x, y, w, h, fondo, 6); B.texto(c, t, x + w / 2, y + h / 2 + 1, tam, color, w - 14); letreros.push([t, x, y, w, h, tam]); };
    const mata = (x, y) => { r(x - 9, y - 14, 18, 14, "#c4714a", 3); for (const [a, b, q] of [[-8, -20, 9], [8, -20, 9], [0, -27, 10]]) B.circulo(c, x + a, y + b, q, "#3f7f38"); B.circulo(c, x + 5, y - 27, 3.5, "#ff5a7a"); B.circulo(c, x - 7, y - 21, 3.5, "#ffe14d"); };
    const arbol = (x, q) => { r(x - 5, -60, 10, 60, "#5a4032"); B.circulo(c, x, -84, q, "#3f7f38"); };

    // 1. Montallantas
    pared(20, 370, 196, CLARO, true);
    r(92, -122, 206, 122, "#2b2422"); r(92, -122, 206, 10, "#8f9aa1"); for (let i = 0; i < 3; i++) r(92, -119 + i * 3.5, 206, 1.2, "#6b757b");
    for (let i = 0; i < 4; i++) B.llanta(c, 124 + i * 47, -86, 19); r(100, -64, 190, 5, "#7d5229"); // Repisa con llantas
    r(212, -46, 62, 26, "#d8322b", 12); r(224, -57, 24, 12, "#4a5259", 3); B.llanta(c, 224, -11, 10, "#8f9aa1"); B.llanta(c, 262, -11, 10, "#8f9aa1"); // Compresor
    letrero("Montallantas", 74, -174, 242, 42, NEGRO, "#ffe14d", 29);
    r(203, -232, 8, 38, "#4a5259"); B.llanta(c, 207, -254, 34, "#ffe14d"); // La llanta que se ve de lejos
    B.arrume(c, 26, 5); B.arrume(c, 306, 3); B.arrume(c, 330, 2, 58); B.llanta(c, 338, -84, 27); B.llanta(c, 362, -28, 28, "#a3abaf");

    // 2. La casa de los peludos: balcón, matas y ropa colgada
    pared(410, 240, 300, NARANJA, true);
    r(430, -262, 74, 100, HUECO); r(464, -262, 4, 100, "#8a4731"); ventana(536, -252, 56, 52);
    r(420, -164, 196, 9, "#efe8dc"); for (let x = 424; x < 616; x += 13) r(x, -204, 3.5, 42, NEGRO); r(420, -207, 196, 6, NEGRO); mata(440, -207); mata(596, -207);
    B.linea(c, [[424, -240], [516, -231], [612, -240]], "#efe8dc", 2.5);
    B.curva(c, "M508 -232 l34 0 l9 13 l-9 5 l0 24 l-34 0 l0 -24 l-9 -5 Z", "#fff"); B.curva(c, "M560 -235 h30 l3 42 h-13 l-5 -27 l-5 27 h-13 Z", "#3f5f88");
    r(434, -116, 58, 116, "#74392b"); r(441, -108, 44, 46, "#8a4731"); B.circulo(c, 482, -52, 4, "#ffe14d"); ventana(536, -122, 60, 52); for (let i = 0; i < 4; i++) r(544 + i * 14, -122, 3, 52, "#fff");

    arbol(682, 21);

    // 3. La iglesia
    const BLANCO = "#fbf6ea", SOMBRA = "#ddd2bc", TEJA = "#b5603c";
    const torre = x => {
      r(x, -330, 88, 330, BLANCO); r(x + 72, -330, 16, 330, SOMBRA); r(x - 6, -334, 100, 11, TEJA); r(x - 4, -226, 96, 8, SOMBRA);
      B.curva(c, `M${x + 24} -240 V-286 A20 20 0 0 1 ${x + 64} -286 V-240 Z`, "#3b2b28"); B.curva(c, `M${x + 32} -254 Q${x + 36} -260 ${x + 37} -272 Q${x + 44} -284 ${x + 51} -272 Q${x + 52} -260 ${x + 56} -254 Z`, "#e0ac12"); B.circulo(c, x + 44, -251, 4, "#a87c18"); // Campana
      B.curva(c, `M${x + 4} -334 Q${x + 6} -384 ${x + 44} -398 Q${x + 82} -384 ${x + 84} -334 Z`, TEJA); B.curva(c, `M${x + 44} -398 Q${x + 82} -384 ${x + 84} -334 H${x + 66} Q${x + 66} -380 ${x + 44} -398 Z`, "#8a4731");
      B.curva(c, `M${x + 30} -120 V-164 A14 14 0 0 1 ${x + 58} -164 V-120 Z`, "#2f3e45");
    };
    r(800, -262, 236, 262, BLANCO); B.curva(c, "M792 -260 L918 -338 L1044 -260 Z", TEJA); B.curva(c, "M824 -262 L918 -320 L1012 -262 Z", BLANCO);
    r(915, -380, 6, 46, NEGRO); r(904, -368, 28, 6, NEGRO);
    torre(716); torre(1032);
    B.circulo(c, 918, -214, 33, TEJA); B.circulo(c, 918, -214, 26, "#2f3e45"); const vitral = ["#0093B5", "#ffe14d", "#d8322b", "#9CC634"];
    const roseta = () => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; B.circulo(c, 918 + 16 * Math.cos(a), -214 + 16 * Math.sin(a), 6, vitral[i % 4]); } B.circulo(c, 918, -214, 6, "#fff"); }; roseta();
    r(806, -166, 224, 7, SOMBRA); for (const x of [826, 998]) { r(x, -159, 14, 141, SOMBRA); r(x - 4, -159, 22, 8, TEJA); }
    B.curva(c, "M866 -18 V-96 A52 52 0 0 1 970 -96 V-18 Z", TEJA); B.curva(c, "M876 -18 V-94 A42 42 0 0 1 960 -94 V-18 Z", "#5a3420"); r(916, -134, 4, 116, "#3b2114"); for (const x of [908, 928]) B.circulo(c, x, -64, 3.5, "#ffe14d");
    r(822, -18, 192, 9, "#cfc8bb"); r(806, -9, 224, 9, "#b9b3a8"); // Escalones

    arbol(1310, 24); arbol(1156, 19);

    // 4. Barbería
    pared(1346, 226, 236, AZUL); ventana(1366, -210); ventana(1488, -210); letrero("Barbería", 1360, -152, 170, 38, NEGRO, "#fff");
    r(1368, -104, 92, 74, "#fff"); r(1373, -99, 82, 64, "#bfe6ee"); r(1470, -104, 56, 104, HUECO); ventanas.push([1373, -99, 82, 64]);
    const vidriera = () => { B.caja(c, 1398, -58, 34, 23, "#d8322b", 5); B.caja(c, 1404, -78, 22, 24, "#1b1e23", 8); B.circulo(c, 1415, -82, 10, "#b97a50"); B.curva(c, "M1404 -83 Q1404 -96 1416 -95 Q1427 -94 1426 -84 Z", "#1b1e23"); }; vidriera();
    r(1540, -112, 18, 66, "#fff", 4); c.save(); c.beginPath(); c.rect(1541, -106, 16, 54); c.clip(); for (let i = -1; i < 5; i++) B.linea(c, [[1536, -96 + i * 18], [1562, -110 + i * 18]], i % 2 ? "#d8322b" : "#24479a", 6); c.restore(); r(1537, -117, 24, 8, "#8f9aa1", 3); r(1537, -50, 24, 8, "#8f9aa1", 3);

    // 5. La tienda del dominó
    pared(1584, 284, 256, CREMA); ventana(1610, -234); ventana(1776, -234); letrero("Los Compadres", 1602, -184, 226, 34, VERDE, NEGRO, 23);
    r(1622, -122, 186, 122, HUECO); for (let y = -78; y < -22; y += 25) { r(1630, y + 17, 170, 4, "#7d5229"); for (let i = 0; i < 11; i++) r(1634 + i * 15, y + 3, 9, 14, ["#d8322b", "#ffe14d", "#0093B5", "#9CC634", "#fff"][(i * 3 + y) % 5 >= 0 ? (i * 3) % 5 : (i * 2) % 5], 2); }
    for (let i = 0; i < 10; i++) B.curva(c, `M${1604 + i * 22.4} -143 h22.4 v20 a11.2 9 0 0 1 -22.4 0 Z`, i % 2 ? "#fff" : AZUL); // Toldo

    // 6. Muro con grafiti
    pared(1882, 300, 214, LADRILLO, true); mata(1912, -214); mata(2148, -214);
    const grafiti = luz => { c.save(); c.translate(2012, -112); c.rotate(-.05); c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.font = "900 48px Lexend, sans-serif"; if (luz) { c.shadowColor = c.strokeStyle = luz; c.shadowBlur = 28; c.lineWidth = 7; } else { c.strokeStyle = NEGRO; c.lineWidth = 14; } c.strokeText("MEDALLO", 0, 0, 226); c.shadowBlur = 0; c.fillStyle = luz ? "#fff" : "#ffe14d"; c.fillText("MEDALLO", 0, 0, 226); c.restore(); }; grafiti();

    // 7. La tienda De Una, de donde sale la viejita
    pared(2214, 312, 232, "#f6f3ec"); r(2214, -222, 271, 58, "#e6372e"); r(2214, -168, 271, 6, "#ffe14d"); letrero("DE UNA", 2262, -216, 176, 46, "#e6372e", "#fff", 40);
    r(2300, -138, 104, 138, "#4a5259"); r(2306, -132, 44, 132, "#bfe6ee"); r(2354, -132, 44, 132, "#bfe6ee"); ventanas.push([2306, -132, 44, 126], [2354, -132, 44, 126]); r(2344, -76, 4, 24, "#1b1e23"); r(2356, -76, 4, 24, "#1b1e23");
    r(2226, -138, 62, 66, "#ffe14d"); B.texto(c, "2x1", 2257, -112, 27, "#e6372e"); B.texto(c, "arepas", 2257, -88, 14, NEGRO); r(2416, -138, 58, 66, "#fff"); r(2420, -134, 50, 58, "#e6372e"); B.texto(c, "¡Barato!", 2445, -105, 12, "#fff");
    for (const [x, y, w, h] of [[2224, -30, 34, 30], [2260, -26, 32, 26], [2232, -54, 32, 24], [2418, -32, 36, 32]]) { r(x, y, w, h, "#c79a62"); r(x, y + h / 2 - 2, w, 4, "#e8d3a8"); }

    if (!noche) return;
    // De noche: se oscurece todo y se prenden ventanas, letreros, vitrales y grafiti.
    c.save(); c.globalCompositeOperation = "source-atop"; c.fillStyle = "rgba(12,12,44,.74)"; c.fillRect(0, -B.alto, B.ancho, B.alto); c.restore();
    c.save(); c.shadowColor = "#ffb347"; c.shadowBlur = 18; ventanas.forEach(([x, y, w, h], i) => { if (i % 4 !== 1) r(x, y, w, h, BOMBILLOS[i % 5]); });
    const luzPuerta = (x, y, w, h) => { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, "rgba(255,211,107,.75)"); g.addColorStop(1, "rgba(255,170,70,.2)"); c.fillStyle = g; c.fillRect(x, y, w, h); };
    luzPuerta(92, -112, 206, 112); luzPuerta(1622, -112, 186, 112); luzPuerta(1470, -104, 56, 104); roseta();
    for (const x of [716, 1032]) B.curva(c, `M${x + 30} -120 V-164 A14 14 0 0 1 ${x + 58} -164 V-120 Z`, "#ffd36b"); c.restore(); vidriera();
    letreros.forEach(([t, x, y, w, h, tam], i) => { const luz = LUCES[(i * 2 + 1) % LUCES.length], p = Noche.caja(x, y, w, h, 6); c.fillStyle = "#14122e"; c.fill(p); Noche.tubo(c, p, luz, 3); c.save(); c.shadowColor = luz; c.shadowBlur = 16; B.texto(c, t, x + w / 2, y + h / 2 + 1, tam, "#fff", w - 14); c.restore(); });
    const tubo = (t, color, g = 3) => Noche.tubo(c, new Path2D(t), color, g), aro = new Path2D(); aro.arc(207, -254, 30, 0, 7); Noche.tubo(c, aro, NEON.naranja, 4);
    tubo("M410 -297 H650", NEON.rosa); tubo("M1346 -233 H1572", NEON.azul); tubo("M1584 -253 H1868", NEON.naranja); tubo("M20 -193 H390", NEON.verde);
    tubo("M824 -262 L918 -320 L1012 -262", NEON.amarillo); tubo("M918 -380 V-338 M904 -365 H932", "#ffffff"); tubo("M876 -18 V-94 A42 42 0 0 1 960 -94 V-18", NEON.amarillo);
    grafiti(NEON.rosa);
  },

  /* ---------- La gente: se dibuja en cada cuadro porque se mueve ----------
     p: dónde empieza la cuadra en la pantalla. baja: cuánto baja la calle en cada punto. n: noche. */
  gente(c, e, p, base, baja, n, t) {
    const u = e.u, poner = (x, y, z, ancho, dibujar) => {
      const q = p + x * u; if (q < -ancho * u || q > e.ancho + ancho * u) return;
      c.save(); c.translate(q, base + y * u + baja(q)); c.scale(u * z, u * z); dibujar.call(this, c, t, color => Noche.tinte(color, n, .42)); c.restore();
    };
    poner(262, 13, 1.12, 130, this.montallantero);
    poner(570, 13, 1.25, 170, this.peludos);
    poner(1232, 15, 1.12, 150, this.empanadas);
    poner(1716, 14, 1.15, 160, this.domino);
    poner(2060, 15, 1.15, 100, this.perro);
  },
  sombra(c, x, w) { c.fillStyle = "rgba(20,23,26,.25)"; c.beginPath(); c.ellipse(x, 1, w, 5, 0, 0, 7); c.fill(); },
  // Humo o vapor que sube y se deshace.
  humo(c, x, y, t, cuantas, alto, r, fuerza) { for (let i = 0; i < cuantas; i++) { const f = (t * .45 + i / cuantas) % 1; this.circulo(c, x + Math.sin(f * 6 + i * 2) * 7 * f, y - f * alto, r * (.5 + f), `rgba(245,245,245,${fuerza * (1 - f) * Math.min(1, f * 6)})`); } },

  montallantero(c, t, q) {
    const L = (a, b, g) => this.linea(c, a, q(b), g), golpe = Math.abs(Math.sin(t * 4)), k = [-20, -84];
    this.sombra(c, 5, 58); this.caja(c, -44, -26, 38, 26, q("#8a5a24"), 4); // Butaco
    L([[-24, -32], [6, -34], [8, -4]], "#24479a", 15); L([[7, -3], [18, -3]], "#1b1e23", 8);
    L([[-25, -36], [-21, -62]], "#2f5fb0", 25); this.circulo(c, k[0], k[1], 13, q("#a56a42")); this.curva(c, "M-34 -86 Q-33 -102 -18 -101 Q-7 -99 -6 -89 L4 -87 L4 -84 L-34 -84 Z", q("#d8322b"));
    this.llanta(c, 36, -24, 24, q("#a3abaf"));
    const m = [12 + 4 * golpe, -58 + 14 * golpe]; L([[-18, -64], [-4, -50], m], "#a56a42", 8); L([m, [m[0] + 17, m[1] - 12 + 14 * golpe]], "#7d5229", 4); L([[m[0] + 14, m[1] - 16 + 14 * golpe], [m[0] + 20, m[1] - 7 + 14 * golpe]], "#1b1e23", 9);
  },

  // Dos peludos sentados en la acera, cada uno con su cigarrillo.
  peludos(c, t, q) {
    this.sombra(c, 0, 92); this.caja(c, -88, -17, 176, 17, q("#a39c90"), 3); this.caja(c, -88, -17, 176, 5, q("#cfc8bb"), 2);
    const uno = (x, lado, d) => {
      const L = (a, b, g) => this.linea(c, a, q(b), g), C = (trazo, b) => this.curva(c, trazo, q(b));
      const chupa = Math.max(0, Math.sin(t * .9 + d.fase)) ** 2, cabeceo = Math.sin(t * d.ritmo) * .07; // chupa: 1 = el cigarrillo en la boca.
      c.save(); c.translate(x, 0); c.scale(lado, 1);
      L([[-8, -24], [20, -46], [23, -4]], d.jean, 15); L([[22, -2], [36, -2]], d.tenis, 9);
      L([[-6, -24], [30, -40], [35, -3]], d.jean, 15); L([[34, -1], [49, -1]], d.tenis, 9); L([[27, -39], [32, -35]], "#e3b08a", 6); // Rodilla rota
      L([[-10, -28], [-5, -62]], d.camisa, 29);
      c.save(); c.translate(-2, -74); c.rotate(cabeceo);
      C("M-16 -20 Q-26 6 -23 42 Q-10 50 0 42 L4 -8 Z", d.pelo); this.circulo(c, 2, -14, 15, q(d.piel)); this.circulo(c, 17, -11, 3.6, q(d.piel));
      if (d.barba) C("M-4 -8 Q2 -3 16 -6 Q19 8 8 14 Q-4 10 -4 -8 Z", d.pelo);
      C("M-16 -12 Q-19 -33 3 -33 Q19 -32 17 -20 Q6 -24 0 -15 Q2 14 -2 40 Q-14 48 -22 38 Q-20 6 -16 -12 Z", d.pelo);
      this.circulo(c, 11, -15, 1.9, "#1b1e23"); if (d.balaca) L([[-15, -21], [16, -21]], d.balaca, 5);
      c.restore();
      const mano = [34 - 15 * chupa, -52 - 27 * chupa]; L([[-4, -64], [12 + 4 * chupa, -46], mano], d.piel, 8); L([[-4, -64], [3, -56]], d.camisa, 12);
      const punta = [mano[0] + 11, mano[1] - 3]; L([mano, punta], "#fff", 3.4); this.circulo(c, punta[0], punta[1], 2.4, chupa > .6 ? "#ff7a1a" : "#d8522b");
      this.humo(c, punta[0], punta[1] - 3, t + d.fase, 4, 62, 6, .6); if (chupa < .5) this.humo(c, 24, -84, t * 1.2 + d.fase + .4, 3, 46, 9, .5 - chupa);
      c.restore();
    };
    uno(-46, 1, { fase: 0, ritmo: 5, pelo: "#24161c", piel: "#d9a57e", camisa: "#1b1e23", jean: "#3f5f88", tenis: "#fff", barba: true });
    uno(50, -1, { fase: 2.6, ritmo: 3.2, pelo: "#8a5230", piel: "#e3b08a", camisa: "#7a2430", jean: "#2f3e55", tenis: "#1b1e23", balaca: "#9CC634" });
  },

  empanadas(c, t, q) {
    const L = (a, b, g) => this.linea(c, a, q(b), g), C = (trazo, b) => this.curva(c, trazo, q(b)), r = (x, y, w, h, b, z) => this.caja(c, x, y, w, h, q(b), z), va = Math.sin(t * 3);
    this.sombra(c, 0, 84); L([[52, -4], [52, -206]], "#8f9aa1", 5);
    // La señora: moña canosa, vestido de flores y delantal
    C("M-34 0 Q-34 -70 -24 -112 Q-8 -122 8 -112 Q18 -70 20 0 Z", "#d13f7c"); for (const [x, y] of [[-24, -92], [10, -98], [-28, -72]]) this.circulo(c, x, y, 3.2, q("#ffe14d")); C("M-20 -104 L6 -104 L12 -50 L-26 -50 Z", "#fff");
    this.circulo(c, -10, -154, 9, q("#c9c4bb")); this.circulo(c, -7, -133, 17, q("#c98f68")); C("M-25 -130 Q-28 -153 -7 -153 Q13 -152 11 -136 Q0 -146 -14 -138 Q-18 -130 -25 -130 Z", "#c9c4bb");
    this.circulo(c, 0, -134, 1.9, "#1b1e23"); this.circulo(c, 9, -134, 1.9, "#1b1e23"); this.circulo(c, -20, -127, 2.6, q("#ffe14d")); c.strokeStyle = "#7a2f24"; c.lineWidth = 2.4; c.beginPath(); c.arc(4, -129, 6, .3, 2.4); c.stroke();
    // Mesa, vitrina con empanadas y olla
    r(-76, -62, 146, 8, "#efe8dc", 2); r(-72, -55, 138, 48, "#9CC634", 3); this.texto(c, "Empanadas", -3, -30, 21, "#1b1e23", 126); L([[-64, -7], [-64, 0]], "#4a5259", 5); L([[58, -7], [58, 0]], "#4a5259", 5);
    r(-74, -98, 50, 36, "#d9f0f5", 3); for (let i = 0; i < 6; i++) C(`M${-71 + i % 3 * 15} ${i < 3 ? -66 : -81} a7 9 0 0 1 14 0 Z`, "#f0a92a"); r(-74, -80, 50, 2, "#8f9aa1"); r(-76, -100, 54, 5, "#d8322b", 2);
    this.curva(c, "M22 -80 H66 L61 -62 H27 Z", q("#4a5259")); r(18, -83, 52, 5, "#8f9aa1", 2); for (const x of [31, 43, 55]) this.circulo(c, x, -85 + Math.sin(t * 9 + x) * 1.2, 5, q("#f0a92a"));
    this.humo(c, 44, -90, t, 5, 74, 9, .55);
    const mano = [30 + 5 * va, -104 - 3 * va]; L([[6, -108], [18, -92], mano], "#c98f68", 9); L([mano, [44 + 6 * va, -86]], "#a3abaf", 3.5); L([[-24, -106], [-38, -84], [-30, -68]], "#c98f68", 9);
    // Parasol
    C("M-72 -184 Q-50 -230 36 -236 Q122 -230 132 -184 Z", "#0093B5"); C("M-28 -184 Q-10 -226 36 -236 Q14 -214 10 -184 Z", "#fff"); C("M54 -184 Q56 -214 36 -236 Q88 -224 94 -184 Z", "#fff"); this.circulo(c, 36, -237, 4, q("#1b1e23"));
  },

  // Dos señores jugando dominó afuera de la tienda.
  domino(c, t, q) {
    const L = (a, b, g) => this.linea(c, a, q(b), g), pega = Math.max(0, Math.sin(t * 1.7)) ** 6; // El que tira la ficha con toda.
    this.sombra(c, 0, 92);
    const senor = (x, lado, d) => {
      c.save(); c.translate(x, 0); c.scale(lado, 1);
      L([[-20, -78], [-16, -34], [14, -34]], d.silla, 6); L([[-14, -34], [-20, 0]], d.silla, 5); L([[10, -34], [14, 0]], d.silla, 5);
      L([[-4, -42], [24, -42], [24, -4]], d.pantalon, 15); L([[24, -3], [36, -3]], "#1b1e23", 8); L([[-5, -46], [-2, -76]], d.camisa, 27);
      this.circulo(c, 3, -104, 14, q(d.piel)); this.circulo(c, 16, -101, 3.6, q(d.piel)); this.circulo(c, 10, -106, 1.9, "#1b1e23"); L([[8, -96], [15, -96]], d.bigote, 4.5);
      this.curva(c, "M-20 -109 H24 L22 -114 H15 Q14 -127 2 -126 Q-10 -127 -11 -114 H-18 Z", q(d.sombrero)); L([[-10, -115], [14, -115]], "#1b1e23", 4);
      const m = [36, -64 - 34 * d.alza]; L([[0, -76], [16, -62 - 14 * d.alza], m], d.piel, 8); L([[0, -76], [8, -69 - 6 * d.alza]], d.camisa, 11); if (d.alza) this.caja(c, m[0] + 1, m[1] - 5, 8, 12, "#fff", 2);
      c.restore();
    };
    senor(-62, 1, { silla: "#d8322b", pantalon: "#635346", camisa: "#fff", piel: "#b97a50", bigote: "#c9c4bb", sombrero: "#efe3c4", alza: pega });
    senor(62, -1, { silla: "#d8322b", pantalon: "#2f3e55", camisa: "#0093B5", piel: "#d9a57e", bigote: "#4a3428", sombrero: "#8a5a24", alza: 0 });
    L([[-26, -54], [-28, 0]], "#d8d2c6", 5); L([[26, -54], [28, 0]], "#d8d2c6", 5); this.caja(c, -36, -60, 72, 8, q("#fff"), 3);
    for (const [x, w] of [[-16, 11], [-3, 11], [10, 6]]) this.caja(c, x, -65, w, 5, q("#23272c"), 1);
    this.caja(c, 21, -75, 9, 15, q("#efe8dc"), 2); this.humo(c, 25, -77, t, 2, 22, 3.5, .5); // El tinto
  },

  // Un criollito echado, moviendo la cola.
  perro(c, t, q) {
    const L = (a, b, g) => this.linea(c, a, q(b), g), cola = Math.sin(t * 9) * 9;
    this.sombra(c, 0, 48); L([[-34, -12], [-46, -20], [-52, -32 + cola]], "#c98a4a", 7); L([[-26, -14], [14, -17]], "#c98a4a", 25); L([[-28, -4], [-12, -4]], "#b0743a", 8); L([[16, -5], [36, -4]], "#c98a4a", 8); L([[30, -4], [37, -4]], "#fff", 8);
    L([[16, -20], [24, -36]], "#c98a4a", 15); this.circulo(c, 27, -42, 12, q("#c98a4a")); L([[33, -38], [43, -37]], "#e8c79a", 9); this.circulo(c, 47, -39, 3, "#1b1e23"); this.circulo(c, 31, -45, 1.9, "#1b1e23");
    this.curva(c, "M17 -48 Q12 -60 20 -62 Q27 -56 27 -50 Z", q("#8a5a2c")); L([[17, -29], [31, -31]], "#d8322b", 4);
  }
};
