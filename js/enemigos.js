/* ENEMIGOS: el helicóptero de la aguapanela y la patrulla de los tombos. Son de caricatura.
   Se turnan, salen por poquito tiempo y nunca al mismo tiempo.
   paso() es la lógica (no dibuja nada) y devuelve una frase cuando pasa algo. */

const LEJOS = 3.6, ATRAPA = 1.75; // Metros entre la patrulla y la moto: persiguiendo, y cuando la alcanza.

class Enemigos {
  constructor(ajustes) { this.a = ajustes; this.reiniciar(); }

  reiniciar() {
    this.tipo = null; this.t = 0; this.turno = 0;
    this.falta = this.a.primerEnemigo;
    this.distancia = 12; this.detenido = false; this.volados = 0;
    this.gotas = []; this.tiradas = 0; this.seVa = 0;
  }

  // La patrulla está persiguiendo de verdad (ya pasó el aviso y todavía no se rinde).
  get persigue() { return this.tipo === "patrulla" && this.t > 2.4 && !this.seVa; }

  get aviso() {
    if (this.detenido) return "";
    if (this.tipo === "helicoptero" && this.t < 5.2) return "¡Ojo, viene aguapanela!";
    if (this.tipo === "patrulla" && !this.seVa) return this.t < 2.4 ? "¡Vienen los tombos! Levantala ya" : "¡No bajés la rueda!";
    return "";
  }

  paso(dt, sim) {
    if (this.detenido) { this.t += dt; this.distancia = Math.max(1.35, this.distancia - dt); return; }
    if (!this.tipo) {
      // Solo corre el reloj cuando la moto va andando.
      if (!this.a.enemigos || sim.caido || sim.velocidad < 6) return;
      if ((this.falta -= dt) > 0) return;
      this.tipo = this.turno++ % 2 ? "patrulla" : "helicoptero";
      this.t = 0; this.tiradas = 0; this.seVa = 0; this.distancia = 12;
      return;
    }
    this.t += dt;
    return this.tipo === "helicoptero" ? this.pasoHelicoptero(dt, sim) : this.pasoPatrulla(dt, sim);
  }

  irse() { this.tipo = null; this.gotas = []; this.falta = this.a.entreEnemigos; }

  /* ---------- Helicóptero: entra, vacía la olla dos veces y se va ---------- */
  // Dónde va, en metros respecto a la moto.
  get helicoptero() {
    const t = this.t, suave = f => { f = Math.min(1, Math.max(0, f)); return f * f * (3 - 2 * f); };
    return { x: -9 + 14.3 * suave(t / 1.8) + 12 * suave((t - 5.6) / 1.6), y: 2.95 + .12 * Math.sin(t * 3.1) + 2.5 * suave((t - 5.8) / 1.6), olla: Math.max(this.volteo(2.6), this.volteo(4.4)) };
  }
  // 0 = olla derecha, 1 = volteada. Empieza a voltearse antes de regar, para que se alcance a ver.
  volteo(cuando) { const f = this.t - cuando; return f < -.7 || f > .7 ? 0 : f < 0 ? (f + .7) / .7 : f < .4 ? 1 : (.7 - f) / .3; }

  pasoHelicoptero(dt, sim) {
    const x = sim.chasis.getPosition().x;
    if (this.tiradas < 2 && this.t > [2.6, 4.4][this.tiradas] && !sim.caido) { this.tiradas++; this.gotas.push({ f: 0, dx: this.helicoptero.x + .95 }); }
    for (const g of this.gotas) if (g.f < 1 && (g.f += dt / .55) >= 1) sim.charcos.push({ x: x + g.dx, medio: 1.1, pisado: false });
    this.gotas = this.gotas.filter(g => g.f < 1);
    if (this.t > 7.4) { this.irse(); return sim.caido ? "" : "¡Se les acabó la aguapanela!"; }
  }

  /* ---------- Patrulla: si bajas la rueda se acerca; en una rueda no te alcanza ---------- */
  pasoPatrulla(dt, sim) {
    if (this.seVa) { this.seVa += dt; this.distancia += dt * 7 * this.seVa; if (this.seVa > 1.8) this.irse(); return; }
    if (this.t < 2.4) { this.distancia = 12 - (12 - LEJOS) * Math.max(0, (this.t - .8) / 1.6); return; }
    const enUna = sim.tiempoRueda > 0 || sim.tiempoStoppie > 0;
    this.distancia = enUna ? Math.min(LEJOS, this.distancia + dt * .9) : this.distancia - dt * (LEJOS - ATRAPA) / this.a.patrullaPaciencia;
    if (sim.caido || this.distancia <= ATRAPA) { this.detenido = true; this.t = 0; return sim.caido ? "" : "¡Quieto ahí, papeles!"; }
    if (this.t > 2.4 + this.a.patrullaDura) { this.seVa = .01; this.volados++; return "¡Los dejaste viendo un chispero!"; }
  }

  /* ======================= DIBUJO =======================
     d: el Dibujo, en metros con la "y" hacia arriba. x: dónde va la moto. */
  dibujarAtras(d, sim, x) {
    for (const q of sim.charcos) if (Math.abs(q.x - x) < 25) this.charco(d, q.x, sim.loma(q.x));
    if (this.tipo === "patrulla") { const p = x - this.distancia; this.patrulla(d, p, sim); }
  }
  dibujarAdelante(d, sim, x) {
    if (this.tipo !== "helicoptero") return;
    const h = this.helicoptero, y = sim.loma(x);
    for (const g of this.gotas) {
      const gx = x + g.dx, alto = y + 2.5 * (1 - g.f * g.f);
      for (let i = 0; i < 5; i++) d.circulo(gx + Math.sin(i * 2.4) * .09, alto + i * .13 * (1 - g.f), .13 - i * .017, i % 2 ? "#c9802f" : "#a85f1c");
    }
    this.nave(d, x + h.x, y + h.y, h.olla);
  }

  // Trabaja en centímetros, con la "y" hacia abajo, como los otros dibujos.
  enCm(d, x, y, giro, dibujar) { const c = d.c; c.save(); c.translate(x, y); c.rotate(giro); c.scale(.01, -.01); dibujar(c); c.restore(); }
  texto(c, t, x, y, tam, color) { c.fillStyle = color; c.font = `900 ${tam}px Lexend, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, x, y); }

  charco(d, x, y) {
    const c = d.c, forma = (w, h, color, dx = 0, dy = 0) => { c.fillStyle = color; c.beginPath(); c.ellipse(x + dx, y - .13 + dy, w, h, 0, 0, 7); c.fill(); };
    forma(1.15, .15, "#8a4b14"); forma(1.05, .12, "#b86f24"); forma(.3, .03, "rgba(255,235,190,.75)", -.4, .05);
    forma(.12, .05, "#9CC634", .45, .02); forma(.08, .03, "#e4f2b8", .45, .02); // Con su rodaja de limón.
  }

  // Cabeza de tombo: cachetón, ojos saltones, bigotón y gorra.
  cabeza(d, x, y, z, piel = "#d39a70") {
    const c = d.c, mira = Math.sin(d.tiempo * 5) * 1.5; c.save(); c.translate(x, y); c.scale(z, z);
    d.circulo(0, 0, 17, piel); d.circulo(14, 3, 5, "#c98560");
    d.circulo(5, -5, 6, "#fff"); d.circulo(15, -5, 5.5, "#fff"); d.circulo(7 + mira, -5, 2.6, "#1b1e23"); d.circulo(16.5 + mira, -5, 2.6, "#1b1e23");
    d.curva("M2 7 Q10 0 14 5 Q20 0 26 8 Q18 13 13 9 Q8 14 2 7 Z", "#2b1a10");
    d.curva("M-18 -7 Q-18 -26 2 -26 Q18 -25 18 -11 Z", "#24479a"); d.curva("M8 -13 L30 -10 Q30 -6 20 -7 L6 -8 Z", "#152c63"); d.circulo(9, -18, 3.5, "#f5c928");
    c.restore();
  }

  sirena(d, x, y, z = 1) {
    const roja = Math.floor(d.tiempo * 7) % 2, c = d.c, color = roja ? "230,55,46" : "0,147,255";
    d.circulo(x, y, 21 * z, `rgba(${color},.28)`); c.fillStyle = `rgb(${color})`; c.beginPath(); c.arc(x, y + 5 * z, 8 * z, Math.PI, 0); c.fill();
    c.fillStyle = "#1b1e23"; c.fillRect(x - 10 * z, y + 5 * z, 20 * z, 4 * z);
  }

  nave(d, x, y, olla) {
    this.enCm(d, x, y, -.05 + Math.sin(d.tiempo * 4) * .035, c => {
      const t = d.tiempo, aspa = Math.cos(t * 38);
      // Cola y rotor de cola
      d.curva("M-40 -16 L-138 -22 L-140 -10 L-40 16 Z", "#dfe5e8"); d.curva("M-128 -21 L-146 -48 L-132 -48 L-112 -20 Z", "#24479a");
      d.linea([[-139, -34 - 20 * Math.sin(t * 45)], [-139, -34 + 20 * Math.sin(t * 45)]], "#6b757b", 4);
      // Patines
      d.linea([[-22, 40], [-28, 62]], "#4a5259", 5); d.linea([[26, 40], [30, 62]], "#4a5259", 5); d.linea([[-52, 62], [48, 62], [58, 55]], "#1b1e23", 6);
      // Cuerpo barrigón
      c.fillStyle = "#fbfbf9"; c.beginPath(); c.ellipse(0, 0, 66, 46, 0, 0, 7); c.fill();
      c.save(); c.beginPath(); c.ellipse(0, 0, 66, 46, 0, 0, 7); c.clip(); c.fillStyle = "#24479a"; c.fillRect(-70, 17, 140, 40); c.fillStyle = "#9CC634"; c.fillRect(-70, 13, 140, 5); c.restore();
      d.curva("M24 -40 Q64 -30 64 8 L22 8 Z", "#bfe6ef"); this.cabeza(d, 36, -11, .8);
      this.texto(c, "TOMBOS", -19, 28, 13, "#fff");
      this.sirena(d, -34, -46, .8);
      // Rotor
      d.linea([[0, -45], [0, -62]], "#4a5259", 7); d.linea([[-105 * aspa, -63], [105 * aspa, -63]], "rgba(43,48,54,.9)", 5); d.linea([[-105, -63], [105, -63]], "rgba(43,48,54,.16)", 7);
      // El de la olla, asomado por la puerta
      c.fillStyle = "#2b3036"; c.beginPath(); c.roundRect(-46, -30, 44, 42, 8); c.fill();
      d.linea([[-24, 8], [-14, -4]], "#3563c4", 26); this.cabeza(d, -16, -20, .95, "#8a5636");
      d.linea([[-14, 2], [22, 24], [52, 26]], "#3563c4", 10); d.circulo(55, 26, 6.5, "#8a5636");
      c.save(); c.translate(80, 30); c.rotate(olla * 2.1);
      d.curva("M-20 -13 L20 -13 L17 17 Q0 23 -17 17 Z", "#a3abaf"); d.curva("M6 -13 L20 -13 L17 17 Q12 20 6 20 Z", "#7d868b");
      c.fillStyle = "#b86f24"; c.beginPath(); c.ellipse(0, -13, 19, 4.5, 0, 0, 7); c.fill(); d.linea([[-20, -6], [-28, -4]], "#4a5259", 5); d.linea([[20, -6], [28, -4]], "#4a5259", 5);
      c.restore();
    });
  }

  patrulla(d, x, sim) {
    const c = d.c, y = sim.altura(x), t = d.tiempo, brinca = Math.abs(Math.sin(t * 13)) * .035 * (this.detenido ? 0 : 1);
    const giro = Math.atan2(sim.loma(x + .5) - sim.loma(x - .5), 1);
    c.fillStyle = "rgba(20,23,26,.45)"; c.beginPath(); c.ellipse(x, sim.loma(x) - .03, .95, .07, giro, 0, 7); c.fill();
    if (this.seVa) for (let i = 0; i < 5; i++) d.circulo(x - .9 - i * .22, y + .35 + i * .1, .1 + i * .045, `rgba(70,74,78,${.6 - i * .1})`); // Se les fundió.
    this.enCm(d, x, y + brinca, giro, () => {
      const rueda = q => { d.circulo(q, -25, 25, "#14171a"); d.circulo(q, -25, 15, "#a3abaf"); for (let i = 0; i < 3; i++) { const a = t * -14 + i * 2.09; d.linea([[q, -25], [q + 14 * Math.cos(a), -25 - 14 * Math.sin(a)]], "#4a5259", 3); } };
      rueda(-58); rueda(58);
      // Motico
      d.linea([[58, -25], [40, -92]], "#6b757b", 6); d.linea([[-58, -25], [-10, -34]], "#4a5259", 8);
      d.curva("M-80 -66 Q-50 -76 -20 -66 L12 -66 Q30 -84 46 -78 L40 -34 Q10 -20 -22 -30 L-56 -48 Z", "#fbfbf9"); d.curva("M-62 -52 L38 -48 L36 -38 L-46 -42 Z", "#24479a");
      this.texto(c, "TOMBOS", -6, -56, 12, "#24479a"); d.circulo(50, -78, 8, "#fff3cc"); d.linea([[40, -92], [28, -98]], "#1b1e23", 7);
      d.linea([[-78, -64], [-82, -112]], "#4a5259", 4); this.sirena(d, -82, -118);
      // El de atrás: flaco, con el atrapamariposas
      const red = this.detenido ? .55 : Math.sin(t * 6) * .22 + (1 - Math.min(1, (this.distancia - ATRAPA) / (LEJOS - ATRAPA))) * .35;
      d.linea([[-38, -76], [-16, -58], [-20, -32]], "#1b2f63", 14); d.linea([[-38, -80], [-34, -122]], "#3563c4", 23); this.cabeza(d, -31, -146, 1, "#8a5636");
      c.save(); c.translate(-30, -116); c.rotate(-.75 + red);
      d.linea([[0, 0], [118, 0]], "#c9a17c", 5); d.linea([[0, 0], [24, 0]], "#3563c4", 10); d.circulo(26, 0, 6, "#8a5636");
      c.strokeStyle = "#a3abaf"; c.lineWidth = 4; c.beginPath(); c.ellipse(140, 0, 23, 27, 0, 0, 7); c.fillStyle = "rgba(255,255,255,.45)"; c.fill(); c.stroke();
      c.lineWidth = 1.2; c.beginPath(); for (let i = -2; i < 3; i++) { c.moveTo(140 + i * 9, -22); c.lineTo(140 + i * 9, 22); c.moveTo(121, i * 9); c.lineTo(159, i * 9); } c.stroke();
      c.restore();
      // El que maneja: barrigón
      d.linea([[-2, -72], [24, -56], [18, -30]], "#1b2f63", 16); c.fillStyle = "#3563c4"; c.beginPath(); c.ellipse(4, -92, 24, 29, .15, 0, 7); c.fill();
      c.fillStyle = "#1b2f63"; c.beginPath(); c.ellipse(6, -72, 23, 6, .1, 0, 7); c.fill(); d.circulo(14, -74, 4, "#f5c928");
      this.cabeza(d, 12, -130, 1.15); d.linea([[2, -104], [22, -94], [32, -99]], "#3563c4", 11); d.circulo(33, -99, 6.5, "#d39a70");
    });
    if (this.detenido) this.globo(d, x + .1, y + 2.15, this.t < .9 ? "¡PAPELES!" : "¡Pa' los patios!");
  }

  globo(d, x, y, frase) {
    this.enCm(d, x, y, 0, c => {
      c.font = "900 24px Lexend, sans-serif"; const w = c.measureText(frase).width / 2 + 14;
      c.fillStyle = "#fff"; c.strokeStyle = "#1b1e23"; c.lineWidth = 4; c.beginPath(); c.roundRect(-w, -22, w * 2, 44, 14); c.stroke(); c.fill();
      d.figura([[-8, 20], [12, 20], [4, 36]], "#fff"); this.texto(c, frase, 0, 1, 24, "#1b1e23");
    });
  }

  // Encima de todo, en pixeles: la sirena que se asoma y las gotas en el lente.
  pantalla(c, ancho, alto, sim, tiempo) {
    if (this.tipo === "patrulla" && !this.seVa && !this.detenido) {
      const color = Math.floor(tiempo * 7) % 2 ? "230,55,46" : "0,120,255", g = c.createLinearGradient(0, 0, ancho * .16, 0);
      g.addColorStop(0, `rgba(${color},.5)`); g.addColorStop(1, `rgba(${color},0)`); c.fillStyle = g; c.fillRect(0, 0, ancho * .16, alto);
    }
    if (sim.resbalo > 0) {
      c.fillStyle = `rgba(168,95,28,${Math.min(.6, sim.resbalo)})`;
      for (const [x, y, r] of [[.07, .42, .05], [.13, .6, .025], [.93, .38, .06], [.86, .55, .028], [.72, .1, .03], [.24, .08, .035]]) { c.beginPath(); c.arc(ancho * x, alto * y, alto * r, 0, 7); c.fill(); c.fillRect(ancho * x - alto * r * .3, alto * y, alto * r * .6, alto * r * 2.2); }
    }
  }
}

if (typeof module !== "undefined") module.exports = { Enemigos };
