/* PINTAS: la ropa especial de los muñecos. Se compra una vez y se la puede poner cualquiera; cada muñeco recuerda la suya.
   Es solo apariencia. Cada pinta tiene:
   - ropa: los colores que le cambia al muñeco cuando va manejando (los mismos nombres de personajes.js).
   - gorro: lo que lleva en la cabeza. Mismas medidas de las cabezas de personajes.js.
   - encima: lo que va sobre el cuerpo (ruana, bombillitos, cola). En metros, con la "y" hacia arriba.
   - retrato: la misma ropa vista de frente, para la pantalla de elegir. Medidas de los dibujos de arte/: 644 x 1528. */

const BOMBILLITOS = ["#ffd21f", "#38d66b", "#39b8ff", "#ff5fc8", "#ff8a1f"];

const PINTAS = {
  diciembre: {
    nombre: "Diciembre", precio: 600, icono: "🎅", muestra: "#1f7a43",
    ropa: { torso: "#cc2a30", brillo: "#a11d24", brazo: "#cc2a30", antebrazo: "#cc2a30", guante: "#1f7a43", puno: "#ffffff", franjas: ["#ffffff", "#1f7a43"], busto: "#cc2a30", numero: null, suelta: null, pecho: null, capota: null },
    gorro(d, viento, t) {
      const v = viento, o = Math.sin(t * 9) * (4 + 12 * v), x = 74 - 70 * v, y = 176 - 120 * v + o;
      d.curva(`M126 158 Q112 36 214 18 Q306 22 322 112 Z`, "#d8262c");
      d.curva(`M222 18 Q130 ${-6 + o * .3} ${x + 4} ${y - 30} L${x + 34} ${y + 2} Q134 70 176 104 Z`, "#d8262c");
      d.trazoLinea(`M212 30 Q140 40 ${x + 34} ${y - 4}`, "#a81a20", 9);
      d.circulo(x + 16, y, 31, "#e3e9ec"); d.circulo(x + 13, y - 5, 26, "#fff");
      d.linea([[134, 168], [322, 116]], "#dfe6ea", 48); d.linea([[134, 162], [321, 111]], "#fff", 40);
      for (let i = 0; i < 6; i++) d.circulo(140 + i * 35, 146 - i * 9.6, 13, "#fff");
    },
    encima(d, q) {
      // La extensión de bombillitos, enrollada en el cuerpo y en el brazo. Titilan.
      const c = d.c, { k, entre, hombro, codo, mano } = q, cable = [k(.1, -.15), k(.28, .15), k(.46, -.16), k(.64, .15), k(.84, -.16), k(1, .14)];
      const uno = (p, i) => { const on = Math.sin(d.tiempo * 5 + i * 2.1) > -.3, color = BOMBILLITOS[i % 5]; if (on) { c.save(); c.globalAlpha = .35; d.circulo(p[0], p[1], .075, color); c.restore(); } d.circulo(p[0], p[1], .034, on ? color : "#6d5a3c"); if (on) d.circulo(p[0] - .008, p[1] + .01, .012, "#fff"); };
      d.linea(cable, "#174f2d", .014); let n = 0; for (let i = 0; i < 5; i++) for (const f of [.12, .5, .88]) uno(entre(cable[i], cable[i + 1], f), n++);
      for (const f of [.3, .7]) uno(entre(hombro, codo, f), n++); for (const f of [.2, .55]) uno(entre(codo, mano, f), n++);
    },
    retrato: () => {
      const cable = "M160 452 Q330 540 484 440 M160 590 Q320 690 486 575 M160 726 Q320 822 486 712", luces = [[186, 466], [246, 488], [312, 497], [378, 488], [440, 465], [188, 606], [250, 632], [316, 639], [382, 629], [444, 600], [188, 742], [250, 766], [316, 773], [382, 764], [444, 736]];
      return `<path d="M160 418 Q250 384 262 384 Q322 440 382 384 Q400 384 484 418 L488 838 L156 838 Z" fill="#cc2a30"/><path d="M446 402 L484 418 L488 838 L446 838 Z" fill="#a11d24"/><path d="M252 384 Q322 452 392 384" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path d="M152 812 H492 V846 H152 Z" fill="#fff"/>
        <path d="M322 516 l48 62 h-24 l34 48 h-28 l32 48 h-124 l32 -48 h-28 l34 -48 h-24 z" fill="#1f7a43"/><path d="M322 498 l8 17 18 2 -13 13 3 18 -16 -9 -16 9 3 -18 -13 -13 18 -2 z" fill="#ffd21f"/><path d="M308 674 h28 v26 h-28 z" fill="#6b4226"/>
        <path d="${cable}" fill="none" stroke="#174f2d" stroke-width="6"/>${luces.map(([x, y], i) => `<circle class="titila" style="animation-delay:${-i * .37}s" cx="${x}" cy="${y + 10}" r="13" fill="${BOMBILLITOS[i % 5]}"/>`).join("")}
        <path d="M194 146 Q190 -20 320 -30 Q470 -26 520 90 Q556 130 548 212 L508 214 Q500 150 448 118 L450 146 Z" fill="#d8262c"/><path d="M340 -8 Q440 10 508 190" fill="none" stroke="#a81a20" stroke-width="11" stroke-linecap="round"/><circle cx="528" cy="226" r="37" fill="#fff"/><path d="M500 246 Q528 272 556 246" fill="none" stroke="#d9e1e5" stroke-width="9" stroke-linecap="round"/>
        <rect x="172" y="108" width="300" height="70" rx="35" fill="#fff"/><path d="M200 164 H444" stroke="#d9e1e5" stroke-width="9" stroke-linecap="round"/>`;
    }
  },

  paisa: {
    nombre: "Paisa", precio: 800, icono: "🤠", muestra: "#e9dcc0",
    ropa: { torso: "#ffffff", brillo: "#dcdcdc", brazo: "#ffffff", antebrazo: "#ffffff", puno: "#dcdcdc", franjas: [], busto: "#ffffff", numero: null, suelta: null, pecho: null, capota: null, bolso: null, cinturon: "#5b3a1f" },
    gorro(d) {
      // Sombrero aguadeño: ala ancha y cinta negra.
      d.curva("M96 134 Q92 20 156 2 Q196 14 226 -2 Q304 6 310 104 Z", "#f6f0e1"); d.curva("M96 134 Q92 20 156 2 Q128 50 150 122 Z", "#ddd2ba"); d.trazoLinea("M168 8 Q206 40 252 8", "#ddd2ba", 9);
      d.linea([[104, 128], [304, 92]], "#1b1e23", 30);
      d.curva("M18 142 Q60 170 200 140 Q350 108 408 76 Q414 104 372 128 Q290 166 180 178 Q60 190 18 142 Z", "#ddd2ba"); d.curva("M14 136 Q40 146 104 134 L308 98 Q366 88 408 70 Q414 90 366 112 Q290 146 180 160 Q56 176 14 136 Z", "#fbf7ec");
    },
    encima(d, q) {
      const c = d.c, { k, entre, hombro, codo } = q, v = d.viento, o = Math.sin(d.tiempo * 14) * .035 * v;
      // La ruana: cae por la espalda, tapa el hombro y vuela con el viento.
      const borde = [entre(hombro, codo, 1.02), k(.86, .2), k(1, -.06), k(.94, -.34 - .22 * v + o)], ala = f => { const n = k(-.04, 0), p = borde.map(b => entre(n, b, f)); c.beginPath(); c.moveTo(...p[0]); c.quadraticCurveTo(...entre(p[0], p[1], .7), ...p[1]); c.quadraticCurveTo(...entre(p[1], p[2], .5), ...p[2]); c.lineTo(...p[3]); return p; };
      ala(1); c.lineTo(...k(.2, -.23 - .05 * v)); c.quadraticCurveTo(...k(-.1, -.2), ...k(-.16, -.05)); c.lineTo(...k(-.14, .1)); c.lineTo(...k(.06, .22)); c.closePath(); c.fillStyle = "#e9dcc0"; c.fill();
      c.save(); c.clip(); c.lineCap = "butt"; for (const [f, color, g] of [[.9, "#6b4226", .05], [.78, "#b5803f", .03], [.68, "#6b4226", .02]]) { ala(f); c.strokeStyle = color; c.lineWidth = g; c.stroke(); } c.restore();
      const p = borde; for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) { const a = entre(p[i], p[i + 1], j / 5); d.linea([a, [a[0] - .02 * v, a[1] - .05]], "#e9dcc0", .016); } // Flecos
      // El carriel, cruzado y con su tapa de pelo.
      d.linea([k(-.06, -.08), k(.5, .06), k(1, .08)], "#3b2415", .034);
      c.save(); c.translate(...k(1.08, .03)); c.rotate(q.giro - .08); c.scale(.01, -.01); c.fillStyle = "#6b3d1e"; c.beginPath(); c.roundRect(-17, -11, 34, 27, 5); c.fill();
      c.fillStyle = "#f3ead8"; c.beginPath(); c.moveTo(-17, -11); c.lineTo(17, -11); c.lineTo(16, 4); c.quadraticCurveTo(0, 13, -16, 4); c.fill(); d.curva("M-12 -9 Q-4 -2 -9 5 Z M3 -10 Q12 -4 7 5 Q1 0 3 -10 Z", "#4a2a17"); d.linea([[-14, 12.5], [14, 12.5]], "#d8262c", 2.6); c.restore();
    },
    retrato: () => `<path d="M250 384 Q322 412 394 384 L500 420 Q600 560 640 800 Q480 868 322 900 Q160 868 4 800 Q44 560 144 420 Z" fill="#e9dcc0"/><path d="M440 400 L500 420 Q600 560 640 800 Q560 834 480 858 Q486 600 440 400 Z" fill="#d6c6a4"/>
      <path d="M250 384 Q322 412 394 384 L322 520 Z" fill="#fff"/><path d="M250 384 L322 520 L394 384" fill="none" stroke="#6b4226" stroke-width="12" stroke-linejoin="round"/>
      <path d="M12 752 Q160 818 322 850 Q480 818 632 752" fill="none" stroke="#6b4226" stroke-width="34"/><path d="M24 700 Q164 764 322 794 Q478 764 620 700" fill="none" stroke="#b5803f" stroke-width="16"/><path d="M34 666 Q166 726 322 756 Q476 726 610 666" fill="none" stroke="#6b4226" stroke-width="9"/>
      <path d="${[...Array(27)].map((_, i) => { const x = 14 + i * 23.6, y = 900 - Math.abs(x - 322) * .31; return `M${x.toFixed()} ${(y - 6).toFixed()}v32`; }).join("")}" stroke="#e9dcc0" stroke-width="9" stroke-linecap="round"/>
      <path d="M214 396 Q300 640 420 800" fill="none" stroke="#3b2415" stroke-width="17"/><rect x="354" y="786" width="176" height="146" rx="22" fill="#6b3d1e"/><path d="M354 806 Q354 786 376 786 H508 Q530 786 530 806 L526 868 Q442 916 358 868 Z" fill="#f3ead8"/><path d="M376 796 Q420 830 392 872 Q366 846 376 796 Z M446 792 Q500 816 478 880 Q438 850 446 792 Z" fill="#4a2a17"/><path d="M372 914 H512" stroke="#d8262c" stroke-width="11" stroke-linecap="round"/>
      <path d="M172 130 Q170 -34 262 -48 Q322 -20 382 -48 Q474 -34 472 130 Z" fill="#f6f0e1"/><path d="M398 -44 Q474 -34 472 130 H410 Q432 40 398 -44 Z M262 -30 Q322 26 382 -30 Q322 0 262 -30 Z" fill="#ddd2ba"/><path d="M171 92 Q322 124 473 92 V140 H171 Z" fill="#1b1e23"/>
      <path d="M52 120 Q180 160 322 160 Q464 160 592 120 Q600 190 322 198 Q44 190 52 120 Z" fill="#ddd2ba"/><path d="M46 112 Q180 142 322 142 Q464 142 598 112 Q596 170 322 178 Q48 170 46 112 Z" fill="#fbf7ec"/>`
  },

  marrano: {
    nombre: "Marrano", precio: 1500, icono: "🐷", muestra: "#f7bcc7",
    ropa: { torso: "#f4a3b3", brillo: "#dd8497", brazo: "#f4a3b3", antebrazo: "#f4a3b3", guante: "#6b4850", puno: "#dd8497", franjas: [], busto: "#f4a3b3", numero: null, suelta: null, pecho: "#fcd3db", capota: null, cinturon: null, cola: null, pata: false,
      muslo: "#f4a3b3", pierna: "#f4a3b3", rodilla: null, bolsillo: null, bota: true, rayasPierna: ["#dd8497"], tenis: "#6b4850", suela: "#4b3037", cordones: "#6b4850" },
    gorro(d, viento, t) {
      const c = d.c, o = Math.sin(t * 13) * (4 + 14 * viento);
      const oreja = (x, y, color, dentro) => { d.curva(`M${x - 26} ${y + 40} Q${x - 58 - 24 * viento} ${y - 40 + o} ${x - 66 - 40 * viento} ${y - 62 + o} Q${x + 14} ${y - 66} ${x + 44} ${y + 18} Z`, color); d.curva(`M${x - 16} ${y + 26} Q${x - 42 - 20 * viento} ${y - 30 + o} ${x - 46 - 32 * viento} ${y - 46 + o} Q${x + 6} ${y - 44} ${x + 26} ${y + 14} Z`, dentro); };
      oreja(236, 30, "#dd8497", "#c96d82");
      // La capucha: tapa la cabeza y deja la cara afuera.
      d.curva("M316 130 Q322 14 214 10 Q72 14 74 186 Q76 330 176 376 L300 392 Q330 366 318 314 Q246 326 212 262 Q186 196 232 146 Q262 122 316 130 Z", "#f4a3b3"); d.curva("M74 186 Q76 330 176 376 L300 392 Q312 382 316 368 Q168 352 136 236 Q110 130 150 40 Q74 80 74 186 Z", "#dd8497");
      d.trazoLinea("M316 130 Q262 122 232 146 Q186 196 212 262 Q246 326 318 314", "#fcd3db", 11);
      c.fillStyle = "#ea8a9f"; c.beginPath(); c.ellipse(322, 82, 31, 36, .12, 0, 7); c.fill(); c.fillStyle = "#fcb9c6"; c.beginPath(); c.ellipse(331, 81, 24, 31, .12, 0, 7); c.fill(); d.linea([[327, 72], [326, 90]], "#8f4a5a", 9); d.linea([[342, 74], [341, 90]], "#8f4a5a", 9);
      d.circulo(262, 64, 15, "#fff"); d.circulo(267, 63, 9, "#1b1e23"); oreja(176, 48, "#f4a3b3", "#fcb9c6");
    },
    encima(d, q) { // La cola, enroscada.
      const c = d.c, [x, y] = q.k(1.02, -.17), z = .012 * Math.sin(d.tiempo * 18); c.strokeStyle = "#dd8497"; c.lineWidth = .04; c.lineCap = "round"; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x - .16, y - .06, x - .16, y + .14 + z, x - .08, y + .1); c.bezierCurveTo(x - .02, y + .04, x - .18, y - .02, x - .24, y + .1 + z); c.stroke();
    },
    retrato: () => `<path d="M146 830 H498 L496 1400 H334 L327 1010 H317 L310 1400 H148 Z" fill="#f4a3b3"/><path d="M444 830 H498 L496 1400 H446 Z" fill="#dd8497"/><path d="M146 1376 H312 L318 1488 H138 Z M332 1376 H498 L506 1488 H326 Z" fill="#6b4850"/><path d="M232 1430 V1488 M410 1430 V1488" stroke="#4b3037" stroke-width="9"/>
      <path d="M190 392 Q90 410 52 540 Q0 700 24 850 L168 850 L190 640 Z M454 392 Q554 410 592 540 Q644 700 620 850 L476 850 L454 640 Z" fill="#f4a3b3"/><path d="M592 540 Q644 700 620 850 L572 850 Q596 700 560 520 Z" fill="#dd8497"/><path d="M22 838 H172 L156 946 Q98 984 42 946 Z M472 838 H622 L602 946 Q546 984 488 946 Z" fill="#6b4850"/><path d="M98 890 V962 M546 890 V962" stroke="#4b3037" stroke-width="9"/>
      <path d="M176 400 Q322 360 468 400 Q520 640 482 870 Q322 910 162 870 Q124 640 176 400 Z" fill="#f4a3b3"/><path d="M440 390 L468 400 Q520 640 482 870 L436 880 Q476 640 440 390 Z" fill="#dd8497"/><ellipse cx="318" cy="668" rx="118" ry="176" fill="#fcd3db"/><path d="M160 520 Q180 640 158 780 M484 520 Q464 640 486 780" fill="none" stroke="#dd8497" stroke-width="7"/>
      <path d="M168 96 Q70 40 92 -34 Q200 -44 258 20 Z M476 96 Q574 40 552 -34 Q444 -44 386 20 Z" fill="#f4a3b3"/><path d="M178 74 Q112 34 120 -8 Q190 -8 230 28 Z M466 74 Q532 34 524 -8 Q454 -8 414 28 Z" fill="#fcb9c6"/>
      <path fill-rule="evenodd" d="M322 -24 Q506 -20 508 200 Q510 380 412 432 Q322 470 232 432 Q134 380 136 200 Q138 -20 322 -24 Z M322 160 Q212 160 212 262 Q212 384 322 388 Q432 384 432 262 Q432 160 322 160 Z" fill="#f4a3b3"/><path d="M322 160 Q212 160 212 262 Q212 384 322 388 Q432 384 432 262 Q432 160 322 160 Z" fill="none" stroke="#fcd3db" stroke-width="14"/>
      <circle cx="232" cy="70" r="19" fill="#fff"/><circle cx="236" cy="72" r="11" fill="#1b1e23"/><circle cx="412" cy="70" r="19" fill="#fff"/><circle cx="408" cy="72" r="11" fill="#1b1e23"/><ellipse cx="322" cy="98" rx="60" ry="43" fill="#ea8a9f"/><ellipse cx="322" cy="92" rx="54" ry="37" fill="#fcb9c6"/><path d="M304 80 V104 M340 80 V104" stroke="#8f4a5a" stroke-width="14" stroke-linecap="round"/>`
  }
};

const Pintas = {
  puestas: {},   // Qué pinta lleva cada muñeco. Lo llena pintar.js con lo guardado.
  probando: {},  // Lo que se está mirando sin comprar.
  conGafas: true, // Las gafitas del Sr. Bosch. Lo llena pintar.js con lo guardado.
  de(p) { return PINTAS[this.probando[p.id] ?? this.puestas[p.id]] || null; },
  // Devuelve el muñeco ya vestido, o el mismo si va con su ropa.
  vestir(p) {
    const x = this.de(p); if (!x) return p;
    const q = { ...p, prenda: null, rodillera: null, costura: null, codera: null, hombrera: null, ruedo: null, hebillas: null, cuello: null, ...x.ropa, encima: x.encima }; if (!p.busto) q.busto = null;
    if (p.ya) q.ya = { ...p.ya, ...x.ropa, busto: q.busto }; // Transformado sigue con la pinta puesta.
    q.cabeza = (d, viento, t) => { p.cabeza.call({ sinGorra: true, perro: p.perro }, d, viento, t); x.gorro(d, viento, t); };
    return q;
  },
  retrato(p) {
    const x = this.de(p), svg = dentro => `<svg viewBox="0 0 644 1528" aria-hidden="true">${dentro}</svg>`;
    return (x ? svg(x.retrato()) : "") + (p.gafas && this.conGafas ? svg(this.gafas(p.gafas)) : "");
  },
  // De frente, en las medidas de arte/bosch.png.
  gafas: color => `<g fill="#14171a" stroke="${color}" stroke-width="13"><circle cx="264" cy="186" r="41"/><circle cx="380" cy="186" r="41"/><path d="M304 178 Q322 164 340 178 M224 178 L204 170 M420 178 L440 170" fill="none" stroke-linecap="round"/></g><path d="M244 188 L262 164 M360 188 L378 164" stroke="#fff" stroke-opacity=".5" stroke-width="10" stroke-linecap="round"/>`
};
