/* LA VIEJITA: sale de la tienda De Una con su bolsa roja y cruza la calle.
   Un toque de FRENO y le da tiempo de saltar a la acera. Si no, la moto se la lleva y se acaba la partida.
   Es de caricatura: vuela, cae sentada y queda brava, sin heridas. Valores en ajustes.js. */

const SALTA = .62, ALCANZA = .2, CANSA = 7; // Segundos: lo que dura el salto, lo mínimo para librarse, y lo que espera antes de devolverse sola.
const ACERA = .27, MITAD = -.04;            // Metros: qué tan arriba se dibuja en la acera y en la mitad de la calle.

const Viejita = {
  proxima(a, parte = 1) { return a.viejitaCada ? a.viejitaCada * parte * (.7 + Math.random() * .6) : Infinity; },

  // La lógica. e: los Enemigos. Devuelve una frase cuando pasa algo.
  paso(e, dt, sim) {
    const v = e.vieja, a = e.a, frente = sim.delantera.getPosition().x + sim.m.radioLlanta, rapidez = Math.max(0, sim.velocidad);
    if (!v) {
      if (sim.caido || rapidez < 8) return;
      e.faltaVieja -= dt;
      if (e.faltaVieja > 0 || e.tipo || e.domi || e.enAire.length || e.fan?.sube === 0) return;
      // Sale por la puerta de la tienda que siga, lejos de los policías acostados.
      let x = frente + Math.max(20, rapidez * (a.viejitaAviso + .3));
      for (let i = 0; i < 5; i++) { x = e.puerta ? e.puerta(x) : x; if (!sim.reductores(x - 14, x + 5).length) break; x += 5; }
      e.vieja = { x, t: 0, avisada: false, frena: 0, salta: 0, golpe: 0, cuenta: false }; return;
    }
    const lejos = v.x - .2 - frente;
    if (v.golpe) { v.golpe += dt; this.parar(sim, 1 - 2.2 * dt); return; }
    if (!v.avisada) { if (lejos > Math.max(9, rapidez * a.viejitaAviso)) return; v.avisada = true; }
    v.t += dt;
    if (!v.salta) {
      if (!sim.caido) v.frena += sim.freno * dt;
      if (v.frena >= a.viejitaFreno || sim.caido || v.t > CANSA || (lejos < 6 && rapidez < 4)) v.salta = .001;
    } else v.salta += dt;
    if (lejos <= 0 && v.salta < ALCANZA && !sim.caido) return this.golpe(e, sim);
    if (v.salta >= ALCANZA && !v.cuenta && !sim.caido) { v.cuenta = true; e.viejitas++; return "¡Salvaste a la viejita!"; }
    if (lejos < -12) { e.vieja = null; e.faltaVieja = this.proxima(a); }
  },
  golpe(e, sim) {
    e.vieja.golpe = .001; e.vieja.salta = 0; e.atropello = true; sim.caido = true;
    // La moto queda casi quieta y clavada de adelante.
    this.parar(sim, .16); sim.chasis.setAngularVelocity(-4.2);
  },
  parar(sim, parte) { for (const c of [sim.chasis, sim.trasera, sim.delantera]) { const v = c.getLinearVelocity(); c.setLinearVelocity({ x: v.x * parte, y: v.y }); } },

  /* ---------- Dibujo: en metros, con la "y" hacia arriba ---------- */
  dibujar(d, e, sim) {
    const v = e.vieja, x = v.x, y = sim.altura(x), t = d.tiempo; let px = x, alto = 0, pose = "camina", giro = 0, piso;
    const cruza = ACERA + (MITAD - ACERA) * suave(v.t / 1.5); // Sale de la acera y llega a la mitad de la calle.
    if (v.golpe) {
      const f = Math.min(1, v.golpe / 1.05); px = x + 4.4 * f; piso = MITAD + (ACERA - MITAD) * f; alto = 1.75 * Math.sin(Math.PI * f); giro = f < 1 ? -f * 12.57 : 0; pose = f < 1 ? "susto" : "sentada";
    } else if (v.salta) {
      const f = Math.min(1, v.salta / SALTA); piso = cruza + (ACERA + .02 - cruza) * f; alto = .85 * Math.sin(Math.PI * f); giro = .25 * Math.sin(Math.PI * 2 * f); pose = f < 1 ? "susto" : "bendice";
    } else piso = v.avisada ? cruza : ACERA;
    const c = d.c, s = 1 - .3 * Math.min(1, alto); c.fillStyle = "rgba(20,23,26,.4)"; c.beginPath(); c.ellipse(px, y + piso - .01, .36 * s, .06 * s, 0, 0, 7); c.fill();
    if (v.golpe) this.mercado(d, e, x, y, v.golpe);
    const z = 1.12, base = pose === "sentada" ? .02 : 0;
    e.enCm(d, px, y + piso + alto + base, 0, c => { c.scale(z, z); if (giro) { c.translate(0, -70); c.rotate(giro); c.translate(0, 70); } this.figura(d, e, pose, t, !v.golpe); });
    if (v.golpe > 1.05) { for (let i = 0; i < 4; i++) { const a = t * 5 + i * 1.571; e.enCm(d, px + Math.cos(a) * .34, y + piso + 1.36 + Math.sin(a) * .07, 0, () => d.figura([...Array(10)].map((_, k) => { const q = k * Math.PI / 5 - 1.571, r = k % 2 ? 4 : 9; return [Math.cos(q) * r, Math.sin(q) * r]; }), "#ffe14d")); } e.globo(d, px, y + 2.1, "¡ATARBÁN!", 30); }
    else if (v.salta && !v.golpe) e.globo(d, px + .1, y + piso + alto + 1.95, v.salta < SALTA + .15 ? "¡Ay, jueputa!" : "¡Dios lo bendiga, mijo!", 26);
  },

  // El mercado que vuela cuando la estrellan.
  mercado(d, e, x, y, t) {
    if (t > 1.7) return;
    const cosas = [["pan", 1.2, 4.6], ["huevo", 2.1, 4], ["papa", 3, 3.4], ["huevo", .3, 4.9], ["cebolla", 3.9, 4.3], ["papa", -.6, 3.8], ["bolsa", 2.6, 5.4]];
    cosas.forEach(([que, vx, vy], i) => {
      const py = Math.max(.08, .7 + vy * t - 4.9 * t * t), quieto = py <= .08;
      e.enCm(d, x + vx * Math.min(t, (vy + Math.sqrt(vy * vy + 12)) / 9.8), y + py, 0, c => {
        if (quieto && que === "huevo") { c.fillStyle = "#fff"; c.beginPath(); c.ellipse(0, 6, 15, 5, 0, 0, 7); c.fill(); return d.circulo(0, 4, 5, "#f5b91f"); }
        c.rotate(quieto ? i : t * (6 + i)); this.producto(d, que);
      });
    });
  },
  producto(d, que) {
    if (que === "pan") { d.linea([[-16, 0], [16, 0]], "#d99a4e", 11); for (const x of [-9, 0, 9]) d.linea([[x - 2, -4], [x + 3, 3]], "#f0c98a", 3); }
    else if (que === "huevo") { d.c.fillStyle = "#f3dcc0"; d.c.beginPath(); d.c.ellipse(0, 0, 6, 8, 0, 0, 7); d.c.fill(); }
    else if (que === "papa") d.circulo(0, 0, 8, "#b98a4f");
    else if (que === "cebolla") { d.linea([[-14, 0], [2, 0]], "#f4f4e8", 6); d.linea([[2, 0], [18, -4]], "#5aa84a", 6); }
    else this.bolsa(d, 0, -14);
  },
  bolsa(d, x, y) { // x, y: de dónde se agarra.
    const c = d.c; c.save(); c.translate(x, y);
    d.linea([[-7, 14], [0, 0], [7, 14]], "#b3201a", 3.5); d.figura([[-15, 12], [15, 12], [18, 46], [-18, 46]], "#e6372e"); d.figura([[9, 12], [15, 12], [18, 46], [11, 46]], "#b3201a");
    c.fillStyle = "#fff"; c.font = "900 11px Lexend, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("DE", -2, 24); c.fillText("UNA", -2, 35); c.restore();
  },

  // Medidas en centímetros, con la "y" hacia abajo y los pies en 0.
  figura(d, e, pose, t, conBolsa) {
    const c = d.c, PIEL = "#e0ac86", susto = pose === "susto", sentada = pose === "sentada", pasoA = pose === "camina" ? Math.sin(t * 7) * 4 : 0;
    c.save(); if (pose === "camina") c.rotate(Math.sin(t * 7) * .035); if (sentada) c.translate(0, 26);
    // Piernas y chanclas
    if (sentada) for (const s of [-1, 1]) { d.linea([[s * 9, -34], [s * 30, -28]], "#cfa98c", 9); d.linea([[s * 33, -36], [s * 34, -25]], "#ff7fb0", 9); }
    else for (const [s, p] of [[-1, pasoA], [1, -pasoA]]) { const abre = susto ? s * 13 : 0; d.linea([[s * 9, -34], [s * 9 + abre, -6 + Math.min(0, p)]], "#cfa98c", 9); d.linea([[s * 8 + abre, -3 + Math.min(0, p)], [s * 14 + abre, -3 + Math.min(0, p)]], "#ff7fb0", 8); }
    // Vestido de flores y pañolón
    d.curva("M-25 -26 Q-29 -68 -17 -94 Q0 -102 17 -94 Q29 -68 25 -26 Q0 -20 -25 -26 Z", "#4c7fc4"); d.curva("M12 -96 Q29 -68 25 -26 L14 -24 Q18 -64 12 -96 Z", "#3a659e");
    for (const [x, y, q] of [[-15, -36, "#ffe14d"], [2, -32, "#fff"], [-6, -46, "#ff9ac0"], [14, -42, "#ffe14d"]]) d.circulo(x, y, 3.4, q);
    d.curva("M-26 -64 Q-27 -94 0 -100 Q27 -94 26 -64 Q10 -52 0 -56 Q-10 -52 -26 -64 Z", "#8a4fae"); d.trazoLinea("M-25 -65 Q-10 -53 0 -57 Q10 -53 25 -65", "#c79be0", 4); d.circulo(0, -84, 4, "#ffe14d");
    // Brazos: bastón a un lado y la bolsa roja al otro
    const brazo = (s, codo, mano) => { d.linea([[s * 20, -84], codo, mano], "#8a4fae", 10); d.circulo(mano[0], mano[1], 5.5, PIEL); };
    if (susto) { brazo(-1, [-32, -98], [-34, -120]); brazo(1, [32, -98], [35, -120]); d.linea([[-58, -132], [-28, -146]], "#7d5229", 5); if (conBolsa) { c.save(); c.translate(36, -122); c.rotate(2.5 + Math.sin(t * 20) * .2); this.bolsa(d, 0, 0); c.restore(); } }
    else if (sentada) { brazo(-1, [-32, -68], [-30, -48]); brazo(1, [34, -100 + 4 * Math.sin(t * 16)], [30 + 5 * Math.sin(t * 16), -126]); d.linea([[30 + 5 * Math.sin(t * 16), -126], [54 + 9 * Math.sin(t * 16), -152]], "#7d5229", 5); }
    else {
      const baston = -34 + pasoA; d.linea([[baston, -62], [baston - 2, -1]], "#7d5229", 5); d.trazoLinea(`M-34 -60 Q-34 -72 -44 -70`, "#7d5229", 5);
      brazo(-1, [-31, -74], [-33, -62]);
      if (pose === "bendice") { brazo(1, [34, -90], [30, -112]); c.save(); c.translate(-30, -60); this.bolsa(d, 0, 0); c.restore(); }
      else { d.linea([[26, -48], [22, -68]], "#d99a4e", 8); d.linea([[36, -48], [42, -72]], "#5aa84a", 5); this.bolsa(d, 31, -62); brazo(1, [31, -76], [31, -62]); }
    }
    // Cabeza: moña canosa, gafas gruesas y cachetes
    const k = -117; d.circulo(0, k - 25, 10, "#cfcac2"); d.circulo(0, k, 20, "#dedad3"); d.circulo(0, k + 3, 17.5, PIEL); d.curva(`M-19 ${k + 2} Q-20 ${k - 20} 0 ${k - 20} Q20 ${k - 20} 19 ${k + 2} Q12 ${k - 10} 0 ${k - 10} Q-12 ${k - 10} -19 ${k + 2} Z`, "#dedad3");
    for (const s of [-1, 1]) {
      d.circulo(s * 8, k + 2, 8, "#5b3a6b"); d.circulo(s * 8, k + 2, 6.4, "#fff"); d.circulo(s * 8 - (susto ? 1.5 : 0), k + (susto || sentada ? 2 : 3.5), susto ? 2 : 2.6, "#1b1e23"); d.circulo(s * 12, k + 12, 3.4, "#ee9a8d"); d.circulo(s * 18.5, k + 9, 2.4, "#ffe14d");
      if (sentada) d.linea([[s * 14, k - 11], [s * 4, k - 6]], "#a39c90", 3.5);
    }
    d.circulo(0, k + 8, 3, "#cf9069");
    if (susto || sentada) { c.fillStyle = "#6b2420"; c.beginPath(); c.ellipse(0, k + 15, 5.5, susto ? 5.5 : 3 + 1.5 * Math.sin(t * 18), 0, 0, 7); c.fill(); }
    else d.trazoLinea(`M-5 ${k + 13} Q0 ${k + 17} 5 ${k + 13}`, "#8a3d33", 2.6);
    c.restore();
  },

  // Aviso en el borde derecho mientras todavía no cabe en la pantalla. En pixeles.
  aviso(c, e, d, sim, ancho, alto, tiempo) {
    const v = e.vieja; if (!v?.avisada || v.salta || v.golpe) return;
    const borde = sim.chasis.getPosition().x + ancho * (1 - d.ancla) / d.escala; if (v.x < borde - .3) return;
    const r = alto * .075 * (1 + .1 * Math.sin(tiempo * 14)), x = ancho - alto * .16, y = alto * .56, antes = d.c;
    c.fillStyle = "#e6372e"; c.beginPath(); c.arc(x, y, r * 1.14, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.fillStyle = "#e6372e"; c.beginPath(); c.moveTo(x + r * 1.5, y); c.lineTo(x + r * 1.05, y - r * .4); c.lineTo(x + r * 1.05, y + r * .4); c.fill();
    c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.translate(x, y); c.scale(r / 30, r / 30); c.translate(0, 121); this.figura(d, e, "camina", 0, true); c.restore(); d.c = antes;
  }
};

if (typeof module !== "undefined") module.exports = { Viejita };
