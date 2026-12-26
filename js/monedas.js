/* MONEDAS: puntos extra. Salen en grupos, en los ratos tranquilos entre un evento y otro.
   Se cogen al pasar. En una rueda valen doble. Valores en ajustes.js. */

const Monedas = {
  iman: 0, // Cuántas más salen en cada grupo con el imán (equipo.js).
  // La lógica. e: los Enemigos (ahí quedan las monedas, para que se guarden con la partida).
  paso(e, dt, sim) {
    const moto = sim.chasis.getPosition(), llanta = sim.delantera.getPosition(), rapidez = Math.max(0, sim.velocidad);
    let dice;
    for (const q of e.monedas) {
      if (q.tomada) { q.tomada += dt; continue; }
      if (sim.caido || e.detenido) continue;
      if ((this.iman || (e.cambio > 0 && e.poder?.iman)) && q.x - moto.x < 4.5) q.h += (.8 - q.h) * Math.min(1, dt * 9); // El imán (o el Sr. Bosch de perro) las va jalando hacia la moto.
      const y = sim.altura(q.x) + q.h; // La toca la llanta de adelante, la moto o el piloto.
      if (Math.hypot(q.x - llanta.x, y - llanta.y) > .55 && q.x > moto.x + .35) continue;
      q.doble = sim.tiempoRueda > 0; q.tomada = .001; e.ganadas += q.doble ? 2 : 1;
      dice = "En una rueda valen doble";
    }
    if (e.monedas.length) {
      e.monedas = e.monedas.filter(q => q.tomada < .5 && q.x > moto.x - 8);
      if (!e.monedas.length) e.faltaMonedas = e.descanso();
      return dice;
    }
    if (!e.a.monedas || sim.caido || rapidez < 6 || (e.faltaMonedas -= dt) > 0) return;
    // Solo si no está pasando nada y todavía falta para el próximo evento.
    if (e.tipo || e.vieja || e.domi || e.fan?.sube === 0 || e.falta < 6) return;
    const x = llanta.x + Math.max(14, rapidez), paso = Math.min(2.1, Math.max(1.1, rapidez * .1)), forma = Math.floor(Math.random() * 3);
    const cuantas = e.a.monedas + this.iman + e.ventaja("perroMonedas", 0);
    for (let i = 0; i < cuantas; i++) {
      const f = i / Math.max(1, cuantas - 1);
      e.monedas.push({ x: x + i * paso, h: [.95, .75 + .75 * Math.sin(Math.PI * f), 1.05 + .4 * Math.sin(f * 12.57)][forma], tomada: 0, doble: false }); // Derechas, en arco o en ola.
    }
  },

  /* ---------- Dibujo ---------- */
  dibujar(d, e, sim, x) {
    for (const q of e.monedas) {
      if (Math.abs(q.x - x) > 16) continue;
      const y = sim.altura(q.x) + q.h;
      if (!q.tomada) { this.moneda(d, e, q.x, y + .04 * Math.sin(d.tiempo * 4 + q.x), Math.cos(d.tiempo * 3.5 + q.x * .5), 1); continue; }
      // Al cogerla brinca y se desvanece; si vale doble, brincan dos.
      const f = q.tomada / .5, c = d.c; c.save(); c.globalAlpha = 1 - f * f;
      for (const s of q.doble ? [-1, 1] : [0]) this.moneda(d, e, x + .5 + s * .24, y + .5 + 1.1 * f, 1, .8);
      c.restore();
    }
  },
  moneda(d, e, x, y, giro, z) {
    const ancho = Math.max(.14, Math.abs(giro));
    e.enCm(d, x, y, 0, c => {
      c.scale(z, z); c.fillStyle = "#b97a10"; c.beginPath(); c.ellipse(3 * (1 - ancho), 0, 19 * ancho + 2, 19, 0, 0, 7); c.fill();
      c.scale(ancho, 1); d.circulo(0, 0, 18, "#ffc72e"); d.circulo(0, 0, 13, "#f0a81c");
      d.figura([...Array(10)].map((_, k) => { const a = k * Math.PI / 5 - 1.571, r = k % 2 ? 4.6 : 10.5; return [Math.cos(a) * r, Math.sin(a) * r]; }), "#ffe58a");
    });
  }
};

if (typeof module !== "undefined") module.exports = { Monedas };
