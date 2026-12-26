/* PODERES: las transformaciones de Calles, Mateo, Ravilo, Paulina, Gaviria, Santi y el Sr. Bosch. (El Águila y Reptil tienen su propio archivo.)
   Salen a los "premioPoder" segundos seguidos en una rueda y se quedan hasta que se acabe la partida. Cada una trae una ventaja pequeña:
   "ventaja" es el nombre de su valor en ajustes.js, y Enemigos.ventaja() lo entrega solo cuando ya se transformó.
   La cuenta la lleva enemigos.js: "nervio" va de 0 a 1 en los segundos de antes, y "cambio" son los segundos desde que cambió.
   cabeza: en las medidas de personajes.js. atras: detrás del piloto, en metros. adelante: el destello y lo que va soltando. */

/* ---------- Ayudas que usan todas ---------- */
const rebota = (t, dura = .5) => { const f = Math.min(1, t / dura); return f < 1 ? 1 + 2.2 * (f - 1) ** 3 + 1.2 * (f - 1) ** 2 : 1; }; // Crece de un golpe.
// Lo nuevo de la cabeza da un salto al salir.
function brinca(d, dibuja) { const c = d.c, z = 1 + .35 * Math.sin(Math.PI * Math.min(1, d.cambio / .3)); c.save(); c.translate(250, 260); c.scale(z, z); c.translate(-250, -260); dibuja(); c.restore(); }
// Una línea de puntos que ondea hacia atrás: colgada cuando está quieto, volando con la velocidad. n: hacia dónde es el ancho.
function ondea(d, [x, y], largo, mueve = .12) {
  const v = d.viento, a = -Math.PI / 2 - .35 - (Math.PI / 2 - .47) * v - (d.giroMoto || 0), ux = Math.cos(a), uy = Math.sin(a);
  return [...Array(13)].map((_, i) => { const f = i / 12, o = Math.sin(d.tiempo * (7 + 7 * v) - f * 5) * mueve * f * (.3 + .7 * v), l = largo * f * (.7 + .3 * v); return { x: x + ux * l - uy * o, y: y + uy * l + ux * o, n: [-uy, ux], f }; });
}
// Una tela sobre esa línea, entre dos orillas (de -1 a 1) y con el ancho que diga "medio".
function tela(d, P, medio, desde, hasta, color) { const lado = (p, s) => [p.x + p.n[0] * medio(p.f) * s, p.y + p.n[1] * medio(p.f) * s]; d.figura([...P.map(p => lado(p, desde)), ...[...P].reverse().map(p => lado(p, hasta))], color); }
const estrella = (r, dentro = .45, puntas = 5) => [...Array(puntas * 2)].map((_, k) => { const a = k * Math.PI / puntas + Math.PI / 2, q = k % 2 ? r * dentro : r; return [Math.cos(a) * q, Math.sin(a) * q]; });
// El destello, la explosión y lo que va soltando. suelta(d, i): dibuja una cosita de unos 20 cm en (0,0). sigue: cuántas siguen saliendo después.
function estalla(d, e, sim, luz, suelta, sigue = 0) {
  if (!d.cabezaMundo || sim.caido || e.robada) return;
  const c = d.c, [hx, hy] = d.cabezaMundo, a = e.cambio, t = d.tiempo, anda = Math.min(1, d.viento * 2);
  const una = (x, y, giro, z, i, ver) => { if (ver <= 0) return; c.save(); c.globalAlpha *= Math.min(1, ver); c.translate(x, y); c.rotate(giro); c.scale(z, z); suelta(d, i); c.restore(); };
  for (let i = 0, n = a > 0 ? sigue : Math.ceil(e.nervio * 5); i < n; i++) { const f = (t * .55 + i * .381) % 1; una(hx - .3 - f * 3.2 * anda, hy + .28 * Math.sin(i * 2.1 + f * 6) - f * .5, Math.sin(t * 3 + i) * .7, .9, i, (1 - f) * anda); }
  if (!a || a > 1.6) return;
  if (a < .55) { const r = .5 + a * 4.2, g = c.createRadialGradient(hx, hy, .05, hx, hy, r); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.4, `rgba(${luz},.75)`); g.addColorStop(1, `rgba(${luz},0)`); c.save(); c.globalAlpha = 1 - a / .55; c.fillStyle = g; c.beginPath(); c.arc(hx, hy, r, 0, 7); c.fill(); c.restore(); }
  for (let i = 0; i < 26; i++) { const q = i * 2.4, r = (.7 + i % 5 * .33) * (1 - Math.exp(-3.4 * a)); una(hx + Math.cos(q) * r - a * .5, hy + Math.sin(q) * r - .7 * a * a, q + a * (3 + i % 4), 1.1 + i % 3 * .3, i, (1.6 - a) / .6); }
}

/* ---------- CALLES: director de cine. Cada foto en una rueda le deja monedas ---------- */
const Director = {
  aviso: "¡Luces, cámara, rueda! 🎬", icono: "🎬", ventaja: "fotoMonedas",
  suena(s) { s.soplo(.8, .05, 2600, 900, 1.2); s.porrazo(.5); s.campanas([523, 659, 784, 1047], .09, .15); }, // La claqueta y la fanfarria
  cabeza(d, sinGorra) {
    d.curva("M194 306 Q268 356 350 304 L360 342 Q282 402 188 350 Z", "#e6372e"); d.trazoLinea("M206 334 Q276 378 346 330", "#a3202f", 8); // Bufanda
    if (sinGorra) return;
    d.curva("M150 160 Q96 84 190 40 Q300 4 344 78 Q354 122 312 132 Q230 122 150 160 Z", "#8c1d2c"); d.curva("M150 160 Q230 122 312 132 Q334 126 342 106 Q240 88 138 132 Q142 148 150 160 Z", "#6b1420"); // Boina
    d.linea([[232, 30], [238, 10]], "#8c1d2c", 11); d.trazoLinea("M176 82 Q212 46 268 42", "#b8384a", 8);
  },
  atras(d, hombro) { // Una cinta de cine que se va desenrollando.
    const P = ondea(d, [hombro[0] - .06, hombro[1] - .02], 1.75 * rebota(d.cambio, .7), .2), m = () => .15;
    tela(d, P, m, -1, 1, "#14171a");
    for (let i = 0; i < 12; i++) { const a = P[i], b = P[i + 1], p = f => ({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, n: a.n, f: 0 }); tela(d, [p(.14), p(.86)], m, -.56, .56, ["#bfe6ef", "#ffd968", "#9CC634", "#f4a3b3"][i % 4]); for (const f of [.1, .6]) for (const s of [-1, 1]) tela(d, [p(f), p(f + .26)], m, s * .68, s * .88, "#ffffff"); }
  },
  suelta(d, i) { // Claquetas y estrellas
    if (i % 3) return d.figura(estrella(.1), i % 2 ? "#ffd968" : "#ffffff");
    d.figura([[-.12, -.1], [.12, -.1], [.12, .05], [-.12, .05]], "#1b1e23"); d.figura([[-.12, .06], [.11, .12], [.1, .17], [-.13, .11]], "#ffffff"); d.linea([[-.08, -.03], [.08, -.03]], "#ffffff", .015);
  },
  adelante(d, e, sim) {
    estalla(d, e, sim, "255,217,104", this.suelta, 2);
    const f = (e.foto - FOTO.clic) / .75; if (!e.fotoPaga || f <= 0 || f >= 1 || sim.caido || !d.cabezaMundo) return; // Las monedas de la foto
    const c = d.c, [x, y] = d.cabezaMundo; c.save(); c.globalAlpha *= 1 - f * f; for (let i = -2; i <= 2; i++) Monedas.moneda(d, e, x + .5 + i * .26 * (.4 + f), y + .35 + 1.1 * f - .06 * i * i, 1, .8); c.restore();
  }
};

/* ---------- MATEO: DJ. El turbo le dura más ---------- */
const NEON_DJ = i => `hsl(${(i * 47 + 180) % 360},100%,62%)`;
const Dj = {
  aviso: "¡DJ Mateo en la casa! 🎧", icono: "🎧", ventaja: "djTurbo",
  suena(s) { for (const [t, a, b] of [[0, 500, 2600], [.13, 2600, 500], [.26, 500, 3000]]) s.soplo(.5, .12, a, b, 2.5, t); for (let i = 0; i < 4; i++) { s.nota(.5, .14, 120, 45, "sine", .45 + i * .24); s.nota(.12, .1, [440, 523, 659, 880][i], undefined, "square", .57 + i * .24, 2400); } }, // Rayada de disco y beat
  cabeza(d, t, sinGorra) {
    const pulso = .5 + .5 * Math.sin(t * 13), luz = NEON_DJ(Math.floor(t * 3));
    d.curva("M250 152 L342 146 Q350 176 334 200 Q296 212 262 200 Z", "#14171a"); d.linea([[252, 168], [214, 176]], "#14171a", 11); // Gafas con ecualizador
    for (let i = 0; i < 5; i++) { const h = 8 + 13 * Math.abs(Math.sin(t * 9 + i * 1.7)); d.linea([[270 + i * 15, 176 - h], [270 + i * 15, 176 + h]], NEON_DJ(i), 8); }
    if (!sinGorra) { d.trazoLinea("M206 214 Q170 92 244 36", "#1b1e23", 27); d.trazoLinea("M200 196 Q176 100 238 46", luz, 8); }
    d.circulo(212, 232, 45, "#1b1e23"); d.circulo(212, 232, 31 + 4 * pulso, luz); d.circulo(212, 232, 21, "#1b1e23"); d.circulo(212, 232, 8, "#ffffff"); // Audífonos
  },
  atras(d, hombro, cadera) { // Las barras del ecualizador, bailando detrás.
    const c = d.c, abre = rebota(d.cambio, .6), t = d.tiempo, x = hombro[0] + (cadera[0] - hombro[0]) * .3, y = hombro[1] + (cadera[1] - hombro[1]) * .3;
    c.save(); c.translate(x, y); c.rotate(-(d.giroMoto || 0));
    for (let i = 0; i < 10; i++) { const h = (.12 + .5 * Math.abs(Math.sin(t * (5 + i % 3 * 2) + i * 1.3))) * (1 - i * .055) * abre, q = -.3 - i * .15 * abre; c.globalAlpha = 1 - i * .07; d.linea([[q, -h], [q, h]], "#14171a", .125); d.linea([[q, -h], [q, h]], NEON_DJ(i + Math.floor(t * 2)), .085); }
    c.restore();
  },
  suelta(d, i) { // Notas y discos
    if (i % 2) { d.circulo(0, 0, .11, "#14171a"); d.circulo(0, 0, .075, "#3a434b"); d.circulo(0, 0, .045, NEON_DJ(i)); d.circulo(0, 0, .012, "#fff"); return; }
    const q = NEON_DJ(i); d.linea([[.04, -.08], [.04, .12], [.13, .07]], q, .028); d.circulo(0, -.08, .05, q);
  },
  adelante(d, e, sim) { estalla(d, e, sim, "70,220,255", this.suelta, e.turbo > 0 ? 9 : 4); }
};

/* ---------- RAVILO: diva de pasarela. Con la rueda bien alta gana más puntos ---------- */
const Diva = {
  aviso: "¡Abran paso, llegó la diva! 👑", icono: "👠", ventaja: "divaPuntos",
  alta: sim => !sim.caido && sim.tiempoRueda > 0 && sim.inclinacion >= sim.m.equilibrio, // De aquí para arriba cuenta como "rueda alta".
  suena(s) { s.campanas([784, 988, 1175, 1568, 1976], .07); for (let i = 0; i < 4; i++) { s.soplo(.4, .035, 5200, 3800, 1.5, .4 + i * .17); s.nota(.08, .25, 2600, 4200, "sine", .45 + i * .17); } }, // Brillos y fotógrafos
  cabeza(d, t, sinGorra) {
    d.curva("M246 150 Q296 134 350 142 Q356 194 306 204 Q256 204 246 150 Z", "#3b1230"); d.curva("M246 150 L222 128 Q252 128 276 142 Z", "#3b1230"); d.linea([[248, 164], [204, 170]], "#3b1230", 10); d.linea([[276, 158], [264, 184]], "rgba(255,255,255,.55)", 9); // Gafas de gato
    d.trazoLinea("M304 252 Q328 268 350 236", "#e0245e", 11);
    d.figura([[214, 262], [226, 284], [214, 312], [202, 284]], "#dff6ff"); d.figura([[214, 262], [226, 284], [214, 288]], "#9fdcf2"); // Arete
    for (let i = 0; i < 9; i++) d.circulo(188 + i * 20, 340 + 24 * Math.sin(Math.PI * i / 8) + 2 * Math.sin(t * 9 + i), 24, i % 2 ? "#ff7eb6" : "#ff9ccb"); // Boa de plumas
    if (sinGorra) return;
    d.curva("M150 112 L156 34 L188 66 L212 6 L242 52 L282 20 L292 92 Q220 70 150 112 Z", "#e9f7ff"); d.trazoLinea("M152 108 Q220 66 290 88", "#9fdcf2", 9); d.circulo(214, 46, 11, "#ff4f9a"); d.circulo(170, 80, 7, "#ff4f9a"); d.circulo(268, 66, 7, "#ff4f9a"); // Tiara
    const b = Math.max(0, Math.sin(t * 4)); if (b > .3) d.figura([[212, 6 - 34 * b], [218, 0], [212 + 34 * b, 6], [218, 12], [212, 6 + 34 * b], [206, 12], [212 - 34 * b, 6], [206, 0]], "#ffffff");
  },
  atras(d, hombro) { // La cola del vestido, de lentejuelas.
    const P = ondea(d, [hombro[0] - .05, hombro[1] - .06], 1.65 * rebota(d.cambio, .7), .2), m = f => .1 + .3 * f ** .8;
    tela(d, P, m, -1, 1, "#c2186b"); tela(d, P, m, .15, .6, "#e8408f"); tela(d, P, m, -.75, -.4, "#e8408f");
    const ult = P.at(-1); for (let i = -4; i <= 4; i++) d.circulo(ult.x + ult.n[0] * .1 * i, ult.y + ult.n[1] * .1 * i, .075, i % 2 ? "#ff7eb6" : "#ff9ccb");
    for (let i = 0; i < 22; i++) { const p = P[1 + i % 11], s = (i * .37 % 1) * 1.6 - .8, w = m(p.f), b = Math.sin(d.tiempo * 6 + i * 2.3); if (b > 0) d.circulo(p.x + p.n[0] * w * s, p.y + p.n[1] * w * s, .012 + .014 * b, "#ffffff"); }
  },
  suelta(d, i) { d.figura(estrella(.12, .28, 4), ["#ffffff", "#ff7eb6", "#ffd968"][i % 3]); },
  adelante(d, e, sim) { // Con la rueda alta brilla más: ahí es donde gana los puntos de sobra.
    estalla(d, e, sim, "255,110,180", this.suelta, this.alta(sim) ? 11 : 2);
  }
};

/* ---------- PAULINA: la dura del barrio. Los tombos y El Uñas se demoran más en agarrarla ---------- */
const Dura = {
  aviso: "¡Se emberracó Paulina! 🔥", icono: "🔥", ventaja: "duraChance",
  suena(s) { s.soplo(.8, 1.1, 260, 1500, .7); s.porrazo(.7); s.nota(.35, .7, 82, 82, "sawtooth", .05, 700); s.nota(.3, .7, 123, 123, "sawtooth", .05, 700); }, // Llamarada y guitarrazo
  // Una lengua de candela de (x,y) hacia (px,py), de ancho a.
  llama(d, x, y, px, py, a, color) { const nx = -(py - y), ny = px - x, l = Math.hypot(nx, ny) || 1, u = nx / l * a, v = ny / l * a, mx = (x + px) / 2, my = (y + py) / 2; d.curva(`M${x + u} ${y + v} Q${mx + u * 1.5} ${my + v * 1.5} ${px} ${py} Q${mx - u * 1.1} ${my - v * 1.1} ${x - u} ${y - v} Z`, color); },
  pelo(d, viento, t) { // La cola de caballo, prendida.
    const v = viento;
    for (const [color, z] of [["#e6372e", 1], ["#ff7a1a", .74], ["#ffd21f", .46]]) for (let i = 0; i < 5; i++) {
      const o = Math.sin(t * 17 + i * 1.9) * 20, l = (210 + 60 * Math.sin(t * 11 + i * 2.7)) * z * rebota(d.cambio), q = Math.PI * (.62 + .1 * i + .22 * v); // Más velocidad: más hacia atrás.
      this.llama(d, 158, 132 + i * 9, 158 + Math.cos(q) * l, 120 + i * 16 + Math.sin(q) * l * (1 - .8 * v) - 60 * z + o, 34 * z, color);
    }
  },
  atras() {},
  punos(d, { mano }) { for (const [color, z] of [["#ff7a1a", 1], ["#ffd21f", .55]]) for (let i = 0; i < 3; i++) this.llama(d, mano[0], mano[1], mano[0] - .28 * z - .08 * d.viento, mano[1] + (.12 - i * .1 + .05 * Math.sin(d.tiempo * 21 + i * 2)) * z, .05 * z, color); d.circulo(mano[0], mano[1], .08, "#1b1e23"); },
  suelta(d, i) { const c = d.c; c.fillStyle = ["#ff7a1a", "#ffd21f", "#e6372e"][i % 3]; c.beginPath(); c.moveTo(0, .13); c.quadraticCurveTo(.1, 0, 0, -.07); c.quadraticCurveTo(-.09, 0, 0, .13); c.fill(); },
  adelante(d, e, sim) { estalla(d, e, sim, "255,122,26", this.suelta, 6); }
};

/* ---------- GAVIRIA: leyenda del stunt. Se le hace más fácil el equilibrio ---------- */
const Leyenda = {
  aviso: "¡Gaviria es leyenda! 🏆", icono: "🏆", ventaja: "leyendaPulso",
  suena(s) { s.campanas([392, 523, 659, 784, 1047], .1); s.soplo(.5, 1.6, 700, 1500, .5, .25); s.porrazo(.4); }, // Fanfarria y la gente gritando
  casco(d) {
    d.curva("M146 214 Q124 44 244 38 Q332 40 338 122 L300 136 Q262 126 242 158 L236 250 Q206 280 168 264 Q150 244 146 214 Z", "#ffc72e"); d.curva("M146 214 Q150 244 168 264 Q206 280 236 250 L237 232 Q192 238 172 190 Q158 150 178 84 Q136 126 146 214 Z", "#d9951a");
    d.curva("M292 78 Q366 74 398 116 Q396 128 384 126 Q336 110 304 124 Z", "#1b1e23"); d.trazoLinea("M206 66 Q236 50 276 54", "#fff3cf", 10); // Visera
    d.trazoLinea("M166 142 Q230 84 330 98", "#1b1e23", 13); d.trazoLinea("M166 160 Q230 104 318 114", "#ffffff", 7);
    const c = d.c; c.save(); c.translate(204, 186); c.scale(1, -1); d.figura(estrella(32), "#ffffff"); c.restore();
  },
  atras(d, hombro, cadera) { // La estela: tres franjas que terminan en estrellas.
    const P = ondea(d, [hombro[0] + (cadera[0] - hombro[0]) * .3, hombro[1] + (cadera[1] - hombro[1]) * .3], 1.7 * rebota(d.cambio, .7), .16), m = f => .2 * (1 - .15 * f);
    tela(d, P, m, -1, -.34, "#0093B5"); tela(d, P, m, -.36, .36, "#ffffff"); tela(d, P, m, .34, 1, "#9CC634");
    const ult = P.at(-1), c = d.c; for (const [s, color] of [[-.7, "#0093B5"], [0, "#ffc72e"], [.7, "#9CC634"]]) { c.save(); c.translate(ult.x + ult.n[0] * .24 * s, ult.y + ult.n[1] * .24 * s); c.rotate(d.tiempo * 2); d.figura(estrella(.17), color); c.restore(); }
  },
  suelta(d, i) { d.figura(estrella(.11), ["#ffc72e", "#ffffff", "#9CC634", "#0093B5"][i % 4]); },
  adelante(d, e, sim) { estalla(d, e, sim, "255,199,46", this.suelta, 4); }
};

/* ---------- SANTI: el rey de la cuadra. Los botellazos lo mueven menos ---------- */
const Rey = {
  aviso: "¡Llegó el rey de la cuadra! 👑", icono: "👑", ventaja: "reyBotella",
  suena(s) { for (const [f, t, l] of [[392, 0, .14], [392, .16, .1], [392, .28, .1], [523, .4, .5]]) { s.nota(.22, l, f, f, "sawtooth", t, 1800); s.nota(.16, l, f * 1.25, undefined, "sawtooth", t, 1800); } s.porrazo(.4); }, // Trompetas
  cabeza(d, t, sinGorra) {
    d.curva("M176 318 Q264 372 366 306 Q390 344 360 372 Q264 430 170 374 Q152 344 176 318 Z", "#ffffff"); for (const [x, y] of [[196, 352], [232, 372], [272, 378], [312, 368], [346, 342]]) d.linea([[x, y - 8], [x + 2, y + 8]], "#1b1e23", 10); // Cuello de armiño
    d.trazoLinea("M206 330 Q268 420 350 322", "#e8b52e", 15); d.circulo(290, 398, 25, "#ffc72e"); d.circulo(290, 398, 13, "#d9951a");
    if (sinGorra) return;
    d.curva("M140 74 L118 -34 L168 14 L204 -62 L240 12 L294 -34 L288 76 Q212 46 140 74 Z", "#ffc72e"); d.curva("M140 74 Q212 46 288 76 L290 48 Q212 20 134 46 Z", "#d9951a"); // Corona
    for (const [x, y, q] of [[118, -34, "#e6372e"], [204, -62, "#0093B5"], [294, -34, "#e6372e"], [172, 48, "#9CC634"], [214, 40, "#e6372e"], [256, 48, "#9CC634"]]) d.circulo(x, y, 11, q);
    const b = Math.max(0, Math.sin(t * 3)); if (b > .3) d.figura([[250, 4 - 30 * b], [255, -1], [250 + 30 * b, 4], [255, 9], [250, 4 + 30 * b], [245, 9], [250 - 30 * b, 4], [245, -1]], "#ffffff");
  },
  atras(d, hombro) { // La capa
    const P = ondea(d, [hombro[0] - .05, hombro[1] - .02], 1.5 * rebota(d.cambio, .7), .17), m = f => .14 + .27 * f;
    tela(d, P, m, -1, 1, "#c4242c"); tela(d, P, m, -.2, .15, "#9d1820"); tela(d, P, m, .5, .72, "#9d1820");
    for (const s of [-1, 1]) d.linea(P.map(p => [p.x + p.n[0] * m(p.f) * s, p.y + p.n[1] * m(p.f) * s]), "#ffffff", .07);
    const u = P.at(-1), w = m(1); d.linea([-1, 1].map(s => [u.x + u.n[0] * w * s, u.y + u.n[1] * w * s]), "#ffffff", .13); for (let i = -3; i <= 3; i++) d.circulo(u.x + u.n[0] * w * i / 3.2, u.y + u.n[1] * w * i / 3.2, .022, "#1b1e23");
  },
  suelta(d, i) { if (i % 2) return d.figura(estrella(.1), "#ffffff"); d.figura([[-.1, -.07], [-.13, .08], [-.05, .02], [0, .12], [.05, .02], [.13, .08], [.1, -.07]], "#ffc72e"); },
  adelante(d, e, sim) { estalla(d, e, sim, "255,199,46", this.suelta, 3); }
};

/* ---------- SR. BOSCH: empieza de persona (el hermano de Calles) y se vuelve su perro. Atrae las monedas y le salen más ---------- */
const Perro = {
  aviso: "¡Guau! ¡Se soltó Bosch! 🐶", icono: "🐶", ventaja: "perroMonedas", iman: true, chilla: "ladridos",
  suena(s) { s.soplo(.6, .5, 500, 2600, .8); s.porrazo(.5); },
  persona(d) { // Un poco cachetón, sin barba y de pelo corto.
    const piel = "#d8a47c", pelo = "#2b1a11", n = d.nervio || 0;
    caraBase(d, { piel, sombra: "#b8815a", oreja: "#c48f68", iris: n > 0 ? "#b5651d" : "#3a2114", ceja: pelo, boca: piel });
    d.curva("M190 262 Q206 322 288 326 Q364 318 368 252 Q366 226 344 208 L300 214 Q226 220 190 262 Z", piel); d.curva("M196 284 Q222 322 288 326 Q340 320 358 288 Q300 314 196 284 Z", "#cb946b"); // Cachetes y papadita
    d.curva("M300 246 Q330 254 352 232 Q354 264 328 272 Q304 268 300 246 Z", "#5a2420"); d.curva("M303 247 Q330 254 352 233 L352 243 Q332 260 306 257 Z", "#ffffff"); d.trazoLinea("M288 232 Q282 246 292 260", "#b8815a", 7); // Sonrisa
    d.c.fillStyle = "rgba(225,110,85,.28)"; d.c.beginPath(); d.c.ellipse(270, 236, 21, 15, 0, 0, 7); d.c.fill();
    d.curva("M204 218 Q168 206 156 164 Q146 72 240 60 Q306 58 312 116 Q312 134 298 138 Q266 122 236 136 Q214 158 212 206 Z", pelo); d.trazoLinea("M176 128 Q196 92 244 82 M192 156 Q206 122 252 108", "#4b3122", 7);
    d.curva("M190 314 Q262 372 348 312 L356 344 Q312 380 276 400 Q222 380 184 344 Z", "#0093B5"); for (const [x, y] of [[222, 350], [262, 366], [306, 354]]) d.circulo(x, y, 6, "#fff"); // La misma pañoleta
    if (Pintas.conGafas) { const c = d.c, r = "#e6372e", aro = (x, y, w, h) => { c.beginPath(); c.ellipse(x, y, w, h, .06, 0, 7); c.fillStyle = "#14171a"; c.fill(); c.strokeStyle = r; c.lineWidth = 11; c.stroke(); }; aro(334, 172, 10, 23); d.linea([[242, 176], [206, 184]], r, 11); aro(280, 178, 35, 32); d.trazoLinea("M312 166 Q318 158 326 164", r, 9); d.linea([[262, 178], [276, 160]], "rgba(255,255,255,.55)", 8); }
  },
  suelta(d, i) { // Huesos y huellas
    if (i % 2) { const q = "#6f4524"; d.circulo(0, -.03, .055, q); for (const [x, y] of [[-.07, .03], [-.025, .07], [.025, .07], [.07, .03]]) d.circulo(x, y, .024, q); return; }
    d.linea([[-.08, 0], [.08, 0]], "#ffffff", .05); for (const x of [-.09, .09]) for (const y of [-.03, .03]) d.circulo(x, y, .036, "#ffffff");
  },
  adelante(d, e, sim) { estalla(d, e, sim, "255,225,170", this.suelta, 3); }
};
