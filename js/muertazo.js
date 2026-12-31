/* EL MUERTAZO: cuando la moto se va tan atrás que la cola toca la calle.
   No tiene botón: sale solo. Si se frena apenas toca, la moto vuelve y sigue la rueda; si no, se cae.
   La fuerza está en fisica.js y los valores en ajustes.js ("MUERTAZO"). Dónde queda la punta de la cola de cada moto: "cola", en ajustes.js.
   Aquí va lo que se ve, lo que suena y los puntos. */
const Muertazo = {
  f: 0,            // 0 = sentado normal, 1 = colgado atrás.
  sacude: 0,       // Segundos de sacudida que quedan.
  chispas: [], vistos: 0, estaba: false, ruido: 0, ultimo: -9,
  reiniciar() { this.f = this.sacude = this.vistos = this.ruido = 0; this.chispas = []; this.estaba = false; this.ultimo = -9; },

  // Lo que se le dice al jugador: nada suma hasta que la rueda vuelva a ir firme.
  AVISOS: ["¡FRENÁ pa' salvarla!", "Acostado no suma. ¡FRENÁ!", "¡Sostenela!"],
  aviso(sim) { return sim.caido || !sim.porSalvar ? "" : this.AVISOS[!sim.muertazo ? 2 : sim.raspa > 1 ? 1 : 0]; },

  // En cada imagen, mientras se juega. cuenta: false donde no hay puntos ni monedas (Chill y Sin Bajarla).
  mirar(dt, sim, partida, cuenta) {
    const reloj = this.reloj = (this.reloj || 0) + dt, suena = sonido.ctx && !sonido.callado;
    this.sacude = Math.max(0, this.sacude - dt);
    if (sim.muertazo && !this.estaba) { this.sacude = .28; if (suena) { sonido.porrazo(.8); sonido.soplo(.3, .16, 3800, 1500, 1.2); } }
    this.estaba = sim.muertazo;
    if (sim.colaRaspa && !sim.caido && suena && reloj > this.ruido) { this.ruido = reloj + .07; sonido.soplo(.22, .12, 2600 + Math.random() * 1800, 1800, 2.2); }
    if (sim.muertazos < this.vistos) this.vistos = sim.muertazos; // Empezó otra vez.
    if (sim.muertazos > this.vistos) {
      this.vistos = sim.muertazos; const paga = cuenta && reloj - this.ultimo >= AJUSTES.muertazoCada; if (paga) { // Puntos y monedas, con el mismo descanso: así no sirve repetirlo a ciegas.
        partida.puntos = (partida.puntos || 0) + AJUSTES.muertazoPuntos; this.ultimo = reloj;
      }
      if (suena) sonido.campanas([659, 880, 1175], .07); const pagan = paga ? AJUSTES.muertazoMonedas : 0;
      if (pagan) { enemigos.ganadas += pagan; enemigos.monedas.push({ x: sim.chasis.getPosition().x, h: 1, tomada: .001, doble: true }); } // Dos brincan sobre la moto (monedas.js).
      mensaje(pagan ? `¡Muertazo salvado! +${pagan} monedas` : "¡Muertazo salvado!");
    }
  },

  // Cómo va el cuerpo: la cola del piloto casi en la calle, los brazos estirados y los pies en la moto. Medidas de la moto, como en Trucos.pose.
  pose(d, ch, sim, s) {
    const a = ch.a, u = [Math.sin(a), Math.cos(a)], w = [Math.cos(a), -Math.sin(a)], [qx, qy] = sim.m.cola, f = suave(this.f);
    // Se corre hacia la punta de la cola y se echa para atrás, sin meterse en la calle.
    const cadera = [Math.max(qx + .16, s.cadera[0] - .3), Math.max(s.cadera[1], qy + .12) + .05], alto = ch.y + cadera[0] * Math.sin(a) + cadera[1] * Math.cos(a) - sim.altura(ch.x + cadera[0] * Math.cos(a) - cadera[1] * Math.sin(a)), sube = Math.max(0, .15 - alto);
    cadera[0] += u[0] * sube; cadera[1] += u[1] * sube;
    const hombro = [cadera[0] + u[0] * .5 - w[0] * .2, cadera[1] + u[1] * .5 - w[1] * .2], lx = hombro[0] - s.mano[0], ly = hombro[1] - s.mano[1], largo = Math.hypot(lx, ly);
    if (largo > .67) { const k = .67 / largo, x = s.mano[0] + lx * k, y = s.mano[1] + ly * k; cadera[0] += (x - hombro[0]) * .5; cadera[1] += (y - hombro[1]) * .5; hombro[0] = x; hombro[1] = y; }
    const mezcla = (p, q) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
    return { cadera: mezcla(s.cadera, cadera), hombro: mezcla(s.hombro, hombro) };
  },

  // Chispas que salen de la punta de la cola. Se dibuja en metros, detrás de la moto.
  dibujar(d, ch, sim, dt) {
    this.f = Math.min(1, Math.max(0, this.f + (sim.muertazo && !sim.caido && sim.inclinacion > sim.m.equilibrio + 25 ? dt * 9 : -dt * 4)));
    if (sim.colaRaspa && !sim.caido && sim.velocidad > 1.5) {
      const [qx, qy] = sim.m.cola, x = ch.x + qx * Math.cos(ch.a) - qy * Math.sin(ch.a);
      for (let i = Math.min(6, Math.ceil(dt * 260)); i--;) this.chispas.push({ x, y: sim.altura(x) + .02, vx: sim.velocidad * (.1 + Math.random() * .55), vy: .6 + Math.random() * 2.8, t: 0, dura: .18 + Math.random() * .3 });
    }
    if (!this.chispas.length) return;
    this.chispas = this.chispas.filter(q => (q.t += dt) < q.dura).slice(-90);
    for (const q of this.chispas) {
      q.x += q.vx * dt; q.y += q.vy * dt; q.vy -= 9.8 * dt; const piso = sim.altura(q.x) + .01; if (q.y < piso) { q.y = piso; q.vy *= -.4; }
      const v = 1 - q.t / q.dura; d.linea([[q.x, q.y], [q.x - (q.vx - sim.velocidad) * -.012 - .05 * v, q.y - q.vy * .018]], v > .6 ? "#fff6c8" : v > .3 ? "#ffc23d" : "#ff7a1a", .012 + .016 * v);
    }
  }
};
