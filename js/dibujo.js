/* DIBUJO: la moto y el piloto, por piezas, calcados de las imágenes de referencia.
   Las piezas de la moto usan las medidas de juego-5-motos.png: eje trasero en (300,664),
   eje delantero en (1204,664). La física no se toca desde aquí. */

const COLOR = { azul: "#0093B5", verde: "#9CC634", verdeOscuro: "#789a28", cafe: "#635346", negro: "#1b1e23", brillo: "#3a434b",
  metal: "#d2d9dc", metalSombra: "#a3abaf", gris: "#8f9aa1", motor: "#5c666c", oscuro: "#4a5259", blanco: "#fff", sombraBlanco: "#d8dadb" };
const EJE = [300, 664], PX = 904 / 1.475; // Puntos del dibujo por metro.
const CABEZA_PX = 429;                    // Lo mismo, para la cabeza de Mateo.

class Dibujo {
  constructor(lienzo) {
    this.lienzo = lienzo; this.c = lienzo.getContext("2d");
    this.escenario = new Escenario();
    this.inclinacion = 0;       // Cuánto se echa atrás el piloto: 0 = adelante, 1 = atrás.
    this.ancla = this.meta = .3; // Dónde va la moto a lo ancho: 0 = izquierda, 1 = derecha.
    this.tiempo = 0; this.humo = [];
    this.medir(); addEventListener("resize", () => this.medir());
  }

  medir() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    this.ancho = this.lienzo.clientWidth; this.alto = this.lienzo.clientHeight;
    this.lienzo.width = this.ancho * dpr; this.lienzo.height = this.alto * dpr;
    this.dpr = dpr;
    this.escala = Math.min(this.alto / 6.2, this.ancho / 9); // Pixeles por metro.
    this.escenario.medir(this.ancho, this.alto, dpr);
    this.ruedas = {};
  }

  /* ---------- Ayudas para dibujar ---------- */
  linea(puntos, color, grosor) {
    const c = this.c; c.strokeStyle = color; c.lineWidth = grosor; c.lineCap = c.lineJoin = "round";
    c.beginPath(); puntos.forEach(p => c.lineTo(p[0], p[1])); c.stroke();
  }
  figura(puntos, color) { const c = this.c; c.fillStyle = color; c.beginPath(); puntos.forEach(p => c.lineTo(p[0], p[1])); c.closePath(); c.fill(); }
  curva(trazo, color) { this.c.fillStyle = color; this.c.fill(this.trazo(trazo)); }
  trazoLinea(trazo, color, grosor) { const c = this.c; c.strokeStyle = color; c.lineWidth = grosor; c.lineCap = c.lineJoin = "round"; c.stroke(this.trazo(trazo)); }
  trazo(t) { const g = Dibujo.trazos; return g[t] ??= new Path2D(t); }
  circulo(x, y, r, color) { const c = this.c; c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  numero(x, y, tam) { const c = this.c; c.fillStyle = COLOR.negro; c.font = `800 ${tam}px Lexend, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("27", x, y); }

  /* ---------- Un cuadro completo ----------
     sim: la simulación. t: qué tan cerca está del siguiente paso (0 a 1). dt: segundos desde el cuadro anterior. */
  cuadro(sim, t, dt) {
    const c = this.c, e = this.escala;
    const [ch, tr, de] = [sim.chasis, sim.trasera, sim.delantera].map((b, i) => {
      const a = sim.anterior[i], p = b.getPosition(), mix = (u, v) => u + (v - u) * t;
      return { x: mix(a.x, p.x), y: mix(a.y, p.y), a: mix(a.a, b.getAngle()) };
    });
    this.tiempo += dt;
    this.ancla += (this.meta - this.ancla) * Math.min(1, dt * 7);
    const piso = this.alto * .735, izquierda = ch.x - this.ancho * this.ancla / e;

    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.escenario.fondo(c, izquierda, e, piso, this.tiempo);

    // Desde aquí: metros, con la "y" hacia arriba.
    c.setTransform(this.dpr * e, 0, 0, -this.dpr * e, -izquierda * e * this.dpr, piso * this.dpr);
    const desde = Math.min(tr.x, de.x), hasta = Math.max(tr.x, de.x);
    c.fillStyle = "rgba(20,23,26,.5)"; c.beginPath(); c.ellipse((desde + hasta) / 2, -.03, (hasta - desde) / 2 + .32, .075, 0, 0, 7); c.fill();
    this.polvo(sim, tr, dt);
    this.moto(ch, tr, de, sim.m.radioLlanta);
    if (sim.caido) this.pilotoCaido(ch, sim); else this.piloto(ch, sim, dt);
  }

  // Bolitas de polvo detrás de la llanta cuando sale con toda la fuerza.
  polvo(sim, tr, dt) {
    if (sim.levantando && sim.gas > .5 && sim.traseraEnPiso && !sim.caido && this.tiempo - (this.ultimoHumo || 0) > .07) {
      this.ultimoHumo = this.tiempo; this.humo.push({ x: tr.x - .3, y: .05, r: .05 + Math.random() * .07, vida: 0, v: sim.velocidad * .55 });
    }
    this.humo = this.humo.filter(h => (h.vida += dt) < .55 && h.x < tr.x + 1);
    for (const h of this.humo) { h.x += h.v * dt; h.y += .5 * dt; this.circulo(h.x, h.y, h.r * (1 + h.vida * 2), `rgba(230,222,212,${.75 * (1 - h.vida / .55)})`); }
  }

  // Dibujo quieto de la moto en un ángulo, para "Cómo se juega".
  miniatura(lienzo, grados, moto) {
    const guardado = [this.c, this.inclinacion], dpr = Math.min(devicePixelRatio || 1, 2);
    const ancho = lienzo.clientWidth, alto = lienzo.clientHeight, e = Math.min(ancho / 2.9, alto / 3.3), c = lienzo.getContext("2d");
    lienzo.width = ancho * dpr; lienzo.height = alto * dpr; this.c = c;
    c.fillStyle = "#bfe6ee"; c.fillRect(0, 0, lienzo.width, lienzo.height);
    c.setTransform(dpr * e, 0, 0, -dpr * e, 0, (alto - 8) * dpr);
    c.fillStyle = "#3d4246"; c.fillRect(0, -1, ancho / e, 1);
    const a = grados * Math.PI / 180, r = moto.radioLlanta, L = moto.entreEjes, dx = L * Math.cos(a), dy = L * Math.sin(a);
    const x = ancho / e / 2 - (a > .1 ? .35 : dx / 2), tr = { x, y: r + Math.max(0, -dy), a: .3 }, de = { x: x + dx, y: tr.y + dy, a: .9 }, ch = { x, y: tr.y, a };
    this.moto(ch, tr, de, r); this.piloto(ch, { m: moto }, 1);
    [this.c, this.inclinacion] = guardado;
  }

  /* ---------- Llantas: se dibujan una vez y después solo giran ---------- */
  rueda(tipo) {
    if (this.ruedas[tipo]) return this.ruedas[tipo];
    const lado = Math.ceil(.72 * Math.max(this.escala, 60) * this.dpr * 1.5), l = document.createElement("canvas"); l.width = l.height = lado;
    const antes = this.c, c = this.c = l.getContext("2d"); c.translate(lado / 2, lado / 2); c.scale(lado / 440, lado / 440);
    c.fillStyle = "#14171a";
    for (let i = 0; i < 34; i++) { c.save(); c.rotate(i * Math.PI / 17); c.fillRect(-12, -214, 24, 22); c.restore(); }
    const aro = (r, color, g) => { c.strokeStyle = color; c.lineWidth = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); };
    aro(176, "#14171a", 50); aro(183, "#2b3036", 5); aro(148, COLOR.metal, 17);
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, b = a + (i % 2 ? .5 : -.5); this.linea([[Math.cos(b) * 34, Math.sin(b) * 34], [Math.cos(a) * 143, Math.sin(a) * 143]], COLOR.gris, 4.5); }
    aro(60, COLOR.gris, 26);
    for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; c.fillStyle = COLOR.oscuro; c.fillRect(Math.cos(a) * 66 - 4, Math.sin(a) * 66 - 4, 8, 8); }
    this.circulo(0, 0, 33, COLOR.oscuro);
    if (tipo === "trasera") aro(77, COLOR.oscuro, 10);
    this.c = antes;
    return this.ruedas[tipo] = l;
  }
  llanta(p, r, tipo) {
    const c = this.c, R = r * 220 / 209; // Los tacos se hunden un poquito en la calle.
    c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.drawImage(this.rueda(tipo), -R, -R, R * 2, R * 2); c.restore();
  }

  // Pasa un punto del mundo a las medidas del dibujo de la moto.
  local(ch, p) { const x = p.x - ch.x, y = p.y - ch.y, s = Math.sin(ch.a), k = Math.cos(ch.a); return [EJE[0] + (x * k + y * s) * PX, EJE[1] - (-x * s + y * k) * PX]; }

  /* ---------- La 450 ---------- */
  moto(ch, tr, de, r) {
    const c = this.c, V = COLOR.verde, VO = COLOR.verdeOscuro, N = COLOR.negro, M = COLOR.metal, G = COLOR.gris;
    const [tx, ty] = this.local(ch, tr), [dx, dy] = this.local(ch, de);
    this.llanta(tr, r, "trasera"); this.llanta(de, r, "delantera");
    c.save(); c.translate(ch.x, ch.y); c.rotate(ch.a); c.scale(1 / PX, -1 / PX); c.translate(-EJE[0], -EJE[1]);

    // Exhosto, tubo del chasis y motor
    this.figura([[330, 318], [400, 330], [440, 405], [335, 369]], M); this.figura([[333, 352], [425, 380], [440, 405], [335, 369]], COLOR.metalSombra);
    this.figura([[277, 305], [325, 318], [336, 370], [288, 362]], N);
    this.trazoLinea("M745 290 Q690 330 665 375", G, 34);
    this.figura([[905, 415], [946, 440], [896, 628], [868, 640], [880, 540]], COLOR.oscuro);
    this.figura([[745, 315], [862, 370], [842, 472], [727, 472]], COLOR.oscuro);
    for (let i = 0; i < 6; i++) this.linea([[731 + i * 4, 358 + i * 22], [846 + i * 3, 338 + i * 22]], G, 12);
    this.curva("M622 640 Q616 560 640 520 Q665 480 730 478 Q790 462 840 478 Q884 495 887 545 L885 632 Q800 666 690 655 Z", COLOR.motor);
    this.curva("M622 640 L622 626 Q760 652 885 612 L885 632 Q800 666 690 655 Z", COLOR.oscuro);
    this.circulo(717, 567, 58, G); this.circulo(717, 567, 43, M); this.circulo(717, 567, 12, COLOR.oscuro);
    this.circulo(821, 566, 40, G); this.circulo(821, 566, 24, "#757f85");

    // Amortiguador, brazo trasero y cadena: siguen a la llanta
    this.linea([[598, 440], [598, 512]], G, 28);
    this.linea([[604, 436], [652, 456], [596, 484], [652, 502], [596, 512]], V, 11);
    c.lineCap = "round";
    this.figura([[tx - 8, ty - 34], [tx + 170, ty - 104], [590, 520], [626, 520], [626, 606], [tx + 6, ty + 30]], M);
    this.figura([[tx, ty + 8], [626, 586], [626, 606], [tx, ty + 32]], COLOR.metalSombra);
    this.circulo(tx - 20, ty, 31, M);
    c.setLineDash([12, 14]); this.linea([[tx, ty - 76], [626, 546]], "#757f85", 9); this.linea([[tx, ty + 78], [626, 616]], "#757f85", 9); c.setLineDash([]);
    this.circulo(tx, ty, 21, COLOR.oscuro); this.circulo(tx, ty, 12, M);
    this.linea([[619, 658], [687, 658]], M, 21);
    this.trazoLinea("M622 432 L815 515 Q870 540 905 520 Q946 490 934 415", "#a67849", 27); this.trazoLinea("M926 482 Q934 460 931 436", "#d9a56f", 8);

    // Horquilla: la parte de abajo sigue a la llanta
    this.linea([[942, 105], [1078, 393]], N, 44); this.linea([[934, 126], [1062, 388]], COLOR.brillo, 8);
    this.linea([[1072, 390], [dx - 92, dy - 175]], M, 28);
    this.circulo(dx, dy, 33, COLOR.oscuro);
    this.figura([[dx - 124, dy - 256], [dx - 72, dy - 268], [dx + 33, dy - 24], [dx + 18, dy + 12], [dx - 30, dy + 8]], V);
    this.figura([[dx - 88, dy - 264], [dx - 72, dy - 268], [dx + 33, dy - 24], [dx + 20, dy + 4], [dx + 16, dy - 20]], VO);
    this.circulo(dx, dy, 18, COLOR.oscuro);

    // Cola, tanque y placas
    this.curva("M32 193 Q160 235 250 240 L650 280 L645 306 L420 312 L392 333 Q180 295 32 193 Z", V);
    this.curva("M32 193 Q130 248 262 282 L408 314 L392 333 Q180 295 32 193 Z", VO);
    this.figura([[788, 188], [803, 162], [950, 185], [978, 235], [942, 255], [988, 325], [925, 432], [850, 378], [752, 350], [737, 275]], V);
    this.figura([[752, 350], [825, 363], [930, 412], [980, 322], [988, 328], [923, 437], [845, 388]], VO);
    this.figura([[792, 303], [938, 266], [985, 320], [932, 413], [850, 362]], COLOR.blanco); this.figura([[840, 322], [960, 292], [977, 314], [883, 357]], N);
    this.figura([[393, 330], [410, 313], [652, 303], [680, 411], [557, 461], [440, 405]], COLOR.sombraBlanco);
    this.figura([[393, 330], [410, 313], [638, 303], [664, 398], [540, 446], [440, 403]], COLOR.blanco); this.numero(550, 368, 88);

    // Asiento
    this.curva("M233 235 Q450 272 655 235 L883 150 L900 185 L772 272 L485 302 L257 278 Z", N); this.trazoLinea("M258 248 Q450 274 662 244", COLOR.brillo, 8);

    // Guardabarro, placa y manubrio
    this.curva("M985 318 L940 250 L1000 226 Q1240 175 1396 363 Q1250 315 1105 332 L988 332 Z", V);
    this.curva("M928 255 L941 248 L990 312 L1110 312 Q1260 295 1362 330 L1396 363 Q1250 315 1105 332 L986 332 Z", VO);
    this.figura([[963, 95], [1050, 132], [1066, 265], [1005, 284]], COLOR.sombraBlanco); this.figura([[963, 95], [1038, 127], [1053, 264], [1004, 282]], COLOR.blanco); this.numero(1016, 190, 50);
    this.linea([[945, 112], [920, 62], [893, 60]], G, 18); this.linea([[828, 106], [903, 83]], M, 9); this.linea([[815, 70], [883, 58]], N, 30);
    c.restore();
  }

  /* ---------- Mateo ---------- */
  // Codo o rodilla: une dos puntos con dos huesos. lado decide hacia dónde dobla.
  doblez(a, b, h1, h2, lado) {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, d = Math.min(l, h1 + h2 - .001);
    const k = (h1 * h1 - h2 * h2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, h1 * h1 - k * k)) * lado;
    return [a[0] + dx / l * k - dy / l * h, a[1] + dy / l * k + dx / l * h];
  }

  piloto(ch, sim, dt) {
    // Se echa atrás al subir la moto y se agacha adelante cuando ya está por voltearse.
    const g = ch.a * 180 / Math.PI, eq = sim.m.equilibrio;
    // En el stoppie también se echa atrás, para hacer contrapeso.
    const meta = g < -3 ? Math.min(1, -g / 25) : g < eq ? Math.max(0, g / eq) : Math.max(0, 1 - (g - eq) / 30);
    this.inclinacion += (meta - this.inclinacion) * Math.min(1, dt * 9);
    const i = this.inclinacion, c = this.c;
    c.save(); c.translate(ch.x, ch.y); c.rotate(ch.a);
    // La cabeza mira al frente: gira menos que la moto.
    this.cuerpo([.3 - .14 * i, .87 + .05 * i], [.6 - .15 * i, 1.38 + .05 * i], [.6, .13], [.88, 1], -ch.a + Math.max(-.5, Math.min(.35, (ch.a - .82) * .4)), 0);
    c.restore();
  }

  // giroCabeza y giroPie: respecto a donde está parado el cuerpo.
  cuerpo(cadera, hombro, pie, mano, giroCabeza, giroPie) {
    const c = this.c, rodilla = this.doblez(cadera, [pie[0], pie[1] + .08], .52, .5, 1), codo = this.doblez(hombro, mano, .38, .3, -1);
    // Pierna y tenis
    this.linea([cadera, rodilla, [pie[0], pie[1] + .08]], "#8a9197", .19);
    c.save(); c.translate(pie[0], pie[1]); c.rotate(giroPie);
    this.curva("M-.12 .16 L.09 .17 Q.17 .1 .26 .07 Q.3 .03 .28 -.03 L-.12 -.03 Z", COLOR.blanco); this.curva("M-.12 -.01 L.29 -.01 L.28 -.045 L-.12 -.045 Z", "#cfd3d6");
    this.linea([[.05, .1], [.1, .075]], COLOR.azul, .018); this.linea([[.1, .125], [.15, .095]], COLOR.azul, .018);
    c.restore();
    // Hoodie
    this.linea([cadera, hombro], "#2a2f36", .33);
    const tx = cadera[0] - hombro[0], ty = cadera[1] - hombro[1], l = Math.hypot(tx, ty), k = (f, lado) => [hombro[0] + tx * f - ty / l * lado, hombro[1] + ty * f + tx / l * lado];
    this.linea([k(.2, -.075), k(.78, -.075)], COLOR.brillo, .045);
    // Capota
    c.save(); c.translate(hombro[0], hombro[1]); c.rotate(Math.atan2(ty, tx) + Math.PI / 2 - .26);
    this.curva("M-.13 .15 Q-.24 .06 -.23 -.17 Q-.1 -.13 .09 .02 L-.01 .08 Z", COLOR.brillo); c.restore();
    this.cabeza(hombro, giroCabeza);
    // Brazo y guante
    this.linea([hombro, codo, mano], COLOR.negro, .14);
    this.circulo(mano[0], mano[1], .085, COLOR.azul);
  }

  // Calcada de juego-3-partida.png. El punto (275,378) es la base del cuello.
  cabeza([x, y], giro) {
    const c = this.c; c.save(); c.translate(x, y); c.rotate(giro); c.scale(1 / CABEZA_PX, -1 / CABEZA_PX); c.translate(-275, -378);
    this.curva("M190 296 L336 296 L346 336 L275 392 L222 332 Z", "#b87f54");                                              // Cuello
    this.curva("M118 238 L180 311 L200 292 L236 236 L196 166 Z", "#4a2c1c");                                              // Lado del pelo
    this.curva("M196 168 L236 130 L276 120 L300 148 L344 165 L333 192 L346 210 L357 240 Q360 285 300 306 Q240 312 192 298 L206 262 L236 236 Z", "#d39a70"); // Cara
    this.curva("M226 276 Q290 262 326 222 L346 210 L357 240 Q360 285 300 306 Q240 312 192 298 Z", "#a87854");             // Barba corta
    this.curva("M118 240 Q70 200 84 150 Q110 62 212 57 Q286 62 277 120 Q225 124 196 168 Q160 214 118 240 Z", "#26150d");  // Pelo
    this.trazoLinea("M110 160 Q134 108 190 86", "#4a2c1c", 10);
    c.fillStyle = "#cf9366"; c.beginPath(); c.ellipse(216, 257, 20, 27, -.3, 0, 7); c.fill();                              // Oreja
    this.circulo(277, 177, 17, COLOR.blanco); this.circulo(283, 174, 10, "#2a1712"); this.circulo(286, 170, 3, COLOR.blanco);
    this.linea([[236, 170], [276, 141]], "#26150d", 11);                                                                   // Ceja
    this.linea([[317, 239], [342, 214]], "#7c3c2c", 9);                                                                    // Boca
    c.restore();
  }

  // Queda sentado en el piso y sacude la cabeza, sin heridas.
  pilotoCaido(ch, sim) {
    if (sim.sentadoX === undefined && sim.angulo < 0) sim.haciaAdelante = true;
    // Si salió por encima del manubrio, queda adelante de la moto.
    if (sim.haciaAdelante) sim.sentadoX = Math.max(sim.sentadoX ?? 0, ch.x + 1.3);
    // Resbala junto a la moto para que nunca se salga de la pantalla.
    sim.sentadoX = Math.max(sim.sentadoX ?? ch.x - .9, ch.x - 1.9);
    const c = this.c; c.save(); c.translate(sim.sentadoX, 0);
    this.cuerpo([0, .16], [-.06, .7], [.78, .06], [.28, .34], -.25 + .12 * Math.sin(this.tiempo * 14), .5);
    c.restore();
  }
}
Dibujo.trazos = {};
