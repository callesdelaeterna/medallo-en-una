/* JUEGO: une pedales, física, dibujo, pantallas, récords y panel de sliders. */

const $ = id => document.getElementById(id);
const MOTO = "la450"; // Etapa 1: solo esta moto.

// Guardar puede fallar (modo privado). Si falla, el juego sigue igual.
const guardar = (clave, valor) => { try { localStorage.setItem(clave, JSON.stringify(valor)); } catch {} };
const leer = (clave, defecto) => { try { return JSON.parse(localStorage.getItem(clave)) ?? defecto; } catch { return defecto; } };

/* ---------- SLIDERS: [grupo, valor, nombre, mínimo, máximo, salto] ---------- */
const m = MOTOS[MOTO];
const LISTA = [
  [m, "gas", "Fuerza del gas", 200, 900, 1],
  [m, "gasEnDos", "Gas en dos llantas", .3, 1, .01],
  [m, "golpe", "Clutchazo: golpe", 0, 500, 10],
  [m, "tiempoClutchazo", "Clutchazo: tiempo para repisar", .15, .8, .05],
  [m, "freno", "Fuerza del freno", 50, 500, 1],
  [m, "frenoSalvador", "Freno a los 90 grados", 100, 1500, 10],
  [m, "frenoCorte", "Freno: corta la volteada", 0, 40, 1],
  [m, "frenoDelantero", "Freno delantero", 200, 900, 10],
  [m, "frenadoExtra", "Refuerzo de frenado", 0, 8, .5],
  [m, "tiempoStoppie", "Stoppie: suavidad", .1, 1, .05],
  [m, "pedalStoppie", "Stoppie: qué tan fácil voltea", .3, 1, .05],
  [m, "ayudaStoppie", "Stoppie: ayuda", 0, 20, 1],
  [m, "equilibrioStoppie", "Stoppie: ángulo de equilibrio", 20, 55, 1],
  [m, "aireStoppie", "Stoppie: freno del aire", 0, 1, .05],
  [m, "soltarStoppie", "Stoppie: suavidad al soltar", .05, .5, .05],
  [m, "velocidadStoppie", "Stoppie: velocidad mínima", 0, 20, 1],
  [m, "frenoMotor", "Freno de motor", 0, 200, 5],
  [AJUSTES, "gravedad", "Gravedad", 4, 12, .1],
  [m, "resistenciaGiro", "Resistencia al giro", .3, 1.2, .01],
  [m, "pesoAdelante", "Centro de peso: adelante", .4, 1, .01],
  [m, "pesoAlto", "Centro de peso: alto", .5, 1.2, .01],
  [AJUSTES, "ayudaFreno", "Ayuda: calma el giro", 0, 20, .5],
  [AJUSTES, "ayudaPedales", "Ayuda: fuerza de pedales", .2, 1, .01],
  [m, "equilibrio", "Ayuda: ángulo", 20, 60, 1],
  [m, "zonaAyuda", "Ayuda: ancho de la zona", 5, 40, 1],
  [AJUSTES, "tiempoPedal", "Suavidad de pedales", .02, .5, .01],
  [AJUSTES, "suspensionDureza", "Suspensión: dureza", 2, 8, .1],
  [AJUSTES, "suspensionFreno", "Suspensión: calma rebote", .1, 1, .05],
  [AJUSTES, "agarre", "Agarre", .4, 2, .05],
  [m, "velocidadMaxima", "Velocidad máxima", 10, 40, 1],
];
const ORIGINALES = LISTA.map(([g, k]) => g[k]);
// Se recuerda lo movido. Si luego cambia ajustes.js, manda ajustes.js.
const movidos = leer("sliders", {});
LISTA.forEach(([g, k], i) => { if (movidos[k]?.original === ORIGINALES[i]) g[k] = movidos[k].valor; else delete movidos[k]; });

const sim = new Simulacion(planck, AJUSTES, m);
const dibujo = new Dibujo($("lienzo"));

const entradas = LISTA.map(([g, k, nombre, min, max, step], i) => {
  const fila = document.createElement("label"), num = document.createElement("span"), input = document.createElement("input");
  Object.assign(input, { type: "range", min, max, step, value: g[k] });
  num.textContent = g[k];
  fila.append(nombre, num, input); $("sliders").append(fila);
  input.oninput = () => {
    g[k] = Number(input.value); num.textContent = g[k];
    movidos[k] = { original: ORIGINALES[i], valor: g[k] };
    guardar("sliders", movidos); sim.aplicarAjustes();
  };
  return { input, num };
});
$("btnOriginales").onclick = () => {
  LISTA.forEach(([g, k], i) => { g[k] = ORIGINALES[i]; entradas[i].input.value = g[k]; entradas[i].num.textContent = g[k]; delete movidos[k]; });
  guardar("sliders", movidos); sim.aplicarAjustes();
};
$("btnCopiar").onclick = async () => {
  const texto = LISTA.map(([g, k]) => `${k}: ${g[k]}`).join("\n");
  let bien = false;
  try { await navigator.clipboard.writeText(texto); bien = true; } catch {
    // Plan B para cuando el juego se abre sin conexión segura.
    const t = document.createElement("textarea"); t.value = texto; document.body.append(t); t.select();
    try { bien = document.execCommand("copy"); } catch {} t.remove();
  }
  $("btnCopiar").textContent = bien ? "Copiado" : "No se pudo copiar";
  setTimeout(() => $("btnCopiar").textContent = "Copiar valores", 1500);
};
$("btnCerrarPanel").onclick = () => { $("panel").hidden = true; };

/* ---------- PANTALLAS: menu, jugando, pausa, fin, ayuda ---------- */
let pantalla = "menu", antesDeAyuda = "menu";
function mostrar(cual) {
  pantalla = document.body.dataset.pantalla = cual;
  soltar();
  document.activeElement?.blur();
  dibujo.meta = cual === "menu" || (cual === "ayuda" && antesDeAyuda === "menu") ? .62 : .3; // Dónde queda la moto en la pantalla.
}

/* ---------- PEDALES ---------- */
const dedos = { gas: new Set(), freno: new Set() };
function soltar() { dedos.gas.clear(); dedos.freno.clear(); }
for (const pedal of ["gas", "freno"]) {
  const el = $(pedal);
  el.addEventListener("pointerdown", e => { e.preventDefault(); dedos[pedal].add(e.pointerId); try { el.setPointerCapture(e.pointerId); } catch {} });
  for (const ev of ["pointerup", "pointercancel", "lostpointercapture"]) el.addEventListener(ev, e => dedos[pedal].delete(e.pointerId));
}
const TECLAS = { ArrowRight: "gas", ArrowLeft: "freno" };
addEventListener("keydown", e => {
  const tecla = e.key.toLowerCase();
  if (TECLAS[e.key]) { e.preventDefault(); if (pantalla === "jugando") dedos[TECLAS[e.key]].add("tecla"); }
  else if (e.repeat) return;
  else if (tecla === "r" && pantalla !== "menu" && pantalla !== "ayuda") reiniciar();
  else if (tecla === "p" || tecla === "escape") {
    if (pantalla === "jugando") pausar(); else if (pantalla === "pausa") mostrar("jugando"); else if (pantalla === "ayuda") mostrar(antesDeAyuda);
  }
  else if (tecla === "enter" && document.activeElement === document.body) {
    e.preventDefault();
    ({ menu: reiniciar, pausa: () => mostrar("jugando"), fin: otraVez, ayuda: () => mostrar(antesDeAyuda) })[pantalla]?.();
  }
});
addEventListener("keyup", e => { if (TECLAS[e.key]) dedos[TECLAS[e.key]].delete("tecla"); });
addEventListener("contextmenu", e => e.preventDefault());

/* ---------- PARTIDA ---------- */
const uno = n => n.toFixed(1);
const claveRecord = "record-" + MOTO, claveStoppie = "record-stoppie-" + MOTO;
const record = { rueda: leer(claveRecord, 0), stoppie: leer(claveStoppie, 0) }; // Segundos y metros.
let partida, sobrante = 0, listoDesde = 0;

function reiniciar() {
  sim.reiniciar(); delete sim.sentadoX; delete sim.haciaAdelante;
  // Lo mejor de esta partida.
  partida = { rueda: 0, stoppie: 0, nuevoRueda: false, nuevoStoppie: false, caida: 0, stoppieActual: null };
  sobrante = 0; mensajeHasta = 0;
  mostrar("jugando");
}
function pausar() { if (pantalla === "jugando" && !sim.caido) mostrar("pausa"); }
function otraVez() { if (pantalla === "fin" && performance.now() > listoDesde) reiniciar(); }

function anotarRueda(s) {
  if (s > partida.rueda) partida.rueda = s;
  if (s > record.rueda) { record.rueda = s; partida.nuevoRueda = true; }
}
function anotarStoppie({ s, m: metros }) {
  if (s < .4) return;
  mensaje(`Stoppie: ${uno(s)} s, ${Math.round(metros)} m`);
  if (metros > partida.stoppie) partida.stoppie = metros;
  if (metros > record.stoppie) { record.stoppie = metros; partida.nuevoStoppie = true; guardar(claveStoppie, metros); }
}
let ruedaGuardada = record.rueda;
function guardarRueda() { if (record.rueda > ruedaGuardada) { ruedaGuardada = record.rueda; guardar(claveRecord, record.rueda); } }

function terminar() {
  guardarRueda();
  const nuevo = partida.nuevoRueda || partida.nuevoStoppie;
  $("finTitulo").textContent = partida.nuevoRueda ? "¡Nuevo récord!" : partida.nuevoStoppie ? "¡Nuevo récord de stoppie!" : "En una rueda";
  $("finTitulo").className = nuevo ? "nuevo" : "";
  $("finNumero").textContent = uno(partida.rueda) + " s";
  $("finTexto").textContent = `Récord: ${uno(record.rueda)} s` + (partida.stoppie ? `. Mejor stoppie: ${Math.round(partida.stoppie)} m` : "");
  listoDesde = performance.now() + 250; // Evita reiniciar sin querer al ir pisando el gas.
  mostrar("fin");
}
function alMenu() {
  guardarRueda();
  sim.reiniciar(); delete sim.sentadoX; delete sim.haciaAdelante; sobrante = 0;
  verRecords(); mostrar("menu");
}
function verRecords() {
  $("recordsMenu").textContent = record.rueda ? `Récord: ${uno(record.rueda)} s en una rueda` + (record.stoppie ? ` y ${Math.round(record.stoppie)} m de stoppie` : "") : "";
}

/* ---------- BOTONES ---------- */
$("btnJugar").onclick = $("btnReiniciar").onclick = $("btnReiniciar2").onclick = reiniciar;
$("btnPausa").onclick = pausar;
$("btnSeguir").onclick = () => mostrar("jugando");
$("btnAjustes").onclick = () => { $("panel").hidden = false; mostrar("jugando"); };
$("btnEntendido").onclick = () => mostrar(antesDeAyuda);
// Un toque nuevo en cualquier parte. Levantar el dedo que venía pisando el gas no cuenta.
$("fin").addEventListener("pointerdown", e => { if (!e.target.closest(".alMenu")) { e.preventDefault(); otraVez(); } });
$("btnOtra").onclick = e => { if (e.detail === 0) otraVez(); }; // Solo teclado.
document.querySelectorAll(".alMenu").forEach(b => b.onclick = alMenu);
document.querySelectorAll(".abreAyuda").forEach(b => b.onclick = () => {
  antesDeAyuda = pantalla; mostrar("ayuda");
  document.querySelectorAll("#trucos canvas").forEach(c => dibujo.miniatura(c, Number(c.dataset.angulo), m));
});
addEventListener("blur", pausar);
document.addEventListener("visibilitychange", () => { if (document.hidden) pausar(); });
const vertical = matchMedia("(orientation: portrait) and (pointer: coarse)");
vertical.addEventListener("change", () => { if (vertical.matches) pausar(); });

/* ---------- PISTAS Y MENSAJES ---------- */
const hecho = { wheelie: false, stoppie: false };
function pista() {
  if (sim.tiempoRueda > 1) hecho.wheelie = true;
  if (sim.tiempoStoppie > .4) hecho.stoppie = true;
  if (!sim.delanteraEnPiso || !sim.traseraEnPiso || sim.caido) return "";
  if (!hecho.wheelie) return sim.velocidad < 6 ? "Mantén GAS para coger velocidad" : "Suelta y pisa GAS rápido para levantar";
  if (!hecho.stoppie) return sim.velocidad < 10 ? "Coge velocidad para el stoppie" : "Mantén FRENO para el stoppie y suelta para bajar";
  return "";
}
let mensajeHasta = 0;
function mensaje(texto) { $("mensaje").textContent = texto; mensajeHasta = performance.now() + 2200; }

/* ---------- BARRA: blanco (falta), verde (perfecto), rojo (te volteas) ---------- */
const FIN_BARRA = 80; // Grados en la punta derecha.
function barra(stoppie) {
  const eq = stoppie ? m.equilibrioStoppie : m.equilibrio, pct = g => Math.min(100, Math.max(0, g / FIN_BARRA * 100));
  const desde = pct(eq - 12), hasta = pct(eq + 12);
  $("zona").style.left = desde + "%"; $("zona").style.width = hasta - desde + "%";
  $("rojo").style.left = hasta + "%";
  $("marca").style.left = pct(stoppie ? -sim.angulo : sim.angulo) + "%";
}
function rayas(id, valor) {
  [...$(id).firstElementChild.children].forEach((r, i) => r.classList.toggle("lleno", valor > i / 4 + .01));
  $(id).classList.toggle("pisado", dedos[id].size > 0);
}

/* ---------- CICLO: la física va siempre a 120 pasos por segundo ---------- */
let antes = performance.now();
function ciclo(ahora) {
  const dt = Math.min(.1, Math.max(0, (ahora - antes) / 1000)); antes = ahora;
  const anda = (pantalla === "jugando" || pantalla === "fin") && !vertical.matches;
  if (anda) {
    sobrante += dt;
    while (sobrante >= PASO) {
      sim.paso(dedos.gas.size > 0, dedos.freno.size > 0); sobrante -= PASO;
      if (sim.caido) continue;
      anotarRueda(sim.tiempoRueda);
      // El stoppie solo cuenta si la cola vuelve al piso sin caerse.
      if (sim.tiempoStoppie > 0) partida.stoppieActual = { s: sim.tiempoStoppie, m: sim.metrosStoppie };
      else if (partida.stoppieActual && sim.traseraEnPiso) { anotarStoppie(partida.stoppieActual); partida.stoppieActual = null; }
    }
    if (sim.delanteraEnPiso) guardarRueda();
    // Se deja ver la caída un instante antes del resultado.
    if (sim.caido && pantalla === "jugando" && (partida.caida += dt) > .45) terminar();
  }
  dibujo.cuadro(sim, sobrante / PASO, dt);
  if (pantalla === "jugando") {
    const stoppie = sim.angulo < -4 && !sim.caido;
    barra(stoppie);
    $("queHace").textContent = stoppie ? "Stoppie" : "En una rueda";
    $("segundos").textContent = uno(stoppie ? sim.tiempoStoppie : sim.tiempoRueda);
    $("detalle").textContent = Math.max(0, Math.round(sim.velocidad * 3.6)) + " km/h" + (stoppie ? `, ${Math.round(sim.metrosStoppie)} m` : `. Récord: ${uno(record.rueda)} s`);
    $("pista").textContent = pista();
    $("mensaje").classList.toggle("ver", performance.now() < mensajeHasta);
    // Marco de cámara: alguien te está grabando.
    const graba = sim.tiempoRueda > 2 && !stoppie && !sim.caido, s = Math.floor(sim.tiempoRueda);
    $("visor").hidden = $("rec").hidden = !graba;
    if (graba) $("recTiempo").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    rayas("gas", sim.gas); rayas("freno", sim.freno);
  }
  requestAnimationFrame(ciclo);
}
verRecords(); mostrar("menu"); dibujo.ancla = dibujo.meta;
requestAnimationFrame(ciclo);
