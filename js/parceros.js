/* PARCEROS: a los "premioParceros" segundos en una rueda llegan dos parceros y montan
   "parcerosDura" segundos al lado del piloto. También está el confeti de la moto secreta.
   La lógica está en enemigos.js (pasoParceros); aquí solo está el dibujo. */

const FRASES_PARCEROS = [[1.6, 4, 0, "¡Llegó la banda!"], [4.4, 6.8, 1, "¡Métale, parcero!"], [7.2, 9.6, 0, "¡Todos en una!"], [9.9, 11.8, 1, "¡Nos vimos, parce!"]]; // desde, hasta, quién, frase

const Parceros = {
  // Los dos que llegan nunca son el mismo piloto que está jugando.
  banda(quien) { return ["mateo", "santi", "gaviria"].filter(id => id !== quien.id).slice(0, 2).map(id => PERSONAJES.find(p => p.id === id)); },

  dibujar(d, e, sim, x) {
    const banda = this.banda(d.personaje), sale = e.a.parcerosDura + LLEGAN, ida = Math.max(0, e.t - sale);
    // Uno queda atrás y el otro adelante. Al final aceleran y se pierden.
    const sitios = [[-3.2, -9, MOTOS.laCien, 0], [3.0, -5, MOTOS.la175, 1.7]].map(([fin, desde, m, fase]) =>
      ({ p: x + desde + (fin - desde) * suave(e.t / LLEGAN) + 7 * ida * ida, m, fase }));
    const antes = [d.personaje, d.inclinacion, d.jalon, d.cabezaMundo, d.beso, d.copiloto, d.foto, d.truco];
    d.beso = false; d.copiloto = d.foto = d.truco = 0;
    sitios.forEach(({ p, m, fase }, i) => {
      const r = m.radioLlanta, L = m.entreEjes, pendiente = Math.atan2(sim.loma(p + L) - sim.loma(p), L);
      const a = pendiente + (.66 + .07 * Math.sin(e.t * 2.3 + fase)) * suave((e.t - 1 - fase * .2) / .6);
      const tr = { x: p, y: sim.altura(p) + r, a: -p / r }, de = { x: p + L * Math.cos(a), y: tr.y + L * Math.sin(a), a: -p / r }, ch = { x: p, y: tr.y, a };
      const c = d.c; c.fillStyle = "rgba(20,23,26,.5)"; c.beginPath(); c.ellipse(p + L / 2, sim.loma(p + L / 2) - .03, L / 2 + .3, .07, pendiente, 0, 7); c.fill();
      const noche = d.escenario.noche, falso = { m, caido: false, levantando: false, delanteraEnPiso: false, loma: q => sim.loma(q) };
      if (noche) Noche.debajo(d, falso, noche, tr, de);
      d.moto(ch, tr, de, m, true);
      if (noche) Noche.moto(d, falso, noche, ch, tr, de);
      d.personaje = banda[i]; d.piloto(ch, falso, 1);
      sitios[i].y = tr.y;
    });
    [d.personaje, d.inclinacion, d.jalon, d.cabezaMundo, d.beso, d.copiloto, d.foto, d.truco] = antes;
    for (const [desde, hasta, i, frase] of FRASES_PARCEROS) if (e.t > desde && e.t < hasta && !sim.caido) e.globo(d, sitios[i].p + .1, sitios[i].y + 2.05, frase, 24);
  },

  // Confeti en toda la pantalla, en pixeles. t: segundos desde que empezó.
  confeti(c, ancho, alto, t) {
    const colores = ["#0093B5", "#9CC634", "#ffffff", "#ffb13d", "#e6372e"];
    c.globalAlpha = Math.min(1, Math.max(0, (4 - t) / .8));
    for (let i = 0; i < 90; i++) {
      const x = (i * 137.5 % 1000) / 1000 * ancho + Math.sin(t * 2 + i) * 14, y = -30 + (alto * .38 + (i * 53 % 100) * alto / 260) * t - (i * 31 % 100) * alto / 160;
      if (y < -20 || y > alto) continue;
      c.save(); c.translate(x, y); c.rotate(i + t * (2 + i % 4)); c.fillStyle = colores[i % 5]; c.fillRect(-5, -3 * Math.abs(Math.cos(t * 5 + i)) - 1, 10, 6 * Math.abs(Math.cos(t * 5 + i)) + 2); c.restore();
    }
    c.globalAlpha = 1;
  }
};
