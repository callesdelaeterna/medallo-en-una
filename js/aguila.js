/* EL ÁGUILA: el piloto de carreras. A los "premioPoder" segundos seguidos en una rueda (ajustes.js) la cabeza se le vuelve
   de águila y le salen alas. Se queda así hasta que se acabe la partida, aunque baje la rueda. No corre más.
   Su ventaja: El Uñas no la puede enlazar ("sinLazo").
   La cuenta la lleva enemigos.js: "nervio" va de 0 a 1 en los segundos de antes, y "cambio" son los segundos desde que cambió. */
const ORO = "#e0a92e", ORO_OSCURO = "#a8781a", PLUMON = "#ffffff", PLUMON_SOMBRA = "#d3dade";

const Aguila = {
  aviso: "¡Se despertó El Águila! 🦅", icono: "🦅", sinLazo: true, chilla: "aguila", // chilla: la voz que suena al cambiar.
  suena(s) { s.soplo(.7, .7, 400, 3200, .8); s.porrazo(.5); for (let i = 0; i < 3; i++) s.soplo(.4, .16, 700, 220, .7, .35 + i * .22); }, // Destello y aletazos
  /* ---------- La cabeza, en las medidas de personajes.js ---------- */
  cabeza(d, viento, t) {
    const c = d.c, v = viento, o = Math.sin(t * 15) * (3 + 10 * v), pum = Math.min(1, d.cambio / .3), z = 1 + .35 * Math.sin(Math.PI * pum); // Al cambiar da un salto.
    c.save(); c.translate(250, 260); c.scale(z, z); c.translate(-250, -260);
    // Las plumas de la nuca: con velocidad vuelan hacia atrás.
    for (const [i, [x, y, l]] of [[226, 330, 62], [196, 300, 74], [176, 262, 82], [164, 218, 84], [160, 172, 78], [172, 128, 66], [198, 94, 50]].entries()) {
      const px = x - l * (.55 + .75 * v), py = y + l * (.75 - .75 * v) + o * (1 + i % 2 * .6);
      d.curva(`M${x + 26} ${y - 30} Q${x - 12} ${y - 26} ${px} ${py} Q${x - 4} ${y + 26} ${x + 34} ${y + 22} Z`, i % 2 ? PLUMON_SOMBRA : PLUMON);
    }
    d.curva("M150 196 Q142 68 242 62 Q318 62 334 126 L338 214 Q334 262 306 292 L348 338 L275 398 L204 342 Q154 282 150 196 Z", PLUMON);
    d.curva("M150 196 Q154 282 204 342 L275 398 L300 377 Q214 330 192 250 Q176 180 196 82 Q148 110 150 196 Z", PLUMON_SOMBRA);
    for (const [x, y] of [[214, 214], [242, 250], [216, 280], [258, 300], [244, 338], [286, 336]]) d.trazoLinea(`M${x - 11} ${y - 6} L${x} ${y + 7} L${x + 11} ${y - 8}`, "#bcc6cb", 6);
    // El pico, con gancho.
    d.curva("M310 212 L368 216 Q384 228 370 244 Q336 256 304 240 Z", "#d98a12"); d.trazoLinea("M306 222 L366 224", "#7a3f12", 6);
    d.curva("M308 132 Q366 118 402 162 Q428 200 408 256 Q400 218 372 214 L306 216 Q294 172 308 132 Z", "#ffc42e"); d.curva("M402 162 Q428 200 408 256 Q400 218 372 214 L306 216 L304 200 Q380 206 402 162 Z", "#eb9c17");
    d.trazoLinea("M318 146 Q352 138 378 160", "#ffe48a", 8); d.linea([[338, 170], [352, 174]], "#7a3f12", 8);
    // El ojo bravo.
    d.circulo(276, 164, 25, "#3b2f28"); d.circulo(279, 165, 19, "#ffb81f"); d.circulo(283, 165, 9, "#14100e"); d.circulo(287, 160, 4, "#fff");
    d.curva("M232 118 Q284 122 326 162 L316 172 Q274 142 236 142 Z", PLUMON); d.linea([[242, 142], [274, 146], [314, 170]], "#3b2f28", 10);
    c.restore();
    d.curva("M206 328 Q262 380 342 330 L352 352 Q312 386 275 400 Q226 388 198 354 Z", ORO); // El cuello del traje
  },

  // Un ala: el hueso sube desde la espalda y de ahí cuelgan las plumas, negras con la punta de oro. abre: de 0 a 1. gira: el aleteo.
  ala(d, x, y, abre, gira, lejos, z) {
    const c = d.c, oro = lejos ? ORO_OSCURO : ORO, negro = lejos ? "#0c0d10" : "#1b1e23", raya = lejos ? "#1b1e23" : "#434c54", hasta = (p, q, f) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
    const PLUMAS = [[-.06, .06, -.42, -.24], [-.1, .14, -.62, -.18], [-.14, .22, -.8, -.06], [-.18, .3, -.94, .1], [-.22, .37, -1.03, .29], [-.25, .43, -1.05, .49], [-.27, .47, -.99, .69], [-.28, .5, -.86, .86], [-.28, .52, -.67, .98]];
    c.save(); c.translate(x, y); c.rotate(gira); c.scale(z * (.25 + .75 * abre), z * (.35 + .65 * abre));
    for (const [px, py, qx, qy] of PLUMAS) { const p = [px, py], q = [qx, qy]; d.linea([p, q], oro, .13); d.linea([p, hasta(p, q, .8)], negro, .132); d.linea([hasta(p, q, .3), hasta(p, q, .82)], raya, .014); }
    for (const [px, py, qx, qy] of PLUMAS) { const p = [px, py], q = hasta(p, [qx, qy], .4); d.linea([p, q], oro, .12); d.linea([p, hasta(p, q, .74)], lejos ? "#7d5911" : "#f3c653", .115); }
    d.linea([[0, 0], [-.13, .24], [-.27, .5]], oro, .13); d.linea([[-.02, .03], [-.13, .25], [-.26, .49]], lejos ? ORO_OSCURO : "#fff3cf", .035);
    c.restore();
  },
  alas(d, hombro, cadera) {
    if (!(d.cambio > 0)) return;
    const f = Math.min(1, d.cambio / .55), abre = f < 1 ? 1 + 2.2 * (f - 1) ** 3 + 1.2 * (f - 1) ** 2 : 1; // Se abren de un golpe y rebotan.
    const x = hombro[0] + (cadera[0] - hombro[0]) * .2 - .06, y = hombro[1] + (cadera[1] - hombro[1]) * .2, bate = Math.sin(d.tiempo * 7) * .14 + .08 * d.viento;
    this.ala(d, x + .07, y + .03, abre, bate - .3, true, .92); this.ala(d, x, y, abre, bate, false, 1);
  },

  // Una pluma suelta.
  suelta(d, x, y, giro, z, color, ver) {
    const c = d.c; c.save(); c.globalAlpha *= ver; c.translate(x, y); c.rotate(giro); c.scale(z, z);
    c.fillStyle = color; c.beginPath(); c.moveTo(-.1, 0); c.quadraticCurveTo(0, .055, .1, 0); c.quadraticCurveTo(0, -.045, -.1, 0); c.fill(); d.linea([[-.13, 0], [.05, 0]], "rgba(90,80,70,.5)", .008); c.restore();
  },
  // Las que va soltando, y el destello con la explosión de plumas al cambiar. e: enemigos.js.
  adelante(d, e, sim) {
    if (!d.cabezaMundo || sim.caido || e.robada) return;
    const c = d.c, [hx, hy] = d.cabezaMundo, a = e.cambio, t = d.tiempo, colores = [PLUMON, ORO, "#2b3036", PLUMON], cuantas = a > 0 ? 7 : Math.ceil(e.nervio * 5), anda = Math.min(1, d.viento * 2);
    if (a > 0 || e.nervio > 0) for (let i = 0; i < cuantas; i++) { const f = (t * .55 + i * .381) % 1; this.suelta(d, hx - .25 - f * 3.4 * anda, hy - .1 + .3 * Math.sin(i * 2.1 + f * 6) - f * .7, t * 3 + i, .8 + i % 3 * .2, colores[i % 4], (1 - f) * anda); }
    if (!a || a > 1.7) return;
    if (a < .55) {
      const r = .5 + a * 4.2, g = c.createRadialGradient(hx, hy, .05, hx, hy, r); g.addColorStop(0, "rgba(255,246,205,1)"); g.addColorStop(.4, "rgba(255,200,60,.75)"); g.addColorStop(1, "rgba(255,190,40,0)");
      c.save(); c.globalAlpha = 1 - a / .55; c.fillStyle = g; c.beginPath(); c.arc(hx, hy, r, 0, 7); c.fill();
      for (let i = 0; i < 12; i++) { const q = i * Math.PI / 6 + a; d.linea([[hx + Math.cos(q) * r * .45, hy + Math.sin(q) * r * .45], [hx + Math.cos(q) * r, hy + Math.sin(q) * r]], "#ffd968", .05); } c.restore();
    }
    for (let i = 0; i < 30; i++) { const q = i * 2.4, r = (.7 + i % 5 * .33) * (1 - Math.exp(-3.4 * a)); this.suelta(d, hx + Math.cos(q) * r - a * .5, hy + Math.sin(q) * r - .55 * a * a, q + a * (3 + i % 4), 1.1 + i % 3 * .35, colores[i % 4], Math.min(1, (1.7 - a) / .6)); }
  }
};
