/* GENTE: la fan que se monta de copiloto, Don Botella y el domiciliario. Aquí solo van los dibujos;
   cuándo salen y qué hacen está en enemigos.js. */

// La fan usa el mismo cuerpo de los pilotos, con su ropa y su pelo.
const FAN = {
  id: "fan", torso: "#ff4f93", brillo: "#d93275", brazo: "#ff4f93", antebrazo: "#e3a982", guante: "#e3a982", puno: "#ffe14d", franjas: ["#ffffff"], cinturon: "#1b1e23", busto: "#ff4f93",
  muslo: "#4f74a3", pierna: "#4f74a3", rayasPierna: [], tenis: "#ffffff", suela: "#ff4f93", cordones: "#ff4f93",
  cabeza(d, viento, t) {
    // Pelo negro largo y ondulado que vuela con la velocidad.
    const o = Math.sin(t * 10) * (8 + 16 * viento), x = 96 - 90 * viento, y = 420 - 190 * viento;
    d.curva(`M200 62 Q96 66 92 170 Q${70 - 40 * viento} ${270 - 60 * viento + o} ${x - 20} ${y - 40 + o} Q${x - 34} ${y + 10 - o} ${x} ${y + 24 + o} Q${x + 60} ${y + 10} ${x + 84} ${y - 40 + o} Q196 330 206 230 Z`, "#24161c");
    d.trazoLinea(`M128 150 Q${104 - 30 * viento} ${270 - 60 * viento} ${x + 14} ${y - 14 + o} M160 180 Q${146 - 20 * viento} ${290 - 50 * viento} ${x + 52} ${y - 18 + o}`, "#4a2f3b", 9);
    caraBase(d, { piel: "#e3a982", sombra: "#c4875f", oreja: "#d29670", iris: "#5a3417", ceja: "#24161c", sonrie: true });
    d.curva("M190 262 Q144 250 130 176 Q124 78 218 58 Q296 54 304 122 Q262 118 238 154 Q226 204 208 222 Q206 246 190 262 Z", "#24161c"); d.trazoLinea("M156 140 Q172 96 220 84", "#4a2f3b", 9);
    d.linea([[262, 166], [250, 158]], "#1b0f0a", 8); d.trazoLinea("M303 232 Q330 237 348 218", "#e0245e", 6); d.trazoLinea("M306 254 Q328 266 350 238", "#e0245e", 7);
    d.c.fillStyle = "rgba(240,90,110,.35)"; d.c.beginPath(); d.c.ellipse(286, 218, 17, 11, 0, 0, 7); d.c.fill();
    d.circulo(214, 272, 13, "#ffe14d"); d.circulo(214, 272, 7, "#e3a982");
    d.linea([[146, 116], [226, 66]], "#ff4f93", 18); // Balaca
  }
};

const Gente = {
  sombra(d, sim, p, ancho) { const c = d.c, giro = Math.atan2(sim.loma(p + .5) - sim.loma(p - .5), 1); c.fillStyle = "rgba(20,23,26,.45)"; c.beginPath(); c.ellipse(p, sim.loma(p) - .03, ancho, .07, giro, 0, 7); c.fill(); return giro; },
  como(d, quien, dibujar) { const antes = [d.personaje, d.beso]; d.personaje = quien; d.beso = false; dibujar(); [d.personaje, d.beso] = antes; },

  // Parada en la acera, saludando.
  esperando(d, e, sim) {
    const c = d.c, x = e.fan.x, t = d.tiempo, y = sim.altura(x) + Math.abs(Math.sin(t * 6)) * .07; this.sombra(d, sim, x, .4);
    c.save(); c.translate(x, y); c.scale(-1, 1);
    this.como(d, FAN, () => { d.linea([[-.06, .84], [-.16, .45], [-.2, .06]], "#3f5f88", .17); d.curva("M-.32 .13 L-.12 .13 Q-.04 .08 -.02 0 L-.32 0 Z", "#fff"); d.cuerpo([0, .92], [.02, 1.45], [.02, .04], [.36, 1.86 + Math.sin(t * 12) * .08], .02, 0); });
    c.restore(); e.globo(d, x, y + 2.55, "¡Llevame, parce!", 26);
  },
  // Sentada detrás del piloto. cadera y pie: los del piloto, en las medidas de la moto.
  copiloto(d, sube, cadera, hombro, pie, giro) {
    const c = d.c, f = Math.min(1, sube / .5), t = d.tiempo; c.save(); c.translate(.75 * (1 - f), .75 * Math.sin(Math.PI * f) - .3 * (1 - f));
    const q = [cadera[0] - .3, cadera[1] + .09], h = [q[0] + .12, q[1] + .52], mano = [cadera[0] + .1, cadera[1] + .2];
    this.como(d, FAN, () => d.cuerpo(q, h, [pie[0] - .2, pie[1] + .14], mano, giro + Math.sin(t * 5) * .03, 0)); c.restore();
    return f;
  },
  abrazo(d, cadera) { d.linea([[cadera[0] - .04, cadera[1] + .25], [cadera[0] + .16, cadera[1] + .2]], "#e3a982", .1); d.circulo(cadera[0] + .18, cadera[1] + .2, .06, "#e3a982"); }, // El brazo que rodea al piloto

  /* ---------- Don Botella: bravo porque no lo dejan dormir, en su carreta de reciclaje ---------- */
  donBotella(d, e, sim, x) {
    const c = d.c, t = d.tiempo, p = x + e.carreta, y = sim.altura(p) + Math.abs(Math.sin(t * 12)) * .03, giro = this.sombra(d, sim, p, 1.05), tira = e.brazoBotella;
    e.enCm(d, p, y, giro, () => {
      // Carga: cartones y botellas
      c.fillStyle = "#c79a62"; c.fillRect(8, -112, 40, 44); c.fillStyle = "#a87c48"; c.fillRect(44, -96, 34, 30); d.linea([[10, -98], [46, -98]], "#e8d3a8", 5);
      for (const [q, color] of [[54, "#4a9b57"], [66, "#8a5a24"]]) this.botella(d, q, -106, 0, color);
      d.linea([[-20, -66], [-14, -40]], "#4a4038", 16); d.linea([[0, -66], [4, -40]], "#5b4f45", 16);
      // Cuerpo con ruana
      d.curva("M-34 -66 Q-34 -112 -18 -126 Q-4 -134 12 -124 Q26 -108 24 -66 Z", "#8a4b3a"); d.linea([[-31, -84], [24, -84]], "#e8c05a", 6); d.linea([[-31, -74], [24, -74]], "#3f7f78", 5);
      d.linea([[8, -116], [22, -98], [14, -84]], "#74392b", 11);
      // Cabeza: barba larga, ceño bravo y gorro
      const k = -146; d.circulo(-4, k, 17, "#c98f68"); d.curva(`M-22 ${k - 2} Q-26 ${k + 32} -8 ${k + 40} Q12 ${k + 34} 14 ${k} Q4 ${k + 8} -6 ${k + 5} Q-16 ${k + 8} -22 ${k - 2} Z`, "#b9b3a8"); d.trazoLinea(`M-14 ${k + 14} Q-14 ${k + 26} -8 ${k + 32} M2 ${k + 12} Q4 ${k + 22} 0 ${k + 30}`, "#8f897d", 2.5);
      d.circulo(-15, k - 4, 5, "#fff"); d.circulo(-5, k - 4, 5.2, "#fff"); d.circulo(-16.5, k - 4, 2.3, "#1b1e23"); d.circulo(-7, k - 4, 2.3, "#1b1e23"); d.linea([[-22, k - 13], [-12, k - 9]], "#8f897d", 4); d.linea([[2, k - 14], [-8, k - 9]], "#8f897d", 4);
      d.circulo(-20, k + 2, 4.5, "#d9825f"); c.fillStyle = "#5a2420"; c.beginPath(); c.ellipse(-11, k + 11, 5, 3 + 1.5 * Math.sin(t * 16), 0, 0, 7); c.fill();
      d.curva(`M-22 ${k - 9} Q-22 ${k - 32} -2 ${k - 30} Q18 ${k - 28} 15 ${k - 6} Z`, "#3f7f78"); d.linea([[-22, k - 10], [15, k - 8]], "#2f5f5a", 7);
      // Brazo que tira
      const g = -.7 + 2.3 * tira, alza = [-16 - 36 * Math.sin(g), -114 - 36 * Math.cos(g)]; // De atrás de la cabeza hacia adelante
      d.linea([[-16, -114], alza], "#8a4b3a", 11); d.circulo(alza[0], alza[1], 6.5, "#c98f68"); if (tira < .55) this.botella(d, alza[0], alza[1] - 8, -.5, "#4a9b57");
      // Carreta
      d.curva("M-62 -68 L88 -68 L78 -34 L-52 -34 Z", "#9b6b3a"); d.linea([[-59, -56], [85, -56]], "#7d5229", 3); d.linea([[-55, -45], [81, -45]], "#7d5229", 3); d.linea([[84, -62], [122, -78]], "#7d5229", 7);
      for (const q of [-30, 56]) { d.circulo(q, -22, 22, "#14171a"); d.circulo(q, -22, 13, "#a3abaf"); for (let i = 0; i < 3; i++) { const a = t * -15 + i * 2.09; d.linea([[q, -22], [q + 12 * Math.cos(a), -22 - 12 * Math.sin(a)]], "#4a5259", 3); } }
    });
    const f = e.t - 1.3, cual = Math.floor(f / 1.9);
    if (f > 0 && f % 1.9 < 1.5) e.globo(d, p, y + 2.35, e.t > 9 ? "¡Se me acabaron!" : GRITOS_BOTELLA[cual % GRITOS_BOTELLA.length], 25);
  },
  botella(d, x, y, giro, color) { const c = d.c; c.save(); c.translate(x, y); c.rotate(giro); d.curva("M-6 12 L-6 -4 Q-6 -9 -2.5 -12 L-2.5 -21 L2.5 -21 L2.5 -12 Q6 -9 6 -4 L6 12 Z", color); c.fillStyle = "#f4f0d8"; c.fillRect(-6, -3, 12, 9); c.restore(); },
  // Las que van por el aire y los vidrios cuando se revientan.
  botellas(d, e, sim, x) {
    const c = d.c, meta = d.golpeEn || [x + 1.3, sim.loma(x) + 1.2];
    for (const b of e.enAire) {
      const sale = [x + e.carreta - .5, sim.loma(x + e.carreta) + 1.65], f = Math.min(1, b.f), p = [sale[0] + (meta[0] - sale[0]) * f, sale[1] + (meta[1] - sale[1]) * f + .75 * Math.sin(Math.PI * f)];
      if (b.f < 1) e.enCm(d, p[0], p[1], 0, () => this.botella(d, 0, 0, -f * 13, "#4a9b57"));
      else { const r = b.f - 1; for (let i = 0; i < 12; i++) { const a = i * .5236, v = 1.1 + (i % 3) * .5; c.save(); c.translate(meta[0] + Math.cos(a) * v * r, meta[1] + Math.sin(a) * v * r - 1.6 * r * r); c.rotate(a + r * 9); c.globalAlpha = Math.max(0, 1 - r); d.figura([[-.05, -.03], [.06, 0], [-.02, .06]], i % 3 ? "#5fbf70" : "#d9f5df"); c.restore(); } if (r < .3) e.enCm(d, meta[0], meta[1] + .1, -.15, () => { d.figura([...Array(16)].map((_, i) => { const a = i * Math.PI / 8, k = i % 2 ? 22 : 42; return [Math.cos(a) * k * 1.3, Math.sin(a) * k]; }), "#ffe14d"); e.texto(c, "¡TAS!", 0, 1, 22, "#1b1e23"); }); }
    }
  },

  /* ---------- El domiciliario: va tarde y pasa pitando ---------- */
  domiciliario(d, e, sim, x) {
    const c = d.c, t = d.tiempo, p = x + e.domi.x, y = sim.altura(p) + Math.abs(Math.sin(t * 17)) * .025, giro = this.sombra(d, sim, p, .95);
    for (let i = 0; i < 4; i++) d.linea([[p - 1.1 - i * .12, y + .35 + i * .33], [p - 1.7 - i * .1 - .2 * Math.sin(t * 20 + i), y + .35 + i * .33]], "rgba(255,255,255,.55)", .035); // Rayas de velocidad
    e.enCm(d, p, y, giro - .03, () => {
      for (const q of [-56, 58]) { d.circulo(q, -26, 26, "#14171a"); d.circulo(q, -26, 16, "#d2d9dc"); for (let i = 0; i < 4; i++) { const a = t * -17 + i * 1.571; d.linea([[q, -26], [q + 15 * Math.cos(a), -26 - 15 * Math.sin(a)]], "#6b757b", 2.5); } }
      d.linea([[58, -26], [40, -90]], "#a3abaf", 6); d.linea([[-56, -26], [-8, -36]], "#4a5259", 8); d.linea([[-16, -28], [-74, -36]], "#a3abaf", 7);
      d.curva("M-74 -64 L-14 -68 Q6 -90 36 -82 L42 -62 L16 -34 L-26 -34 Z", "#6b3fa0"); d.curva("M-70 -70 Q-40 -76 -10 -70 L-14 -62 L-70 -62 Z", "#1b1e23"); d.circulo(48, -80, 8, "#fff3cc"); d.linea([[40, -92], [28, -98]], "#1b1e23", 7);
      // Maletín de domicilios
      c.fillStyle = "#ffcf2e"; c.beginPath(); c.roundRect(-100, -146, 62, 66, 7); c.fill(); c.fillStyle = "#e0ac12"; c.fillRect(-100, -128, 62, 5); e.texto(c, "YA", -69, -110, 21, "#1b1e23"); e.texto(c, "VOY", -69, -92, 17, "#1b1e23");
      // Él, agachado
      d.linea([[-22, -76], [16, -60], [12, -34]], "#2b3036", 15); d.linea([[12, -32], [24, -31]], "#fff", 8);
      d.linea([[-22, -80], [0, -118]], "#ffcf2e", 27); d.linea([[-30, -92], [-8, -86]], "#6b3fa0", 6); d.linea([[2, -110], [20, -94], [32, -99]], "#ffcf2e", 10); d.circulo(33, -99, 6.5, "#1b1e23");
      const k = -142; d.circulo(10, k, 17, "#b97a50"); d.circulo(23, k + 4, 5, "#a56a42"); d.circulo(14, k - 3, 5.5, "#fff"); d.circulo(24, k - 3, 5, "#fff"); d.circulo(16, k - 3, 2.5, "#1b1e23"); d.circulo(25.5, k - 3, 2.5, "#1b1e23");
      d.curva(`M12 ${k + 8} Q20 ${k + 10} 27 ${k + 6} Q25 ${k + 17} 17 ${k + 16} Q12 ${k + 15} 12 ${k + 8} Z`, "#5a2420"); d.linea([[14, k + 9.5], [25, k + 8]], "#fff", 2.5);
      d.curva(`M-9 ${k + 8} Q-14 ${k - 30} 14 ${k - 28} Q34 ${k - 26} 32 ${k - 8} L10 ${k - 8} L6 ${k + 10} Z`, "#6b3fa0"); d.linea([[-6, k - 14], [30, k - 14]], "#ffcf2e", 5); d.linea([[10, k + 6], [14, k + 16]], "#1b1e23", 3);
    });
    if (e.domi.t > .5) e.globo(d, Math.max(p, x - 3) + .2, y + 2.7, GRITOS_DOMI[e.domi.frase % GRITOS_DOMI.length], 27);
  }
};
