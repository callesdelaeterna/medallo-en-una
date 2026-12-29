/* LOS 5 RETOS DE LA CALLE: con ellos se gana la Calles Black (black.js). Se hacen en cualquier orden y lo logrado no se pierde.
   Cada reto sale de lo que ya se guarda (récords, endos, escapes). Solo los policías en una misma rueda tienen clave propia: "mejorPolicias". */

// Aquí se cambian las metas. va: cuánto lleva el jugador.
const RETOS = [
  { nombre: "Aguantá 180 segundos seguidos en una rueda", meta: 180, unidad: " s", va: () => Math.max(record.rueda, leer("mejorVida", 0), Puntos.mejorRueda()?.segundos || 0, ...IDS.map(id => leer("record-" + id, 0))) },
  { nombre: "Hacé un endo de 60 metros", meta: 60, unidad: " m", va: () => Math.max(leer("mejorEndo", { metros: 0 }).metros, ...IDS.map(id => leer("record-stoppie-" + id, 0))) },
  { nombre: "Volate de 50 enemigos en total", meta: 50, unidad: "", va: () => leer("escapes", 0) },
  { nombre: "Pasá 10 policías acostados sin bajar la rueda", meta: 10, unidad: "", va: () => leer("mejorPolicias", 0) },
  { nombre: "Aguantá 60 segundos con 5 motos distintas", meta: 5, unidad: " motos", va: () => IDS.filter(id => leer("record-" + id, 0) >= 60).length }
];

const Retos = {
  get hechos() { return RETOS.filter(q => q.va() >= q.meta).length; },
  // Los policías acostados que lleva en la misma rueda. s: segundos en una rueda. paso: acaba de pasar uno.
  policias(s, paso) {
    if (s < (partida.ruedaAntes || 0)) partida.policias = 0; partida.ruedaAntes = s; if (!paso) return;
    partida.policias = (partida.policias || 0) + 1; if (!creador && partida.policias > leer("mejorPolicias", 0)) guardar("mejorPolicias", partida.policias);
  },
  // Avisa cuando se cumple un reto. Se llama en cada cuadro, pero solo revisa una vez por segundo.
  revisado: 0,
  mirar() {
    const t = performance.now(); if (creador || t - this.revisado < 1000 || enemigos.libera > 0) return; this.revisado = t;
    const n = this.hechos; if (!n || vistos["retos-" + n]) return;
    const premio = [[PINTAS.callesblack.meta, "la ropa Calles Black 🏁"], [EXCLUSIVAS.callesblack.meta, "la pintura Calles Black 🏁"]].find(([meta]) => n >= meta && !vistos["retos-" + meta]);
    for (let i = 1; i <= n; i++) yaVisto("retos-" + i);
    if (premio) celebrar(premio[1]); else mensaje(`¡Reto cumplido! Llevás ${n} de ${RETOS.length}`);
  },

  /* ---------- La pantalla ---------- */
  vuelve: "misiones",
  abrir(desde) {
    this.vuelve = desde; mostrar("retos"); Pintura.probando = { [MOTO]: "callesblack" }; Pintas.probando = { [quien.id]: "callesblack" }; dibujo.personaje = Pintas.vestir(quien);
    const dato = (q, v) => (q.unidad === " motos" ? Math.floor(v) : uno(v).replace(",0", "")) + "";
    $("listaRetos").replaceChildren(...RETOS.map(q => {
      const li = document.createElement("li"), v = Math.min(q.meta, q.va()), listo = v >= q.meta; li.className = listo ? "listo" : "";
      li.innerHTML = `<p>${q.nombre}</p><b>${listo ? "¡Listo!" : `${dato(q, v)} de ${q.meta}${q.unidad}`}</b><i style="--va:${v / q.meta * 100}%"></i>`; return li;
    }));
    const n = this.hechos, moto = EXCLUSIVAS.callesblack.meta, ropa = PINTAS.callesblack.meta, premio = (meta, que) => `<span class="${n >= meta ? "listo" : ""}">${n >= meta ? "✓ " : ""}${meta} retos: ${que}</span>`;
    $("retosPremios").innerHTML = premio(moto, "la moto") + premio(ropa, "el piloto"); this.mover();
  },
  ultimo: 0,
  mover(t = 0) { if (pantalla !== "retos") return; if (t - Retos.ultimo > 30 || !t) { Retos.ultimo = t; dibujo.miniatura($("retosDibujo"), 24, m, false, false, true); } requestAnimationFrame(Retos.mover); },
  salir() {
    dejarDeProbar(); if (this.vuelve === "pintar") { const cual = pestana; mostrar("pintar"); verPestana(cual); mirar("callesblack"); return moverGaraje(); }
    mostrar("misiones"); verMisiones();
  }
};
$("btnRetos").onclick = () => Retos.abrir("misiones");
$("btnSalirRetos").onclick = () => Retos.salir();
