/* EQUIPO: ayudas que se compran una sola vez y sirven con todas las motos y todos los muñecos.
   Aquí se cambian los precios y cuánto ayuda cada una. Lo comprado queda en la clave "equipo". */
const EQUIPO = {
  iman:   { nombre: "Imán",   que: "Más monedas por grupo", precio: 500, monedas: 6 },   // monedas: cuántas más salen en cada grupo.
  tanque: { nombre: "Tanque", que: "Caben 4 latas de turbo", precio: 600, latas: 4 },
  casco:  { nombre: "Casco",  que: "Perdona una caída",     precio: 1500, sigue: 7 }     // Una vez por partida. sigue: a qué velocidad queda (metros por segundo).
};

const Equipo = {
  mio: {},
  poner(mio) {
    this.mio = mio; Monedas.iman = mio.iman ? EQUIPO.iman.monedas : 0; Energia.LATAS = mio.tanque ? EQUIPO.tanque.latas : 3;
    $("energia").replaceChildren(...[...Array(Energia.LATAS)].map(() => document.createElement("i"))); energiaVista = "";
  },
  // El casco: si el piloto toca el piso, la moto vuelve a quedar en sus dos llantas y la partida sigue.
  // No perdona a la viejita ni que lo cojan. El contador de la rueda sí empieza otra vez.
  salva(sim, partida, enemigos) {
    if (!this.mio.casco || partida.casco || !sim.caido || enemigos.atropello || enemigos.detenido) return false;
    partida.casco = true;
    const { m } = sim, r = m.radioLlanta, L = m.entreEjes, x = sim.trasera.getPosition().x, y = sim.altura(x) + r + .02, giro = Math.atan2(sim.altura(x + L) - sim.altura(x), L), v = Math.min(EQUIPO.casco.sigue, m.velocidadMaxima), cs = Math.cos(giro), sn = Math.sin(giro);
    for (const [c, d] of [[sim.chasis, 0], [sim.trasera, 0], [sim.delantera, L]]) {
      c.setTransform(new planck.Vec2(x + d * cs, y + d * sn), c === sim.chasis ? giro : c.getAngle());
      c.setLinearVelocity(new planck.Vec2(v * cs, v * sn)); c.setAngularVelocity(c === sim.chasis ? 0 : -v / r);
    }
    Object.assign(sim, { caido: false, levantando: false, gas: 0, freno: 0, frenoAdelante: 0, puedeStoppie: false, tiempoRueda: 0, tiempoStoppie: 0, metrosStoppie: 0, desdeGolpe: 9, desdeCaer: 9, resbalo: 0 });
    delete sim.sentadoX; delete sim.haciaAdelante; partida.stoppieActual = null; sim.aplicarAjustes(); sim.guardarAnterior();
    return true;
  }
};
