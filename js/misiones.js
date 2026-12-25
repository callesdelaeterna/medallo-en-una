/* MISIONES DEL DÍA y REGALO DIARIO. Cada día salen tres misiones, las mismas para todo el mundo, y un regalo.
   Todo queda en el celular: "misiones" (el día, lo que se lleva y lo cobrado) y "regalo" (el último día y la racha). */

// Lo que da el regalo cada día seguido que se entra. Al séptimo vuelve a empezar; si se salta un día, también.
const REGALOS_DIA = [30, 40, 50, 60, 80, 100, 200];
// id: [lo que hay que hacer, cuánto, monedas que da]. En el texto, # es la cantidad.
const MISIONES = {
  policias:  ["Pasá # policías acostados en una rueda", 3, 80],
  monedas:   ["Cogé # monedas", 80, 60],
  escapes:   ["Volate de # enemigos", 2, 80],
  aguante:   ["Aguantá # s seguidos en una rueda", 15, 80],
  rueda:     ["Sumá # s en una rueda", 60, 70],
  stoppie:   ["Hacé un stoppie de # m", 12, 70],
  latas:     ["Cogé # energizantes", 3, 60],
  turbo:     ["Gastá # turbos", 3, 60],
  viejitas:  ["Dejá pasar a # viejitas", 2, 70],
  metros:    ["Rodá # metros", 2500, 60]
};

const Misiones = {
  // El día de hoy, en la hora del celular. antes: cuántos días atrás.
  dia(antes = 0) { const d = new Date(); d.setDate(d.getDate() - antes); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; },
  // Escoge tres distintas a partir de la fecha.
  deHoy(dia) { let s = [...dia].reduce((a, l) => (a * 31 + l.charCodeAt(0)) % 2147483647, 7); const quedan = Object.keys(MISIONES), van = []; while (van.length < 3) { s = s * 16807 % 2147483647; van.push(quedan.splice(s % quedan.length, 1)[0]); } return van; },
  get hoy() {
    const dia = this.dia(); if (this.datos?.dia === dia) return this.datos;
    const g = leer("misiones", null); return this.datos = g?.dia === dia ? g : { dia, van: {}, cobradas: [] };
  },
  lista() { const h = this.hoy; return this.deHoy(h.dia).map(k => { const [texto, meta, premio] = MISIONES[k], va = Math.min(meta, Math.floor(h.van[k] || 0)); return { k, texto: texto.replace("#", meta), meta, premio, va, lista: va >= meta, cobrada: h.cobradas.includes(k) }; }); },
  poner(k, valor) {
    const { van, dia } = this.hoy, meta = MISIONES[k][1], antes = van[k] || 0; if (valor <= antes) return;
    van[k] = valor; this.sucio = true;
    if (antes < meta && valor >= meta && this.deHoy(dia).includes(k)) { this.cumplidas = (this.cumplidas || 0) + 1; this.guardar(); if (sonido.ctx && !sonido.callado) sonido.campanas([784, 1047, 1319], .09); mensajeUnaVez("¡Misión cumplida! Cobrala en el menú"); }
  },
  sumar(k, n) { if (n > 0) this.poner(k, (this.hoy.van[k] || 0) + n); },
  guardar() { if (this.sucio) { this.sucio = false; guardar("misiones", this.datos); } },

  // Se llama en cada cuadro de la partida: mira cuánto cambió cada cosa desde el cuadro anterior.
  mirar(sim, e, partida) {
    const ahora = { monedas: e.ganadas, escapes: e.volados + e.salvadas + e.botados, turbo: e.turbos, viejitas: e.viejitas, rueda: sim.tiempoRueda, metros: sim.chasis.getPosition().x };
    if (this.partida !== partida) { this.partida = partida; this.antes = ahora; this.cumplidas = 0; this.lata = null; } // Empezó otra, o siguió una guardada.
    for (const k in ahora) this.sumar(k, ahora[k] - this.antes[k]);
    this.antes = ahora; this.poner("aguante", sim.tiempoRueda);
    if (e.vendedor?.dada && this.lata !== e.vendedor) { this.lata = e.vendedor; this.sumar("latas", 1); }
  },

  /* ---------- El regalo ---------- */
  get regalo() {
    const g = leer("regalo", { dia: "", racha: 0 }), cogido = g.dia === this.dia(), racha = cogido ? g.racha : g.dia === this.dia(1) ? g.racha % REGALOS_DIA.length + 1 : 1;
    return { cogido, racha }; // racha: qué día es hoy, de 1 a 7.
  },
  get porCobrar() { return !this.regalo.cogido || this.lista().some(q => q.lista && !q.cobrada); }
};

function cobrar(monedas) { monedero += monedas; guardar("monedero", monedero); sonido.compra(); verMisiones(); }
function verMisiones() {
  const { cogido, racha } = Misiones.regalo; $("misionesSaldo").innerHTML = conMoneda(monedero);
  $("regalos").replaceChildren(...REGALOS_DIA.map((n, i) => {
    const hoy = i + 1 === racha, b = document.createElement(hoy && !cogido ? "button" : "div"); b.className = "regalo" + (i + 1 < racha || (hoy && cogido) ? " cogido" : "");
    b.innerHTML = `<small>${hoy ? "Hoy" : "Día " + (i + 1)}</small><b>${conMoneda(n)}</b><small>${i + 1 < racha || (hoy && cogido) ? "✓" : hoy ? "¡Cogelo!" : "🎁"}</small>`;
    if (hoy && !cogido) b.onclick = () => { if (Misiones.regalo.cogido) return; guardar("regalo", { dia: Misiones.dia(), racha }); cobrar(n); };
    return b;
  }));
  $("listaMisiones").replaceChildren(...Misiones.lista().map(q => {
    const a = document.createElement("article"), b = document.createElement("button");
    a.innerHTML = `<p>${q.texto}</p><div class="avance"><i style="width:${100 * q.va / q.meta}%"></i></div>`;
    b.innerHTML = q.cobrada ? "✓ Cobrada" : q.lista ? `Cobrar ${conMoneda(q.premio)}` : `${q.va}/${q.meta} &nbsp;${conMoneda(q.premio)}`; b.disabled = !q.lista || q.cobrada; b.className = q.lista && !q.cobrada ? "confirmar" : "";
    b.onclick = () => { const h = Misiones.hoy; if (h.cobradas.includes(q.k)) return; h.cobradas.push(q.k); guardar("misiones", h); cobrar(q.premio); };
    a.append(b); return a;
  }));
}
function verBotonMisiones() { $("btnMisiones").classList.toggle("alcanza", Misiones.porCobrar); }
$("btnMisiones").onclick = () => { guardarRueda(); mostrar("misiones"); verMisiones(); };
verBotonMisiones();
