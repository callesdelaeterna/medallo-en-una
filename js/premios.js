/* PREMIOS: la admiradora de la moto roja. Sale al aguantar "premioBeso" segundos en una rueda.
   La lógica está en enemigos.js (pasoBeso); aquí solo está el dibujo.
   En centímetros, con la "y" hacia abajo, como los otros dibujos. */

const ROJO = "#d8232f", ROJO_OSCURO = "#9c1420", LABIOS = "#e0162b";

const Premios = {
  // Unos labios marcados. Sirven para el beso que vuela y para la marca en el cachete.
  labios(d, x, y, z, giro = 0, color = LABIOS) {
    const c = d.c; c.save(); c.translate(x, y); c.rotate(giro); c.scale(z, z);
    d.curva("M-20 0 Q-10 -13 -4 -10 Q0 -7 4 -10 Q10 -13 20 0 Q10 -3 0 -2 Q-10 -3 -20 0 Z", color); d.curva("M-20 1 Q-10 1 0 2 Q10 1 20 1 Q10 15 0 14 Q-10 15 -20 1 Z", color);
    c.restore();
  },
  corazon(d, x, y, z, color, giro = 0) {
    const c = d.c; c.save(); c.translate(x, y); c.rotate(giro); c.scale(z, z); d.curva("M0 12 Q-18 -2 -12 -11 Q-5 -17 0 -7 Q5 -17 12 -11 Q18 -2 0 12 Z", color); c.restore();
  },

  admiradora(d, e, sim, x) {
    const c = d.c, a = e.admiradora, t = d.tiempo, p = x + a.x, y = sim.altura(p);
    const giro = Math.atan2(sim.loma(p + .5) - sim.loma(p - .5), 1);
    c.fillStyle = "rgba(20,23,26,.45)"; c.beginPath(); c.ellipse(p, sim.loma(p) - .03, 1.05, .07, giro, 0, 7); c.fill();
    c.save(); c.translate(p - .66, y + .3); c.rotate(giro + a.rueda); c.translate(.66, -.3); c.scale(.0108, -.0108);
    this.motoRoja(d, t); this.ella(d, t, a);
    c.restore();
    if (e.t > 1.7 && e.t < 3) e.globo(d, p, y + 2.35, "¡Qué rueda, mi amor!", 26);
    else if (e.t > 4.5 && e.t < 6.4) e.globo(d, p, y + 2.35, "¡Así me gustan!", 26);
    // El beso vuela de su mano al cachete del piloto, dejando corazones.
    const cara = d.cabezaMundo || [x + .3, y + 1.7], sale = [p - .55, y + 1.55], f = e.vuelo;
    if (f > 0 && f < 1) {
      const lugar = q => [sale[0] + (cara[0] - sale[0]) * q, sale[1] + (cara[1] - sale[1]) * q + .5 * Math.sin(Math.PI * q)];
      e.enCm(d, 0, 0, 0, () => {
        for (let i = 1; i < 6; i++) { const q = f - i * .09; if (q > 0) { const [u, v] = lugar(q); this.corazon(d, u * 100, -v * 100 + Math.sin(t * 9 + i) * 7, 1 - i * .13, i % 2 ? "#ff6f8d" : LABIOS, Math.sin(t * 6 + i) * .3); } }
        const [u, v] = lugar(f); this.labios(d, u * 100, -v * 100, 1.15 + .15 * Math.sin(t * 14), -.12);
      });
    }
    // Estallido de corazones al llegar.
    const b = e.t - e.llega; if (b > 0 && b < 1.5) e.enCm(d, cara[0], cara[1], 0, () => { c.globalAlpha = Math.max(0, 1 - b / 1.5); for (let i = 0; i < 11; i++) { const g = i * .571 + .2, r = 110 * (1 - Math.exp(-b * 3)); this.corazon(d, Math.cos(g) * r, Math.sin(g) * r * .8 - b * 32, .7 + (i % 3) * .3, i % 2 ? "#ff6f8d" : LABIOS, Math.sin(g + t * 3) * .3); } c.globalAlpha = 1; });
  },

  motoRoja(d, t) {
    for (const q of [-66, 66]) { d.circulo(q, -31, 31, "#14171a"); d.circulo(q, -31, 21, ROJO); d.circulo(q, -31, 17.5, "#23282d"); for (let i = 0; i < 5; i++) { const g = t * -15 + i * 1.257; d.linea([[q, -31], [q + 18 * Math.cos(g), -31 - 18 * Math.sin(g)]], "#a3abaf", 4); } d.circulo(q, -31, 5, "#14171a"); }
    d.linea([[66, -31], [42, -92]], "#c79a3a", 8); d.linea([[-66, -31], [-14, -40]], "#a3abaf", 9);
    d.linea([[-20, -26], [-58, -40], [-86, -52]], "#7d868b", 10); d.circulo(-87, -52, 6, "#2b3036");                                   // Mofle
    d.curva("M-22 -62 L26 -62 L34 -26 Q8 -14 -20 -24 Z", "#2b3036");
    d.curva("M-98 -98 L-46 -84 L-14 -76 L-24 -58 L-54 -66 Z", ROJO); d.curva("M-98 -98 L-46 -84 L-50 -78 L-88 -92 Z", ROJO_OSCURO); d.linea([[-96, -95], [-88, -92]], "#ff8a7a", 5);
    d.curva("M-56 -86 Q-34 -80 -10 -80 L-14 -72 Q-36 -72 -56 -80 Z", "#14171a");
    d.curva("M-16 -78 Q0 -104 26 -98 L46 -92 L30 -70 L-14 -66 Z", ROJO); d.curva("M-8 -82 Q4 -96 24 -92 L16 -86 Q4 -86 -8 -82 Z", "#f2606a");
    d.curva("M24 -98 L48 -104 Q74 -94 80 -78 L62 -66 L46 -30 Q24 -16 -4 -24 L8 -48 L30 -66 Z", ROJO); d.curva("M46 -30 Q24 -16 -4 -24 L2 -36 Q28 -30 52 -48 Z", ROJO_OSCURO);
    d.curva("M20 -62 L56 -72 L50 -58 L14 -48 Z", "#fff"); d.curva("M62 -86 L79 -80 L68 -73 Z", "#fff3cc");
    d.curva("M42 -102 Q50 -122 60 -124 Q66 -108 74 -90 Q58 -100 42 -102 Z", "rgba(150,210,225,.75)"); d.linea([[34, -98], [24, -104]], "#14171a", 7);
  },

  // Traje de cuero cerrado, botas, pelo largo al viento, labios rojos y picada de ojo.
  ella(d, t, a) {
    const c = d.c, o = Math.sin(t * 10) * 7, u = Math.sin(t * 10 - 1) * 9, pelo = "#2a1210", brillo = "#6b2f24";
    d.curva(`M4 -190 Q-34 -196 -52 -172 Q-74 ${-156 + o} -112 ${-166 + u} Q-92 ${-146 + o} -118 ${-134 + u} Q-84 ${-124 + o} -58 -134 Q-34 -118 -10 -128 Z`, pelo);
    d.trazoLinea(`M-14 -178 Q-50 -166 -92 ${-154 + u}`, brillo, 4); d.trazoLinea(`M-16 -160 Q-54 -144 -96 ${-138 + u}`, brillo, 4);
    // Pierna y bota
    d.linea([[-38, -88], [6, -72]], "#1b1e23", 25); d.linea([[6, -72], [-12, -36]], "#1b1e23", 18); d.linea([[-34, -94], [4, -80]], ROJO, 5); d.curva("M-22 -48 L-2 -44 L-4 -34 L16 -28 L16 -22 L-14 -24 L-16 -16 L-21 -16 Z", ROJO_OSCURO);
    // Cuerpo: chaqueta roja con cremallera
    d.curva("M-56 -90 Q-60 -110 -36 -114 Q-25 -122 -22 -140 Q-6 -150 10 -140 Q26 -128 14 -114 Q-6 -106 -18 -82 Q-40 -76 -56 -90 Z", ROJO); d.curva("M-54 -92 Q-56 -108 -36 -116 Q-26 -124 -22 -140 L-14 -143 Q-16 -120 -32 -108 Q-42 -98 -38 -82 Z", "#1b1e23");
    d.trazoLinea("M4 -139 Q6 -122 -8 -108 L-20 -92", "#e8e8e4", 2.5); d.linea([[-46, -86], [-22, -82]], "#1b1e23", 7);
    d.linea([[4, -132], [24, -114], [31, -104]], "#1b1e23", 12); d.circulo(31, -104, 7, ROJO);
    // Cuello y cabeza, volteada a mirarte
    d.linea([[-5, -140], [-5, -150]], "#c98a62", 13); d.curva("M-16 -145 Q-5 -136 8 -145 L8 -138 Q-4 -130 -16 -138 Z", "#1b1e23");
    c.save(); c.translate(-6, -168); c.rotate(-.1 + Math.sin(t * 3) * .04);
    d.curva("M-19 -10 Q-19 -24 0 -25 Q19 -24 19 -10 Q19 10 9 18 Q0 25 -9 18 Q-19 10 -19 -10 Z", "#e0a37c"); d.curva("M10 -24 Q19 -20 19 -10 Q19 10 9 18 L2 21 Q14 6 12 -10 Z", "rgba(120,50,20,.16)");
    d.circulo(-19, 6, 3.5, "#e8c05a"); d.circulo(19, 6, 3.5, "#e8c05a");
    d.linea([[-13, -10], [-8, -13], [-3, -11]], pelo, 2.6); d.linea([[4, -11], [9, -13], [14, -10]], pelo, 2.6);
    c.fillStyle = "#fff"; c.beginPath(); c.ellipse(-8, -4, 5, 4, 0, 0, 7); c.fill(); d.circulo(-9.5, -4, 3, "#3f7a4a"); d.circulo(-10, -5, 1, "#fff"); d.trazoLinea("M-14 -5 Q-8 -11 -2 -5 M-14 -5 L-18 -8", "#1b0f0a", 2.4);
    if (a.guino) d.trazoLinea("M4 -4 Q9 0 14 -4 M14 -4 L18 -7", "#1b0f0a", 2.6);
    else { c.fillStyle = "#fff"; c.beginPath(); c.ellipse(9, -4, 5, 4, 0, 0, 7); c.fill(); d.circulo(7.5, -4, 3, "#3f7a4a"); d.circulo(7, -5, 1, "#fff"); d.trazoLinea("M3 -5 Q9 -11 14 -5 M14 -5 L18 -8", "#1b0f0a", 2.4); }
    d.trazoLinea("M0 -2 L-2 5 L1 6", "#b9764d", 1.8); d.circulo(8, 8, 1.1, "#4a2413");
    if (a.pico) this.labios(d, 0, 12, .3); else d.curva("M-8 10 Q-3 8 0 9.5 Q3 8 9 9 Q7 17 0 17 Q-6 16 -8 10 Z", LABIOS), d.curva("M-5.5 11 Q0 12 6.5 10.5 Q4 13.5 0 13.5 Q-4 13 -5.5 11 Z", "#fff");
    d.curva("M-20 2 Q-26 -28 0 -30 Q26 -28 20 4 Q18 -14 4 -20 Q-12 -18 -20 2 Z", pelo); d.trazoLinea("M-14 -20 Q-4 -28 8 -25", brillo, 2.5);
    c.restore();
    // La mano que manda el beso: de la boca hacia ti.
    const m = a.mano, mano = [-30 + 20 * m - 22 * a.lanza, -122 - 27 * m + 6 * a.lanza];
    if (m > .02) { d.linea([[-14, -132], [-30 - 8 * a.lanza, -124 - 4 * m], mano], ROJO, 10); d.circulo(mano[0], mano[1], 6.5, "#1b1e23"); d.linea([mano, [mano[0] - 3, mano[1] - 10]], "#1b1e23", 5); d.linea([mano, [mano[0] - 8, mano[1] - 8]], "#1b1e23", 4.5); }
    else { d.linea([[-14, -132], [-34, -112], [-42, -92]], ROJO, 11); d.circulo(-42, -91, 6.5, "#1b1e23"); }
  }
};
