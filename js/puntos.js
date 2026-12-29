/* PUNTOS: cuánto vale cada cosa en una partida. Con la mejor partida de cada jugador se arma el Top 100 (tabla.js). */
const PUNTOS = {
  segundo: 10,      // Cada segundo en una rueda...
  sube: [[20, 2], [100, 3], [200, 4]], // ...y desde cuántos segundos seguidos vale doble, triple y cuádruple.
  metroStoppie: 5,  // Cada metro de stoppie bien terminado.
  moneda: 2,        // Cada moneda.
  escape: 50,       // Volarse de un enemigo.
  viejita: 50       // Dejar pasar a la viejita.
};

const Puntos = {
  veces: s => PUNTOS.sube.reduce((v, [desde, por]) => s > desde ? por : v, 1), // Por cuánto se multiplica el segundo.
  // Se llama en cada cuadro. Lo último que vio queda en la partida, para que al seguir una guardada no se pierda ni se repita.
  mirar(sim, e, partida) {
    const ahora = { rueda: sim.tiempoRueda, monedas: e.ganadas, escapes: e.volados + e.salvadas + e.botados, viejitas: e.viejitas }, a = partida.visto ||= { rueda: 0, monedas: 0, escapes: 0, viejitas: 0 };
    const mas = k => Math.max(0, ahora[k] - a[k]);
    partida.puntos = (partida.puntos || 0) + mas("rueda") * PUNTOS.segundo * this.veces(ahora.rueda) * (Diva.alta(sim) ? e.ventaja("divaPuntos", 1) : 1) * Trucos.puntos() + mas("monedas") * PUNTOS.moneda + mas("escapes") * PUNTOS.escape + mas("viejitas") * PUNTOS.viejita;
    partida.visto = ahora;
  },
  stoppie(partida, metros) { partida.puntos = (partida.puntos || 0) + metros * PUNTOS.metroStoppie; },
  // El endo más largo de la vida, para su propia lista en el Top 100. Solo llega aquí si la cola volvió al piso sin caerse.
  endo(metros) {
    const m = Math.round(metros * 10) / 10; if (creador || m <= leer("mejorEndo", { metros: 0 }).metros) return;
    guardar("mejorEndo", { metros: m, piloto: quien.id, moto: MOTO, fecha: Date.now() });
  },
  // La rueda más larga de la vida, para la lista de segundos. La primera vez arranca con la de la mejor partida.
  mejorRueda() { const g = leer("mejor", null); return leer("mejorRueda", null) || (g?.segundos > 0 ? { segundos: g.segundos, piloto: g.piloto, moto: g.moto } : null); },
  rueda(segundos) {
    const s = Math.round(segundos * 10) / 10; if (creador || s < 1 || s <= (this.mejorRueda()?.segundos || 0)) return;
    guardar("mejorRueda", { segundos: s, piloto: quien.id, moto: MOTO, fecha: Date.now() });
  },
  // Lo más lejos en Sin Bajarla, para su lista. Va aparte del récord por moto porque los de antes se hicieron cuando la pista perdonaba un roce.
  sinBajar(metros) { if (!creador && metros > leer("mejorSinBajar", { metros: 0 }).metros) guardar("mejorSinBajar", { metros, piloto: quien.id, moto: MOTO, fecha: Date.now() }); },
  // Al terminar. Devuelve true si es la mejor partida de la vida. En modo creador no cuenta.
  cerrar(partida) {
    const puntos = Math.round(partida.puntos || 0); if (creador || puntos <= leer("mejor", { puntos: 0 }).puntos) return false;
    guardar("mejor", { puntos, segundos: Math.round(partida.rueda * 10) / 10, piloto: quien.id, moto: MOTO, fecha: Date.now() }); return true;
  },
  texto: n => Math.round(n).toLocaleString("es-CO")
};
