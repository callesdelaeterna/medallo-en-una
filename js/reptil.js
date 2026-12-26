/* REPTIL: barbado y cejón. A los "premioPoder" segundos seguidos en una rueda (ajustes.js) se vuelve lagarto de verdad:
   cabeza, cresta, cola, garras y lengua. Se queda así hasta que se acabe la partida.
   Su ventaja: con las garras no patina en la aguapanela ("garras", que lee fisica.js).
   La cuenta la lleva enemigos.js: "nervio" va de 0 a 1 en los segundos de antes, y "cambio" son los segundos desde que cambió. */
const LAGARTO = "#9CC634", LAGARTO_OSCURO = "#7da428", LAGARTO_HONDO = "#5f8a22", CRESTA = "#f5a623", CRESTA_OSCURA = "#d9861a", GARRA = "#f5efd6";

const Reptil = {
  aviso: "¡Se despertó Reptil! 🦎", icono: "🦎", garras: true,
  suena(s) { s.soplo(.6, 1.1, 6500, 3800, 1.4); s.nota(.4, .8, 130, 52, "sawtooth", .05, 600); s.porrazo(.5); s.soplo(.45, .5, 5200, 7000, 1.6, .9); }, // Rugido y siseo

  escama(d, x, y, z, color) { d.curva(`M${x - 19 * z} ${y} Q${x - 19 * z} ${y + 24 * z} ${x} ${y + 30 * z} Q${x + 19 * z} ${y + 24 * z} ${x + 19 * z} ${y} Z`, color); },

  /* ---------- La cabeza, en las medidas de personajes.js ---------- */
  persona(d) {
    const c = d.c, n = d.nervio || 0, pelo = "#1c120e";
    caraBase(d, { piel: "#c98d63", sombra: "#a8714a", oreja: "#b87d55", iris: n > 0 ? "#f5c928" : "#2a1712", ceja: pelo, boca: "#8c4a3a" });
    if (n > 0) { // Ya casi: la pupila se le raya y le van saliendo escamas.
      c.save(); c.globalAlpha = n; for (const [x, y] of [[244, 190], [222, 170], [262, 216], [236, 220], [306, 204]]) this.escama(d, x, y, .62, LAGARTO); c.restore();
      d.circulo(286, 175, 11, "#f5c928"); d.linea([[287, 167], [286, 183]], "#1b1e23", 5);
    }
    d.curva("M180 222 L206 212 Q214 254 244 258 Q284 250 306 224 Q330 212 352 210 L362 246 Q372 300 344 332 Q318 356 286 350 Q222 340 190 304 Z", pelo); // Barba tupida
    d.curva("M306 239 Q330 241 348 227 Q344 250 324 252 Q311 250 306 239 Z", "#8c4a3a"); d.trazoLinea("M214 286 Q242 316 286 322 M250 284 Q284 302 322 290", "#3d2a20", 7);
    d.linea([[238, 162], [266, 143], [302, 149]], pelo, 21); // Cejón
    d.curva("M190 238 Q158 218 150 172 Q144 80 232 62 Q300 52 314 112 Q316 130 302 142 Q270 120 232 134 Q208 164 208 214 Z", pelo); d.trazoLinea("M176 126 Q198 90 250 82 M196 150 Q214 116 268 106", "#3d2a20", 7);
  },
  lagarto(d, viento, t, sinCresta) {
    const c = d.c, pum = Math.min(1, d.cambio / .3), z = 1 + .35 * Math.sin(Math.PI * pum); // Al cambiar da un salto.
    c.save(); c.translate(250, 260); c.scale(z, z); c.translate(-250, -260);
    d.curva("M150 270 L330 290 L340 340 L275 398 L196 344 Z", LAGARTO_HONDO);
    if (!sinCresta) for (const [x, y, g] of [[126, 262, -2.2], [104, 210, -1.75], [108, 152, -1.35], [138, 98, -.9], [192, 62, -.4]]) { c.save(); c.translate(x, y); c.rotate(g - .12 * viento + .05 * Math.sin(t * 14 + x)); d.figura([[-30, 26], [-6, -62], [30, 26]], CRESTA); d.figura([[4, 26], [-6, -62], [30, 26]], CRESTA_OSCURA); c.restore(); }
    // La boca abierta y la lengua, que entra y sale.
    d.curva("M214 226 L436 214 L424 262 L300 300 L206 286 Z", "#6e1f2a");
    const saca = Math.max(0, Math.sin(t * 5)) ** .6, l = 384 + 118 * saca, o = Math.sin(t * 31) * 9 * saca;
    c.lineCap = "round"; d.trazoLinea(`M290 258 Q${(300 + l) / 2} ${236 + o} ${l} ${250 + o}`, "#e8394a", 13); if (saca > .15) d.trazoLinea(`M${l} ${250 + o} L${l + 30} ${232 + o} M${l} ${250 + o} L${l + 30} ${264 + o}`, "#e8394a", 7);
    // Mandíbula
    d.curva("M150 236 L230 262 Q300 286 424 254 Q432 278 396 296 Q330 330 236 332 Q170 322 142 280 Z", LAGARTO_OSCURO); d.curva("M196 304 Q300 322 404 286 Q380 306 330 322 Q250 340 196 304 Z", "#dfe8b8");
    for (const x of [318, 352, 386]) d.figura([[x - 9, 274 - (x - 318) * .13], [x + 1, 246 - (x - 318) * .13], [x + 11, 272 - (x - 318) * .13]], "#fff");
    // Cráneo y hocico
    d.curva("M104 212 Q92 70 222 56 Q300 52 338 122 Q404 130 444 172 Q462 200 446 224 Q350 226 250 252 Q190 296 134 276 Q108 252 104 212 Z", LAGARTO);
    d.curva("M104 212 Q108 252 134 276 Q190 296 250 252 Q350 226 446 224 Q452 214 453 204 Q340 206 244 226 Q168 232 146 130 Q104 160 104 212 Z", LAGARTO_OSCURO);
    for (const x of [300, 334, 368, 402, 434]) d.figura([[x - 10, 236 - (x - 300) * .08], [x + 1, 262 - (x - 300) * .08], [x + 11, 233 - (x - 300) * .08]], "#fff");
    for (const [x, y] of [[178, 104], [220, 82], [160, 148], [200, 132], [170, 194], [208, 178], [240, 200]]) this.escama(d, x, y, .9, (x / 2 + y) % 4 ? LAGARTO_OSCURO : "#88b32d");
    d.linea([[424, 176], [432, 184]], "#3f5c14", 10);
    // El ojo: amarillo y rayado. Parpadea de vez en cuando.
    d.circulo(276, 138, 41, LAGARTO_HONDO); d.circulo(280, 140, 31, "#f5c928"); const abre = t % 3.4 < .13 ? .12 : 1;
    if (abre < 1) { d.circulo(280, 140, 31, LAGARTO); d.linea([[252, 142], [308, 142]], LAGARTO_HONDO, 7); } else { c.fillStyle = "#1b1e23"; c.beginPath(); c.ellipse(285, 140, 8, 26, .06, 0, 7); c.fill(); d.circulo(293, 128, 6, "#fff"); }
    d.linea([[236, 104], [276, 98], [326, 124]], LAGARTO_HONDO, 19); // Sigue siendo cejón.
    c.restore();
  },

  /* ---------- El cuerpo: en metros, detrás del piloto ---------- */
  cola(d, hombro, cadera) {
    if (!(d.cambio > 0)) return;
    const f = Math.min(1, d.cambio / .5), z = f < 1 ? 1 + 2.2 * (f - 1) ** 3 + 1.2 * (f - 1) ** 2 : 1, bate = Math.sin(d.tiempo * 6) * .1, [x, y] = cadera;
    const curva = u => { const a = [x + .02, y], b = [x - .5, y - .16], q = [x - .82, y + .02 + bate * .5], g = [x - .92, y + .52 + bate], v = 1 - u; return [0, 1].map(i => v ** 3 * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * q[i] + u ** 3 * g[i]); };
    const P = [...Array(15)].map((_, i) => curva(i / 14 * z)), ancho = i => .24 * (1 - i / 14) ** .8 + .03;
    // Púas de la cola y de la espalda
    for (let i = 3; i < 14; i += 2) { const [ax, ay] = P[i], [bx, by] = P[i - 1], l = Math.hypot(ax - bx, ay - by) || 1, nx = (ay - by) / l, ny = -(ax - bx) / l, w = ancho(i) / 2 + .1; d.figura([[ax + (bx - ax) * .8, ay + (by - ay) * .8], [ax + nx * w, ay + ny * w], [ax - (bx - ax) * .8, ay - (by - ay) * .8]], CRESTA); }
    const hx = cadera[0] - hombro[0], hy = cadera[1] - hombro[1], h = Math.hypot(hx, hy);
    for (const u of [.12, .36, .6, .84]) { const k = (v, w) => [hombro[0] + hx * v + hy / h * w, hombro[1] + hy * v - hx / h * w]; d.figura([k(u - .13, .13), k(u + .04, .13 + .17 * z), k(u + .13, .13)], u > .5 ? CRESTA_OSCURA : CRESTA); }
    for (let i = 1; i < P.length; i++) d.linea([P[i - 1], P[i]], LAGARTO_HONDO, ancho(i));
    for (let i = 1; i < P.length - 1; i++) d.linea([P[i - 1], P[i]], LAGARTO, ancho(i) * .5);
    for (let i = 2; i < 13; i += 2) d.circulo(P[i][0], P[i][1], ancho(i) * .16, LAGARTO_OSCURO);
  },
  zarpa(d, { mano }) { if (d.cambio > 0) for (const [x, y] of [[.075, .055], [.1, .005], [.08, -.045]]) d.linea([[mano[0] + x * .5, mano[1] + y], [mano[0] + x + .055, mano[1] + y - .035]], GARRA, .032); },

  /* ---------- El destello y las escamas que saltan ---------- */
  suelta(d, x, y, giro, z, color, ver) { const c = d.c; c.save(); c.globalAlpha *= Math.max(0, ver); c.translate(x, y); c.rotate(giro); c.scale(z * .0042, z * .0042); this.escama(d, 0, -12, 1, color); c.restore(); },
  adelante(d, e, sim) {
    if (!d.cabezaMundo || sim.caido || e.robada) return;
    const c = d.c, [hx, hy] = d.cabezaMundo, a = e.cambio, colores = [LAGARTO, LAGARTO_HONDO, CRESTA, LAGARTO_OSCURO], anda = Math.min(1, d.viento * 2);
    if (!a && e.nervio > 0) for (let i = 0; i < Math.ceil(e.nervio * 5); i++) { const f = (d.tiempo * .55 + i * .381) % 1; this.suelta(d, hx - .25 - f * 3 * anda, hy + .25 * Math.sin(i * 2.1 + f * 6) - f * .6, d.tiempo * 3 + i, .9, colores[i % 4], (1 - f) * anda); }
    if (!a || a > 1.6) return;
    if (a < .55) { const r = .5 + a * 4.2, g = c.createRadialGradient(hx, hy, .05, hx, hy, r); g.addColorStop(0, "rgba(240,255,200,1)"); g.addColorStop(.4, "rgba(156,198,52,.75)"); g.addColorStop(1, "rgba(95,138,34,0)"); c.save(); c.globalAlpha = 1 - a / .55; c.fillStyle = g; c.beginPath(); c.arc(hx, hy, r, 0, 7); c.fill(); c.restore(); }
    for (let i = 0; i < 30; i++) { const q = i * 2.4, r = (.7 + i % 5 * .33) * (1 - Math.exp(-3.4 * a)); this.suelta(d, hx + Math.cos(q) * r - a * .5, hy + Math.sin(q) * r - .8 * a * a, q + a * (3 + i % 4), 1.1 + i % 3 * .4, colores[i % 4], (1.6 - a) / .6); }
  }
};
