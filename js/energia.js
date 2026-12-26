/* ENERGÍA: los energizantes que venden en los semáforos y el turbo.
   El vendedor entrega la lata solo si la moto pasa en una rueda; si no, se pierde la oportunidad.
   Cada lata llena una parte de la barra y sirve para un turbo. Valores en ajustes.js. */

const VENDEDORES = [
  { piel: "#a86f49", gorra: "#e6372e", camisa: "#f1f1ee", pantalon: "#3f5f88", grita: "¡Bien frío, parce!" },
  { piel: "#c98f63", gorra: "#0093B5", camisa: "#ffcf2e", pantalon: "#4a5259", grita: "¡Pa' que vuele!", trenza: true }
];

const Energia = {
  LATAS: 3, // Cuántas caben en la barra.
  proxima(a) { return a.energiaMin + Math.random() * Math.max(0, a.energiaMax - a.energiaMin); },

  // La lógica. e: los Enemigos. Devuelve una frase cuando se le vuela a alguien.
  paso(e, dt, sim) {
    this.empujar(e, dt, sim);
    if (e.turbo > 0 && e.molesta) return e.volarse(sim); // Con el turbo se le vuela a cualquier enemigo.
    e.sinRueda = sim.tiempoRueda > 0 ? 0 : e.sinRueda + dt;
    const v = e.vendedor, x = sim.chasis.getPosition().x, rapidez = Math.max(0, sim.velocidad);
    if (v) {
      if (v.fin) { v.fin += dt; if (x - v.x > 12) e.vendedor = null; return; }
      if (x < v.x - .5 || sim.caido || e.detenido) return;
      v.fin = .001; e.faltaEnergia = this.proxima(e.a);
      v.regalo = e.regalos > 0; if (v.regalo) e.regalos--;
      v.dada = v.regalo || e.sinRueda < .25; // Un toquecito de la rueda no cuenta como bajarla.
      if (v.dada) e.latas = Math.min(this.LATAS, e.latas + 1);
      return;
    }
    if (!e.a.energiaMax || sim.caido || e.detenido || rapidez < 6 || (e.faltaEnergia -= dt) > 0) return;
    if (e.vieja || e.fan?.sube === 0) return; // Para no confundir a quién hay que mirar.
    // Lejos de los policías acostados, para que dé tiempo de levantarla.
    let lugar = x + Math.max(26, rapidez * e.a.energiaAviso); for (let i = 0; i < 6 && sim.reductores(lugar - 12, lugar + 6).length; i++) lugar += 5;
    e.vendedor = { x: lugar, quien: Math.floor(Math.random() * VENDEDORES.length), fin: 0, dada: false, regalo: false };
  },

  /* ---------- El turbo: empuja toda la moto pareja, así no la voltea ---------- */
  soltar(e, sim) {
    if (e.latas < 1 || e.turbo > 0 || sim.caido || e.detenido) return false;
    e.latas--; e.turbo = e.a.turboDura + e.ventaja("djTurbo", 0); e.turbos++; return true;
  },
  empujar(e, dt, sim) {
    if (e.turbo <= 0) return;
    e.turbo = sim.caido ? 0 : Math.max(0, e.turbo - dt);
    if (sim.freno > .2 || sim.caido) return; // Si frena, manda el freno.
    const { m } = sim, falta = Math.min(1, Math.max(0, (m.velocidadMaxima * e.a.turboTope - sim.velocidad) / 2));
    const cuerpos = [sim.chasis, sim.trasera, sim.delantera], peso = cuerpos.reduce((s, c) => s + c.getMass(), 0), empuje = e.a.turboFuerza * m.gas * m.gasEnDos / m.radioLlanta * falta;
    for (const c of cuerpos) c.applyForceToCenter({ x: empuje * c.getMass() / peso, y: 0 }, true);
  },

  /* ---------- Dibujo ---------- */
  // El semáforo, la cebra y el vendedor. Van detrás de la moto.
  dibujar(d, e, sim, x) {
    const v = e.vendedor; if (!v || Math.abs(v.x - x) > 20) return;
    const c = d.c, t = d.tiempo, noche = d.escenario.noche, suelo = p => sim.altura(p), cerca = v.x - x < 7;
    c.fillStyle = noche ? "rgba(214,220,235,.6)" : "rgba(255,255,255,.88)";
    for (let i = 0; i < 6; i++) { const a = v.x - .2 + i * .42, y = suelo(a + .1); c.beginPath(); c.moveTo(a + .12, y + .2); c.lineTo(a + .34, y + .2); c.lineTo(a + .2, y - .4); c.lineTo(a - .04, y - .4); c.fill(); }
    // Semáforo: pasa a verde cuando ya viene cerca
    e.enCm(d, v.x + 1.15, suelo(v.x + 1.15) + .26, 0, c => {
      d.linea([[0, 0], [0, -250]], "#4a5259", 9); d.linea([[-9, -2], [9, -2]], "#2b3036", 12); c.fillStyle = "#1b1e23"; c.beginPath(); c.roundRect(-20, -330, 40, 98, 9); c.fill();
      [["#ff3b30", "#4d1c1a", !cerca], ["#ffc72e", "#4d401a", false], ["#58d957", "#1b4020", cerca]].forEach(([luz, apagada, on], i) => { const y = -313 + i * 32; if (on) d.circulo(0, y, 21, luz + "44"); d.circulo(0, y, 12, on ? luz : apagada); });
    });
    const alza = v.dada ? 0 : 1, y = suelo(v.x) + .16;
    c.fillStyle = "rgba(20,23,26,.35)"; c.beginPath(); c.ellipse(v.x, y, .34, .055, 0, 0, 7); c.fill();
    e.enCm(d, v.x, y + (v.fin ? 0 : Math.abs(Math.sin(t * 7)) * .05), 0, () => this.vendedor(d, VENDEDORES[v.quien], v, t, alza));
    if (cerca || v.fin) e.globo(d, v.x + .1, y + 2.5, !v.fin ? VENDEDORES[v.quien].grita : v.regalo ? "¡Va por la casa!" : v.dada ? "¡Eso, mi rey!" : "¡En una rueda, pues!", 27);
  },
  vendedor(d, q, v, t, alza) {
    const c = d.c, N = "#1b1e23", triste = v.fin && !v.dada;
    // Piernas, tenis y camiseta con chaleco
    for (const s of [-1, 1]) { d.linea([[s * 8, -78], [s * 10, -10]], q.pantalon, 17); d.linea([[s * 8 - 3, -4], [s * 14 + 2, -4]], "#fff", 9); }
    d.curva("M-24 -76 L-23 -128 Q0 -142 23 -128 L24 -76 Z", q.camisa); d.figura([[-24, -78], [-23, -128], [-10, -135], [-7, -78]], "#ff7a1a"); d.figura([[24, -78], [23, -128], [10, -135], [7, -78]], "#ff7a1a"); d.linea([[-22, -98], [-9, -98]], "#f3ff9a", 5); d.linea([[9, -98], [22, -98]], "#f3ff9a", 5);
    // Nevera de icopor colgada, llena de latas
    d.linea([[-16, -132], [-26, -92]], N, 3.5); d.linea([[16, -132], [26, -92]], N, 3.5);
    for (let i = 0; i < 3; i++) { c.save(); c.translate(-17 + i * 17, -92); c.scale(.62, .62); this.lata(d); c.restore(); }
    c.fillStyle = "#f4f6f7"; c.beginPath(); c.roundRect(-32, -90, 64, 32, 5); c.fill(); c.fillStyle = "#cfd8dc"; c.fillRect(-32, -66, 64, 8); d.linea([[-32, -88], [32, -88]], "#fff", 6);
    // Brazos: uno sostiene la nevera y el otro ofrece la lata
    d.linea([[21, -124], [36, -98], [28, -76]], q.camisa, 13); d.linea([[36, -98], [28, -76]], q.piel, 10); d.circulo(27, -74, 7, q.piel);
    const m = triste ? [-44, -104] : [-50 + 4 * Math.sin(t * 8), -158 + 4 * Math.cos(t * 8)];
    d.linea([[-21, -124], [-40, triste ? -98 : -126]], q.camisa, 13); d.linea([[-40, triste ? -98 : -126], m], q.piel, 10); d.circulo(m[0], m[1], 7.5, q.piel);
    if (alza) { c.save(); c.translate(m[0], m[1] - 4); c.rotate(-.12); this.lata(d); c.restore(); }
    // Cabeza
    const k = -156; if (q.trenza) d.linea([[17, k], [24, k + 22], [20, k + 40]], "#2a1712", 9); d.circulo(0, k, 18, q.piel); d.circulo(0, k + 22, 7, q.piel);
    for (const s of [-1, 1]) { d.circulo(s * 6 - 2, k, 4.4, "#fff"); d.circulo(s * 6 - 3.2, k, 2.4, N); }
    if (triste) d.trazoLinea(`M-7 ${k + 11} Q-2 ${k + 6} 4 ${k + 11}`, "#5a2420", 3); else d.curva(`M-9 ${k + 6} Q-1 ${k + 9} 7 ${k + 6} Q4 ${k + 15} -1 ${k + 15} Q-7 ${k + 14} -9 ${k + 6} Z`, "#5a2420");
    d.curva(`M-19 ${k - 5} Q-18 ${k - 25} 0 ${k - 25} Q18 ${k - 25} 19 ${k - 5} Z`, q.gorra); d.linea([[-26, k - 6], [4, k - 6]], q.gorra, 6);
  },
  // La lata, con el logo real. Apoyada en (0,0), mide 40.
  lata(d) {
    const c = d.c, l = d.escenario.logo; c.fillStyle = "#c3ccd1"; c.beginPath(); c.roundRect(-12, -41, 24, 42, 4); c.fill();
    c.fillStyle = "#fff"; c.fillRect(-14, -37, 28, 34); c.fillStyle = "#9CC634"; c.fillRect(-14, -37, 28, 4); c.fillStyle = "#0093B5"; c.fillRect(-14, -7, 28, 4);
    if (l?.complete && l.naturalWidth) { const alto = 24, ancho = alto * l.naturalWidth / l.naturalHeight, z = Math.min(1, 26 / ancho); c.drawImage(l, -ancho * z / 2, -20 - alto * z / 2, ancho * z, alto * z); }
    c.fillStyle = "rgba(27,30,35,.12)"; c.fillRect(9, -37, 5, 34);
  },
  // El fuego que sale atrás con el turbo, y la lata que brinca al cogerla.
  fuego(d, e, sim, x) {
    if (e.turbo <= 0 || sim.caido || e.robada) return;
    const c = d.c, p = sim.chasis.getPosition(), t = d.tiempo, f = Math.min(1, e.turbo * 3, (e.a.turboDura + e.ventaja("djTurbo", 0) - e.turbo) * 8);
    c.save(); c.translate(x, p.y); c.rotate(sim.chasis.getAngle()); c.translate(-.32, .2);
    for (const [largo, alto, color] of [[1.25, .17, "#ff7a1a"], [.85, .12, "#ffc72e"], [.45, .07, "#fff6d6"]]) { const l = largo * f * (.8 + .2 * Math.sin(t * 61 + largo * 9)); c.fillStyle = color; c.beginPath(); c.moveTo(0, alto); c.quadraticCurveTo(-l * .5, alto * 1.1, -l, .03 * Math.sin(t * 47)); c.quadraticCurveTo(-l * .5, -alto * 1.1, 0, -alto); c.fill(); }
    c.restore();
    for (let i = 0; i < 7; i++) { const y = sim.loma(x) + .3 + i * .33, a = x + 9 - (t * 26 + i * 4.7) % 17; d.linea([[a, y], [a + 1.2 + i % 3 * .4, y]], `rgba(255,255,255,${.4 * f})`, .03); }
  },
  brinca(d, e, sim, x) {
    const v = e.vendedor; if (!v?.dada || v.fin > .8) return;
    const f = v.fin / .8; e.enCm(d, x + .5, sim.altura(x) + 1.5 + 1.1 * f, .3 * Math.sin(f * 9), c => { c.globalAlpha = 1 - f ** 4; c.scale(1.7, 1.7); this.lata(d); });
  },
  // Aviso dibujado en el borde derecho: viene un semáforo. En pixeles.
  aviso(c, e, d, sim, ancho, alto, tiempo) {
    const v = e.vendedor; if (!v || v.fin || e.vieja?.avisada) return;
    if (v.x < sim.chasis.getPosition().x + ancho * (1 - d.ancla) / d.escala - .3) return;
    const r = alto * .062 * (1 + .08 * Math.sin(tiempo * 11)), x = ancho - alto * .3, y = alto * .5, antes = d.c;
    c.fillStyle = "#9CC634"; c.beginPath(); c.arc(x, y, r * 1.14, 0, 7); c.fill(); c.beginPath(); c.moveTo(x + r * 1.5, y); c.lineTo(x + r * 1.05, y - r * .4); c.lineTo(x + r * 1.05, y + r * .4); c.fill();
    c.fillStyle = "#1b1e23"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.save(); d.c = c; c.translate(x, y); c.scale(r / 27, r / 27); c.rotate(.12); c.translate(0, 20); this.lata(d); c.restore(); d.c = antes;
  }
};

if (typeof module !== "undefined") module.exports = { Energia };
