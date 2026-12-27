/* PUNTOS: cuánto vale cada cosa en una partida. Con la mejor partida de cada jugador se arma el Top 100 (tabla.js). */
const PUNTOS = {
  segundo: 10,      // Cada segundo en una rueda...
  dobleDesde: 20,   // ...y después de estos segundos seguidos, vale el doble.
  metroStoppie: 5,  // Cada metro de stoppie bien terminado.
  moneda: 2,        // Cada moneda.
  escape: 50,       // Volarse de un enemigo.
  viejita: 50       // Dejar pasar a la viejita.
};

const Puntos = {
  // Se llama en cada cuadro. Lo último que vio queda en la partida, para que al seguir una guardada no se pierda ni se repita.
  mirar(sim, e, partida) {
    const ahora = { rueda: sim.tiempoRueda, monedas: e.ganadas, escapes: e.volados + e.salvadas + e.botados, viejitas: e.viejitas }, a = partida.visto ||= { rueda: 0, monedas: 0, escapes: 0, viejitas: 0 };
    const mas = k => Math.max(0, ahora[k] - a[k]);
    partida.puntos = (partida.puntos || 0) + mas("rueda") * PUNTOS.segundo * (ahora.rueda > PUNTOS.dobleDesde ? 2 : 1) * (Diva.alta(sim) ? e.ventaja("divaPuntos", 1) : 1) * Trucos.puntos() + mas("monedas") * PUNTOS.moneda + mas("escapes") * PUNTOS.escape + mas("viejitas") * PUNTOS.viejita;
    partida.visto = ahora;
  },
  stoppie(partida, metros) { partida.puntos = (partida.puntos || 0) + metros * PUNTOS.metroStoppie; },
  // El endo más largo de la vida, para su propia lista en el Top 100. Solo llega aquí si la cola volvió al piso sin caerse.
  endo(metros) {
    const m = Math.round(metros * 10) / 10; if (creador || m <= leer("mejorEndo", { metros: 0 }).metros) return;
    guardar("mejorEndo", { metros: m, piloto: quien.id, moto: MOTO, fecha: Date.now() });
  },
  // Al terminar. Devuelve true si es la mejor partida de la vida. En modo creador no cuenta.
  cerrar(partida) {
    const puntos = Math.round(partida.puntos || 0); if (creador || puntos <= leer("mejor", { puntos: 0 }).puntos) return false;
    guardar("mejor", { puntos, segundos: Math.round(partida.rueda * 10) / 10, piloto: quien.id, moto: MOTO, fecha: Date.now() }); return true;
  },
  texto: n => Math.round(n).toLocaleString("es-CO")
};
