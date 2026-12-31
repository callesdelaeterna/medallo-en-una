/* SIN BAJARLA: el tercer mapa, en Barrio Antioquia, el barrio pegado al aeropuerto Olaya Herrera.
   La única regla: levantarla y no bajarla. Cuando la rueda toca el piso, se acabó, y dice cuántos metros avanzó y cuánto duró.
   No tiene enemigos, turbo, casco ni trucos, y no suma para los récords, premios ni retos del barrio.
   El récord es por moto y va en la clave "sinBajarla": { moto: { m: metros, s: segundos } }. Los números que se mueven están en ajustes.js (SIN BAJARLA). */

const SinBajar = {
  v: null,
  pista: a => Object.assign(Object.create(a), { lomasDesde: a.sinPlano, pista: x => SinBajar.altura(x, a) }),
  // La calle: en cada tramo de 180 metros, una loma empinada y después un hueco. Los policías acostados (a los 15, 88 y 163 metros) quedan en lo plano.
  // Cada tramo es un poquito más alto y más empinado que el anterior, hasta el más bravo (sinCrece).
  nivel(n, a) { const k = Math.min(1, n / Math.max(1, a.sinCrece - 1)); return [a.sinLoma, a.sinRampa, a.sinBravaGrados].map(([de, hasta]) => de + (hasta - de) * k); },
  // Las especiales son más altas (sinBravaLoma), caen en seco y no traen hueco después: La Brava (cada sinBrava lomas) y La Imposible (una sola, la primera pasados sinImposible metros).
  CIMA: 51, // Metros desde que empieza el tramo hasta la mitad de la cima.
  especial(n, a) {
    const imposible = Math.ceil((a.sinImposible + a.sinSalida - a.sinPlano - this.CIMA) / 180);
    return n < 0 ? "" : a.sinImposible && n === imposible ? "imposible" : a.sinBrava && (n + 1) % a.sinBrava === 0 ? "brava" : "";
  },
  altura(x, a) {
    const p = x - a.sinPlano; if (p <= 0) return 0;
    const n = Math.floor(p / 180), q = p - n * 180, cual = this.especial(n, a), nivel = this.nivel(n, a), [alto, r] = cual ? a.sinBravaLoma : nivel;
    const cae = cual ? Math.PI / 2 * alto / Math.tan((cual === "brava" ? nivel[2] : a.sinImposibleGrados) * Math.PI / 180) : r;
    const bulto = (centro, baja) => { const d = Math.abs(q - centro) - 3, l = q < centro ? r : baja; return d <= 0 ? 1 : d >= l ? 0 : (1 + Math.cos(Math.PI * d / l)) / 2; };
    return alto * (bulto(this.CIMA, cae) - (cual ? 0 : .8 * bulto(126, r)));
  },
  // La especial que viene cerca de la rueda de adelante, para avisarla.
  viene(x, a) { const p = x - a.sinPlano, n = Math.floor(p / 180); return p - n * 180 < this.CIMA + 3 ? this.especial(n, a) : ""; },
  get records() { return leer(suya("sinBajarla"), {}); },
  record(id) { return this.records[id]?.m || 0; },
  nueva() { this.v = { inicio: null, desde: null, previo: 0, t: 0, m: 0, fin: 0, avion: null, proximo: AJUSTES.avionDesde, vez: 0, record: this.record(MOTO), hito: 0, paso: false }; },

  // Va después de cada paso de la física.
  paso(dt, sim) {
    const v = this.v, a = AJUSTES, x = sim.chasis.getPosition().x, arriba = sim.enRueda && !sim.caido, avanza = x - (v.x ?? x); v.x = x;
    if (v.fin) { v.fin += dt; if (v.avion) v.avion.t += dt; return; }
    if (sim.caido) { v.fin = dt; return; }
    if (v.inicio === null) { // Todavía no cuenta: tiene que ir en una rueda, pasada la salida. Un brinquito no vale como arranque.
      if (!arriba || x < a.sinSalida) { v.desde = null; v.previo = 0; return; }
      v.desde ??= x; v.previo += dt; if (v.previo > .4) { v.inicio = v.desde; v.t = v.previo; v.m = x - v.inicio; }
      return;
    }
    if (sim.delanteraEnPiso) { v.fin = dt; return; } // La llanta de adelante tocó el piso: perdió. Sin perdón.
    if (sim.porSalvar) { v.inicio += avanza; if (v.avion) this.pasoAvion(dt, sim); return; } // Con la cola en la calle no suman ni los metros ni los segundos.
    v.t += dt;
    if (arriba) v.m = Math.max(v.m, x - v.inicio);
    this.pasoAvion(dt, sim);
  },

  /* ---------- El avión que pasa bajito: el viento empuja la rueda hacia abajo ---------- */
  AVISO: 1.5, CRUZA: 3.2, SOPLA: 1.2, DURA: .5, // Segundos: aviso, lo que se demora en cruzar la pantalla, cuándo pasa por encima de la moto y cuánto dura el viento.
  pasoAvion(dt, sim) {
    const v = this.v, a = AJUSTES;
    if (!v.avion) { if (a.avionGolpe > 0 && v.m > v.proximo) { v.avion = { t: -this.AVISO }; v.vez++; } return; }
    const t = v.avion.t += dt, f = (t - this.SOPLA) / this.DURA;
    if (f > 0 && f < 1 && sim.tiempoRueda > 0) sim.chasis.applyTorque(-a.avionGolpe * Math.min(1, .6 + .1 * v.vez) * (sim.m.peso + a.pesoPiloto) * Math.sin(Math.PI * f), true);
    if (t > this.CRUZA) { v.avion = null; v.proximo = v.m + a.avionCada; }
  },

  /* ---------- Lo que se ve en la partida ---------- */
  aviso(sim) {
    const v = this.v; if (v.fin) return sim.caido ? "" : "¡La bajaste!";
    const cola = Muertazo.aviso(sim); if (cola) return cola;
    if (v.avion && v.avion.t < this.SOPLA + this.DURA) return "¡Viene un avión! Sostenela con GAS";
    const x = sim.chasis.getPosition().x + sim.m.entreEjes, cual = this.viene(x, AJUSTES); if (cual) return cual === "brava" ? "¡Viene La Brava! Bajada seca" : "¡LA IMPOSIBLE! Agarrate, parce";
    if (x < AJUSTES.sinPlano + 30 && sim.reductores(x, x + 4 + Math.max(0, sim.velocidad) * 1.5).length) return "¡Ojo, policía acostado!"; // Solo el primero: los demás tienen su señal.
    if (v.inicio !== null) return "";
    if (sim.velocidad < 6) return "Mantené GAS pa' coger velocidad";
    return sim.tiempoRueda > 0 ? "" : "Soltá y pisá GAS rapidito";
  },
  cuadro() {
    const v = this.v, m = Math.floor(v.m);
    $("queHace").textContent = v.inicio === null ? "Levantala" : "Sin bajarla"; $("segundos").textContent = m; $("unidad").textContent = "m";
    $("detalle").textContent = `${uno(v.t)} s · ${Math.max(0, Math.round(sim.velocidad * 3.6))} km/h`;
    if (v.fin) return;
    const campana = notas => { if (sonido.ctx && !sonido.callado) sonido.campanas(notas, .08); };
    if (v.record && !v.paso && v.m > v.record) { v.paso = true; mensaje("¡Pasaste tu récord!"); campana([523, 659, 784, 1047]); }
    const n = Math.floor(v.m / 500); if (n > v.hito) { v.hito = n; mensaje(n % 2 ? `¡${n * 500} metros!` : n === 2 ? "¡Un kilómetro en una!" : `¡${n / 2} kilómetros en una!`); campana([659, 988]); }
    if (v.avion && !v.avion.suena) { v.avion.suena = true; if (sonido.ctx && !sonido.callado) { sonido.soplo(.5, 2.9, 140, 520, .8); sonido.soplo(.45, 2.2, 700, 160, .7, 2.5); } }
  },
  terminar() {
    const v = this.v, m = Math.floor(v.m), antes = this.record(MOTO), nuevo = m > antes;
    if (nuevo) guardar(suya("sinBajarla"), { ...this.records, [MOTO]: { m, s: Math.round(v.t * 10) / 10 } });
    Puntos.sinBajar(m); contarPartida(); sonido.final(nuevo);
    $("finTitulo").textContent = nuevo ? "¡Qué chimba! Nuevo récord" : !m ? "Levantala y no la bajés" : m < 100 ? "¡Uy, duró poquito!" : m < 400 ? "Ahí vas cogiendo, parce" : m < 1000 ? "¡Eso, qué nota!" : "¡Puro Bike Life!";
    $("finTitulo").className = nuevo ? "nuevo" : ""; $("finNumero").innerHTML = m + "<small>m</small>";
    $("finTexto").innerHTML = [m && `Duraste ${uno(v.t)} s`, `Récord ${Math.max(m, antes)} m`, !nuevo && m && antes > m && `Te faltaron ${antes - m} m`].filter(Boolean).map(t => `<span>${t}</span>`).join("");
    $("btnInvita").hidden = true; listoDesde = performance.now() + 250; mostrar("fin");
  },

  /* ---------- Dibujo: Barrio Antioquia por la mañana, con el aeropuerto atrás ----------
     Las casas se dibujan una sola vez en una tira que se repite. Medidas en una pantalla de 1080 de alto; "y" negativa hacia arriba. */
  ANCHO: 3080, ALTO: 480, CORTES: [0, 260, 540, 800, 860, 1190, 1450, 1600, 1750, 1900, 2060, 2310, 2590, 2850, 3080],
  tira(E) { const clave = E.u + "|" + E.dpr; if (this.clave !== clave) { this.clave = clave; this.casas = E.tira(this.ANCHO, this.ALTO, c => this.dibujarCasas(c)); } return this.casas; },
  dibujarCasas(c) {
    const B = Barrio, r = (x, y, w, h, k, z) => B.caja(c, x, y, w, h, k, z), NEGRO = "#1b1e23", HUECO = "#4b3a33"; c.translate(0, this.ALTO);
    const mata = (x, y) => { r(x - 9, y - 14, 18, 14, "#c4714a", 3); for (const [a, b, q] of [[-8, -20, 9], [8, -20, 9], [0, -27, 10]]) B.circulo(c, x + a, y + b, q, "#3f7f38"); B.circulo(c, x + 5, y - 27, 3.5, "#ff5a7a"); B.circulo(c, x - 7, y - 21, 3.5, "#ffe14d"); };
    const arbol = (x, q) => { r(x - 5, -60, 10, 60, "#5a4032"); B.circulo(c, x, -90, q, "#3f7f38"); B.circulo(c, x - q * .3, -98, q * .55, "#55994a"); };
    const ventana = (x, y, w = 48, h = 52) => { r(x, y, w, h, "#fff"); r(x + 5, y + 5, w - 10, h - 10, "#2f3e45"); r(x + 5, y + 5, w - 10, 12, "#4d6570"); for (let i = 1; i < 4; i++) r(x + i * w / 4 - 1, y + 3, 2.5, h - 6, "#e9e4d8"); };
    const balcon = (x, y, w, k) => { r(x + 14, y - 82, 50, 82, HUECO); r(x + 37, y - 82, 4, 82, "#8a4731"); ventana(x + w - 66, y - 76); r(x - 4, y, w + 8, 9, "#efe8dc"); for (let i = x; i < x + w; i += 13) r(i, y - 38, 3.5, 40, k); r(x - 4, y - 41, w + 8, 6, k); mata(x + 10, y - 41); mata(x + w - 14, y - 41); };
    const pared = (x, w, h, k, ladrillo) => { r(x, -h, w, h, k); if (ladrillo) for (let y = -h + 22; y < 0; y += 18) r(x, y, w, 2.5, "rgba(60,20,5,.14)"); r(x + w * .9, -h, w * .1, h, "rgba(40,15,5,.13)"); r(x - 4, -h - 1, w + 8, 12, "#efe8dc"); r(x, -34, w, 34, "rgba(40,20,10,.22)"); };
    const letrero = (t, x, y, w, h, k, letra, tam) => { r(x, y, w, h, k, 6); B.texto(c, t, x + w / 2, y + h / 2 + 1, tam, letra, w - 14); };
    const puerta = (x, k) => { r(x, -108, 56, 108, k); r(x + 7, -100, 42, 42, "rgba(255,255,255,.18)"); B.circulo(c, x + 47, -48, 4, "#ffe14d"); };
    const tanque = (x, y) => { r(x, y - 40, 52, 40, NEGRO, 7); r(x + 4, y - 46, 44, 8, "#343a41", 4); };
    const antena = (x, y) => { B.linea(c, [[x, y], [x, y - 46]], "#6b757b", 3.5); for (const q of [-44, -34, -24]) B.linea(c, [[x - 15, y + q], [x + 15, y + q]], "#6b757b", 2.5); };
    const ropa = (x, y, w) => { B.linea(c, [[x, y], [x, y - 58]], "#6b757b", 4); B.linea(c, [[x + w, y], [x + w, y - 58]], "#6b757b", 4); B.linea(c, [[x, y - 54], [x + w / 2, y - 47], [x + w, y - 54]], "#efe8dc", 2.5); ["#fff", "#ff5a7a", "#2f5fb0", "#ffe14d", "#9CC634"].forEach((k, i) => { const p = x + 14 + i * (w - 28) / 5; r(p, y - 49, (w - 28) / 5 - 7, i % 2 ? 24 : 32, k, 2); }); };
    const toldo = (x, w, y, k) => { const n = Math.round(w / 23), z = w / n; for (let i = 0; i < n; i++) B.curva(c, `M${x + i * z} ${y} h${z} v20 a${z / 2} 9 0 0 1 ${-z} 0 Z`, i % 2 ? "#fff" : k); };

    // 1. Casa verde de tres pisos
    pared(10, 246, 332, "#8fc9a8"); balcon(28, -232, 206, NEGRO); balcon(28, -126, 206, NEGRO); puerta(40, "#17603c"); ventana(136, -100, 84, 58); tanque(30, -332); antena(210, -332);
    // 2. Panadería
    pared(264, 270, 228, "#f2c65a"); ventana(288, -206); ventana(374, -206); ventana(460, -206); letrero("Panadería", 284, -146, 226, 36, "#a4502f", "#fff", 26); toldo(284, 226, -106, "#a4502f"); r(294, -78, 146, 78, HUECO); r(300, -52, 134, 52, "#d9f0f5", 4);
    for (const [y, k] of [[-44, "#d99a4a"], [-24, "#c47a35"]]) { for (let i = 0; i < 6; i++) B.curva(c, `M${306 + i * 21} ${y + 12} a9 10 0 0 1 18 0 Z`, k); r(302, y + 12, 130, 3, "#8f9aa1"); } r(450, -78, 54, 78, "#7d3f25"); ropa(300, -228, 190);
    // 3. Casa de ladrillo, de tres pisos y a medio echar plancha
    pared(544, 252, 306, "#b5603c", true); balcon(562, -206, 214, "#fff"); ventana(576, -290); ventana(714, -290); puerta(700, "#24479a"); r(566, -96, 112, 96, "#8f9aa1"); for (let y = -90; y < 0; y += 11) r(566, y, 112, 2, "#6b757b"); for (const x of [560, 640, 720, 780]) { B.linea(c, [[x, -306], [x - 3, -338]], "#7a5a48", 3); B.linea(c, [[x + 7, -306], [x + 9, -334]], "#7a5a48", 3); }
    arbol(830, 30);
    // 4. El mural del barrio
    pared(864, 322, 246, "#1f7a8c"); c.save(); c.beginPath(); c.rect(876, -226, 298, 204); c.clip(); const g = c.createLinearGradient(0, -226, 0, -20); g.addColorStop(0, "#2a5fa8"); g.addColorStop(.55, "#ff8a5c"); g.addColorStop(1, "#ffd36b"); c.fillStyle = g; c.fillRect(876, -226, 298, 204);
    B.circulo(c, 1100, -118, 40, "#fff3c4"); B.curva(c, "M876 -84 Q930 -146 986 -96 Q1040 -150 1098 -92 Q1140 -124 1174 -96 V-20 H876 Z", "#2f6b45"); for (let i = 0; i < 22; i++) { const h = 16 + (i * 37 % 23); r(878 + i * 13.6, -56 - h, 12, h + 40, ["#c4714a", "#e8dfd0", "#0093B5", "#d8322b", "#f2c65a"][i % 5]); r(881 + i * 13.6, -50 - h, 4, 5, "#1b1e23"); }
    c.save(); c.translate(948, -190); c.scale(.2, .2); c.rotate(-.12); this.avion(c); c.restore(); c.restore();
    c.save(); c.translate(1025, -98); c.rotate(-.03); c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; for (const [t, y, tam, k] of [["BARRIO", -30, 38, "#fff"], ["ANTIOQUIA", 14, 48, "#ffe14d"]]) { c.font = `900 ${tam}px Lexend, sans-serif`; c.strokeStyle = NEGRO; c.lineWidth = 12; c.strokeText(t, 0, y, 270); c.fillStyle = k; c.fillText(t, 0, y, 270); } c.restore();
    // 5. Billares
    pared(1194, 250, 236, "#3c7fc0"); balcon(1212, -132, 212, "#fff"); letrero("Billares", 1214, -122, 208, 32, NEGRO, "#ffe14d", 24); r(1222, -84, 192, 84, HUECO); r(1240, -34, 154, 12, "#1f7a4d", 3); r(1236, -24, 162, 8, "#7d5229", 3); for (const x of [1252, 1374]) r(x, -17, 9, 17, "#7d5229"); for (const [x, k] of [[1280, "#d8322b"], [1296, "#ffe14d"], [1340, "#fff"]]) B.circulo(c, x, -37, 4, k); B.linea(c, [[1317, -84], [1317, -68]], "#1b1e23", 2.5); B.curva(c, "M1296 -58 L1306 -70 H1328 L1338 -58 Z", "#9CC634"); tanque(1230, -236); antena(1410, -236);
    // 6. La malla del aeropuerto: por aquí se ve la pista
    r(1454, -22, 602, 22, "#b9b3a8"); c.strokeStyle = "rgba(230,236,238,.55)"; c.lineWidth = 1.6; c.beginPath(); for (let x = 1454; x < 2056; x += 20) { c.moveTo(x, -22); c.lineTo(Math.min(2056, x + 128), -150); c.moveTo(x, -150); c.lineTo(Math.min(2056, x + 128), -22); } c.stroke();
    for (let x = 1456; x <= 2056; x += 100) { r(x - 3, -168, 6, 168, "#8f9aa1"); B.linea(c, [[x, -166], [x - 14, -182]], "#8f9aa1", 4); } r(1454, -152, 602, 4, "#8f9aa1"); for (const q of [0, 7]) B.linea(c, [[1454, -170 - q], [2056, -170 - q]], "#6b757b", 1.6);
    letrero("Aeropuerto", 1668, -128, 172, 38, "#17603c", "#fff", 24);
    // 7. Casa rosada
    pared(2064, 242, 326, "#e88fa0"); balcon(2082, -226, 204, "#fff"); balcon(2082, -120, 204, "#fff"); puerta(2206, "#7a2430"); ventana(2090, -96, 92, 56); ropa(2090, -326, 170);
    // 8. La esquina de la salsa
    pared(2314, 272, 250, "#d8472f"); ventana(2336, -230); ventana(2516, -230); letrero("La Esquina Salsera", 2330, -176, 240, 36, NEGRO, "#ffe14d", 24); r(2470, -112, 90, 112, HUECO); r(2476, -106, 78, 40, "#7a2430"); r(2332, -116, 126, 96, "#ffcf5a", 6);
    // Mural: una trompeta y unos timbales, con las notas volando.
    B.linea(c, [[2350, -80], [2414, -80]], "#a8681a", 7); B.curva(c, "M2410 -86 Q2430 -88 2444 -102 V-58 Q2430 -72 2410 -74 Z", "#a8681a"); c.strokeStyle = "#a8681a"; c.lineWidth = 5; c.beginPath(); c.roundRect(2368, -80, 32, 20, 8); c.stroke(); for (const x of [2376, 2385, 2394]) r(x, -92, 4, 12, "#a8681a"); for (const x of [2352, 2392]) { r(x, -50, 34, 24, "#24479a", 3); r(x - 2, -53, 38, 5, "#fff", 2); } for (const [x, y] of [[2346, -100], [2430, -36]]) { B.circulo(c, x, y, 4.5, NEGRO); r(x + 2.5, y - 16, 2.5, 16, NEGRO); }
    tanque(2520, -250);
    // 9. Heladería
    pared(2594, 252, 222, "#6fc3cf"); ventana(2614, -204, 60, 48); ventana(2762, -204, 60, 48); letrero("Heladería", 2612, -144, 214, 34, "#ff5c8a", "#fff", 25); toldo(2612, 214, -108, "#ff5c8a"); r(2622, -80, 194, 80, HUECO); r(2622, -42, 130, 42, "#fff", 4); for (let i = 0; i < 5; i++) B.circulo(c, 2638 + i * 24, -46, 9, ["#ff9fbd", "#fff3c4", "#8a5a32", "#a8dd9a", "#ffcf5a"][i]); B.curva(c, "M2716 -222 L2734 -258 H2698 Z", "#d99a4a"); B.circulo(c, 2707, -264, 13, "#ff9fbd"); B.circulo(c, 2725, -264, 13, "#fff3c4"); B.circulo(c, 2716, -280, 13, "#8a5a32"); antena(2820, -222);
    // 10. Casa crema
    pared(2854, 190, 226, "#efe0c2"); balcon(2870, -124, 158, "#17603c"); puerta(2880, "#1f7a4d"); ventana(2956, -98, 68, 56); arbol(3062, 24);
  },
  // Avión de hélices, sin marca. Centro en (0,0), mirando a la derecha; mide unos 760 de largo.
  avion(c, giro = 0) {
    const f = (t, k) => { c.fillStyle = k; c.fill(new Path2D(t)); };
    f("M-300 -10 L-392 -150 H-332 L-236 -34 Z", "#0093B5"); f("M-392 -150 H-332 L-318 -132 H-404 Z", "#e6e9ea");
    f("M-392 -6 Q-280 -56 -160 -58 H250 Q352 -52 378 6 Q352 44 250 48 H-140 Q-290 40 -392 -6 Z", "#f7f8f8"); f("M-376 0 Q-290 40 -140 48 H250 Q340 45 372 14 Q300 30 200 28 H-120 Q-260 24 -376 0 Z", "#c9d0d3"); f("M-300 6 H330 L366 14 H-270 Z", "#9CC634");
    f("M296 -44 Q338 -38 356 -14 L306 -14 Z", "#2f3e45"); c.fillStyle = "#2f3e45"; for (let x = -210; x < 260; x += 40) { c.beginPath(); c.roundRect(x, -32, 18, 22, 7); c.fill(); }
    f("M-60 -58 H110 L60 -84 H-40 Z", "#b7c0c4"); f("M-30 -82 Q30 -112 130 -100 Q168 -92 168 -76 Q130 -56 10 -60 Z", "#e6e9ea"); f("M-20 -70 Q60 -54 160 -72 Q130 -56 10 -60 Z", "#aab4b8");
    c.fillStyle = "rgba(40,48,54,.32)"; c.beginPath(); c.ellipse(178, -78, 9, 80, 0, 0, 7); c.fill(); c.fillStyle = "#3a434a"; const h = 74 * Math.cos(giro); c.fillRect(174, -78 - Math.abs(h), 8, 2 * Math.abs(h)); f("M166 -90 Q194 -86 196 -78 Q194 -70 166 -66 Z", "#0093B5");
    c.fillStyle = "#3a434a"; for (const [x, y] of [[288, 46], [10, 46]]) { c.fillRect(x - 3, y, 7, 26); c.beginPath(); c.arc(x, y + 32, 15, 0, 7); c.fill(); }
  },

  // Mismos datos que Escenario.fondo.
  fondo(E, c, x, e, piso, tiempo, altura, camara, sim) {
    const { ancho, alto, u } = E, corrido = x * e, B = Barrio, v = pantalla === "mapas" ? null : this.v, base = piso - 58 * u, baja = p => (camara - altura(x + p / e)) * e, lejos = camara * e * .15;
    const cielo = c.createLinearGradient(0, 0, 0, alto * .6); for (const [p, k] of [[0, "#3aa6cf"], [.6, "#a5dbe6"], [1, "#fdebc8"]]) cielo.addColorStop(p, k); c.fillStyle = cielo; c.fillRect(0, 0, ancho, alto);
    E.nubes(c, corrido * .02 + tiempo * 4 * u);
    const monte = (k, y, q, ondas) => { c.fillStyle = k; c.beginPath(); c.moveTo(0, alto); for (let p = 0; p <= ancho + 10; p += 10) { const w = (p + corrido * q) / u; c.lineTo(p, y * u + ondas.reduce((s, [a, l, f]) => s + a * Math.sin(w / l + f), 0) * u); } c.lineTo(ancho + 10, alto); c.fill(); };
    monte("#8dbcb4", 350, .03, [[46, 230, 0], [22, 88, 1]]); monte("#63a184", 420, .06, [[34, 190, 2], [16, 67, 0]]);
    E.repetir(c, E.casas[0], corrido * .1, 640 * u + lejos); const bruma = c.createLinearGradient(0, 130 * u, 0, 330 * u); bruma.addColorStop(0, "rgba(196,226,230,0)"); bruma.addColorStop(1, "rgba(196,226,230,.45)"); c.fillStyle = bruma; c.fillRect(0, 130 * u, ancho, 520 * u + lejos); // Las lomas llenas de casas, a lo lejos y con bruma.
    // Un avión chiquito que va llegando, muy arriba.
    const f = (tiempo / 24) % 1.6; if (f < 1) { c.save(); c.translate(ancho * (1.1 - 1.2 * f), (190 + 170 * f) * u); c.scale(-.2 * u, .2 * u); c.rotate(.12); this.avion(c, tiempo * 40); c.restore(); }
    this.aeropuerto(E, c, corrido * .35, base + lejos, tiempo);
    const tira = this.tira(E), vuelta = this.ANCHO * u; for (let p = -(((corrido % vuelta) + vuelta) % vuelta); p < ancho; p += vuelta) E.tiendasEnLoma(c, tira, this.CORTES, p, base + 1, baja);
    // Calle
    const calle = []; for (let p = 0; p < ancho + 12; p += 12) calle.push([p, baja(p)]);
    const franja = (k, desde, hasta) => { c.fillStyle = k; c.beginPath(); for (const [p, y] of calle) c.lineTo(p, desde + y); if (hasta === alto) { c.lineTo(ancho + 12, alto); c.lineTo(0, alto); } else for (let i = calle.length - 1; i >= 0; i--) c.lineTo(calle[i][0], hasta + calle[i][1]); c.fill(); };
    franja("#c9c3b7", base, base + 27 * u); franja("#8f897e", base + 22 * u, base + 28 * u); franja("#454a4f", base + 26 * u, piso + 72 * u); franja("#c9c3b7", piso + 72 * u, piso + 98 * u); franja("#8f897e", piso + 96 * u, piso + 104 * u); franja("#5b6166", piso + 103 * u, alto);
    c.fillStyle = "#f2c230"; const paso = 145 * u; for (let p = -(((corrido % paso) + paso) % paso); p < ancho; p += paso) { const s = p + 76 * u, a = piso + 22 * u + baja(p), b = piso + 22 * u + baja(s); c.beginPath(); c.moveTo(p, a); c.lineTo(s, b); c.lineTo(s, b + 8 * u); c.lineTo(p, a + 8 * u); c.fill(); }
    for (let p = -(((corrido % vuelta) + vuelta) % vuelta); p < ancho; p += vuelta) this.gente(E, c, p, base, baja, tiempo);

    const donde = m => (m - x) * e, suelo = m => piso + (camara - sim.altura(m)) * e;
    for (const r of sim.reductores(x - 3, x + ancho / e + AVISO + 1)) {
      E.senal(c, donde(r - AVISO), base + 14 * u + baja(donde(r - AVISO))); const medio = sim.a.reductorLargo / 2;
      for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? "#23272c" : "#f5b91f"; c.beginPath(); for (let i = 0; i <= 12; i++) { const m = r - medio + i * medio / 6; c.lineTo(donde(m), suelo(m) + (-30 + k * 17) * u); } for (let i = 12; i >= 0; i--) { const m = r - medio + i * medio / 6; c.lineTo(donde(m), suelo(m) + (-30 + k * 17 + 17.5) * u); } c.fill(); }
    }
    if (!v) return;
    // La salida, los letreros de metros y la raya del récord.
    const ver = m => m > x - 3 && m < x + ancho / e + 3, raya = (m, colores, w = .3) => { for (let k = 0; k < 6; k++) for (let i = 0; i < colores.length; i++) { c.fillStyle = colores[(i + k) % colores.length]; const a = donde(m + i * w), y = piso + baja(a) + (-31 + k * 17) * u; c.fillRect(a, y, w * e + .5, 17.5 * u); } };
    const poste = (m, t, k, letra, w = 150) => { const p = donde(m), y = base + 18 * u + baja(p); c.save(); c.translate(p, y); c.scale(u, u); B.caja(c, -4, -176, 8, 176, "#6b757b"); B.caja(c, -w / 2, -226, w, 58, "#fff", 9); B.caja(c, -w / 2 + 4, -222, w - 8, 50, k, 6); B.texto(c, t, 0, -196, 30, letra, w - 18); c.restore(); };
    const s = v.inicio ?? AJUSTES.sinSalida; if (ver(AJUSTES.sinSalida)) { raya(AJUSTES.sinSalida, ["#fff", "#1b1e23"]); poste(AJUSTES.sinSalida, "SALIDA", "#1b1e23", "#fff", 170); }
    if (v.inicio !== null) for (let n = Math.max(1, Math.ceil((x - 3 - s) / 100)); s + n * 100 < x + ancho / e + 3; n++) if (!v.record || Math.abs(n * 100 - v.record) > 4) poste(s + n * 100, n * 100 + " m", "#17603c", "#fff");
    for (let n = Math.max(0, Math.floor((x - AJUSTES.sinPlano) / 180) - 1), q; (q = AJUSTES.sinPlano + n * 180 + 6) < x + ancho / e + 3; n++) { const cual = this.especial(n, AJUSTES); if (cual && ver(q)) poste(q, cual === "brava" ? "LA BRAVA" : "LA IMPOSIBLE", cual === "brava" ? "#d8322b" : "#1b1e23", cual === "brava" ? "#fff" : "#ffe14d", cual === "brava" ? 200 : 260); }
    if (v.record && ver(s + v.record)) { raya(s + v.record, ["#9CC634", "#d7f08a"], .22); poste(s + v.record, "TU RÉCORD", "#9CC634", "#1b1e23", 200); }
    if (v.avion?.t > 0) this.pasaAvion(E, c, v.avion.t, piso, baja, tiempo);
  },
  pasaAvion(E, c, t, piso, baja, tiempo) {
    const { ancho, u } = E, p = ancho * (.3 + (t - this.SOPLA - .2) * .62); // Va por encima de la moto cuando pega el viento.
    c.fillStyle = "rgba(15,20,25,.3)"; c.beginPath(); c.ellipse(p, piso + 24 * u + baja(p), 380 * u, 26 * u, 0, 0, 7); c.fill();
    c.save(); c.translate(p, 330 * u + Math.sin(t * 5) * 5 * u); c.scale(1.05 * u, 1.05 * u); c.rotate(-.05); this.avion(c, tiempo * 40); c.restore();
    const f = (t - this.SOPLA + .15) / (this.DURA + .5); if (f < 0 || f > 1) return; // El viento: rayas y hojas que bajan.
    c.lineCap = "round"; c.strokeStyle = `rgba(255,255,255,${.75 * Math.sin(Math.PI * f)})`; c.lineWidth = 5 * u; for (let i = 0; i < 9; i++) { const a = ancho * (.16 + i * .045) + f * 120 * u, y = (430 + (i * 97 % 190) + f * 90) * u; c.beginPath(); c.moveTo(a, y); c.quadraticCurveTo(a + 40 * u, y + 50 * u, a + 26 * u, y + 105 * u); c.stroke(); }
    for (let i = 0; i < 10; i++) { c.fillStyle = i % 2 ? "#55994a" : "#d9a12f"; c.beginPath(); c.ellipse(ancho * (.1 + i * .06) + f * (200 + i * 30) * u, (520 + (i * 71 % 200) + Math.sin(f * 9 + i) * 30) * u, 9 * u, 4.5 * u, f * 9 + i, 0, 7); c.fill(); }
  },
  // La pista, el hangar, la torre de control y la manga del viento.
  aeropuerto(E, c, x, base, tiempo) {
    const { ancho, u } = E, B = Barrio, vuelta = 2300 * u; c.fillStyle = "#8cbb5a"; c.fillRect(0, base - 118 * u, ancho, 140 * u); c.fillStyle = "#6d757b"; c.fillRect(0, base - 84 * u, ancho, 34 * u);
    c.fillStyle = "#fff"; const paso = 120 * u; for (let p = -(x % paso); p < ancho; p += paso) c.fillRect(p, base - 69 * u, 62 * u, 5 * u);
    for (let p = -(((x % vuelta) + vuelta) % vuelta); p < ancho; p += vuelta) {
      c.save(); c.translate(p, base - 112 * u); c.scale(u, u);
      const T = 520; B.curva(c, `M${T - 24} 0 L${T - 17} -250 H${T + 17} L${T + 24} 0 Z`, "#efe9dd"); B.caja(c, T + 6, -250, 11, 250, "#d3cbbb"); B.caja(c, T - 40, -262, 80, 14, "#d8472f", 3); B.curva(c, `M${T - 36} -262 L${T - 48} -310 H${T + 48} L${T + 36} -262 Z`, "#2f5a6b"); for (const q of [-22, 0, 22]) B.linea(c, [[T + q * .8, -262], [T + q * 1.2, -310]], "#efe9dd", 3); B.caja(c, T - 54, -322, 108, 13, "#efe9dd", 4); B.linea(c, [[T, -322], [T, -362]], "#6b757b", 3.5); if (Math.sin(tiempo * 4) > 0) B.circulo(c, T, -364, 5, "#ff3b30");
      B.curva(c, "M900 0 V-86 Q1050 -156 1200 -86 V0 Z", "#c3ccd0"); B.curva(c, "M900 -86 Q1050 -156 1200 -86 L1200 -76 Q1050 -146 900 -76 Z", "#0093B5"); B.caja(c, 936, -78, 228, 78, "#5d686f"); for (let i = 1; i < 4; i++) B.caja(c, 936 + i * 57, -78, 3, 78, "#4a545a");
      c.save(); c.translate(1520, -6); c.scale(.42, .42); this.avion(c); c.restore();
      const o = Math.sin(tiempo * 3) * 5; B.linea(c, [[1900, 0], [1900, -92]], "#8f9aa1", 5); [["#ff7a1a", 0, 13], ["#fff", 20, 11], ["#ff7a1a", 40, 9]].forEach(([k, q, h]) => B.curva(c, `M${1902 + q} ${-90 + o * q / 60} l20 2 v${h * 1.4} l-20 ${h * .3} Z`, k));
      c.restore();
    }
  },
  gente(E, c, p, base, baja, t) {
    const u = E.u, poner = (x, y, z, w, quien, que) => { const q = p + x * u; if (q < -w * u || q > E.ancho + w * u) return; c.save(); c.translate(q, base + y * u + baja(q)); c.scale(u * z, u * z); quien[que](c, t, k => k); c.restore(); };
    poner(716, 14, 1.1, 150, Barrio, "empanadas"); poner(1556, 14, 1.12, 160, Barrio, "domino"); poner(1960, 15, 1.1, 100, Barrio, "perro"); poner(2558, 14, .92, 150, Sancocho, "parlante");
  }
};
