/* JUEGO: une pedales, física, dibujo, pantallas, récords y panel de sliders. */

const $ = id => document.getElementById(id);

// Guardar puede fallar (modo privado). Si falla, el juego sigue igual.
const guardar = (clave, valor) => { try { localStorage.setItem(clave, JSON.stringify(valor)); } catch {} globalThis.alGuardar?.(clave); }; // alGuardar: nube.js
const leer = (clave, defecto) => { try { return JSON.parse(localStorage.getItem(clave)) ?? defecto; } catch { return defecto; } };

/* ---------- TEMPORADA: al estrenar las cuentas y el Top 100, los récords empiezan de cero UNA sola vez ---------- */
// Las compras, las monedas y lo que se ganó jugando se quedan. Subir TEMPORADA vuelve a borrar los récords de todo el mundo.
const TEMPORADA = 1;
if (leer("temporada", 0) < TEMPORADA) {
  const viejos = Object.keys(localStorage).filter(k => k === "record" || k.startsWith("record-")), rueda = Math.max(0, ...viejos.filter(k => !k.startsWith("record-stoppie-")).map(k => Number(leer(k, 0)) || 0));
  if (viejos.length) { // Lo que dependía de esos récords queda anotado aparte antes de borrarlos.
    if (rueda >= AJUSTES.premioMoto) guardar("liberada", true);
    guardar("mejorVida", Math.max(rueda, leer("mejorVida", 0)));
    if (!leer("hecho", null)) guardar("hecho", { wheelie: rueda > 1, stoppie: viejos.some(k => k.startsWith("record-stoppie-") && leer(k, 0) > 0) });
    if (!leer("partidas", 0)) guardar("partidas", 3);
    if (!leer("compradas", null)) guardar("compradas", Object.fromEntries(Object.keys(MOTOS).filter(id => MOTOS[id].precio && (leer("record-" + id, 0) > 0 || leer("record-stoppie-" + id, 0) > 0 || leer("moto", "") === id)).map(id => [id, true])));
  }
  for (const k of [...viejos, "registro", "mejor", "guardadas"]) localStorage.removeItem(k); // Las partidas a medias traían los segundos viejos.
  guardar("temporada", TEMPORADA);
}

/* ---------- MODO CREADOR: se prende con su código (llave.js) ---------- */
// Sale "Ajustar física", valen los sliders movidos y todo es gratis: motos, tuning, pintas, placa, mejoras y equipo.
const creador = Llave.vale(leer("creador", ""));
// Lo que se pone en modo creador se guarda aparte, para que al apagarlo quede todo como estaba.
const suya = clave => creador ? "creador-" + clave : clave;
const leerSuya = clave => leer(suya(clave), leer(clave, {}));
const saldo = () => conMoneda(creador ? "∞" : monedero);

/* ---------- SLIDERS: [grupo, valor, nombre, mínimo, máximo, salto] ---------- */
// Lo último que se eligió. m es siempre la moto que se está usando.
const IDS = Object.keys(MOTOS);
// La moto secreta se libera una sola vez y queda para siempre. Un récord viejo que ya pasó la meta también vale.
let liberada = leer("liberada", false) || IDS.some(id => leer("record-" + id, 0) >= AJUSTES.premioMoto);
// Las motos con precio se compran en el Taller (taller.js). La primera vez, a cada quien le quedan las que ya había usado.
let compradas = leer("compradas", null);
if (!compradas) {
  const usadas = leer("guardadas", []), ya = id => leer("record-" + id, 0) > 0 || leer("record-stoppie-" + id, 0) > 0 || leer("moto", "") === id || (Array.isArray(usadas) && usadas.some(p => p?.moto === id));
  compradas = Object.fromEntries(IDS.filter(id => MOTOS[id].precio && ya(id)).map(id => [id, true])); guardar("compradas", compradas);
}
// Las legendarias (La Berraca y La Fiera) van en su propia clave. La primera vez, un récord que ya pasó la meta también vale.
const metaDe = id => AJUSTES[MOTOS[id].secreta], SECRETAS = IDS.filter(id => MOTOS[id].secreta).sort((a, b) => metaDe(a) - metaDe(b));
let liberadas = leer("liberadas", null);
if (!liberadas) { const mejor = Math.max(...IDS.map(id => leer("record-" + id, 0))); liberadas = Object.fromEntries(SECRETAS.filter(id => id !== "laSuper" && mejor >= metaDe(id)).map(id => [id, true])); guardar("liberadas", liberadas); }
const ganada = id => id === "laSuper" ? liberada : !!liberadas[id];
const cerrada = id => creador ? false : MOTOS[id].secreta ? !ganada(id) : !!MOTOS[id].precio && !compradas[id];
// Las mejoras de cada moto (mejoras.js y tunear.js).
const mejoras = leerSuya("mejoras"), tuneada = id => Object.values(mejoras[id] || {}).some(n => n > 0);
const motoGuardada = () => { const id = leer("moto", ""); return IDS.includes(id) && !cerrada(id) ? id : "la450"; };
let MOTO = motoGuardada();
let quien = PERSONAJES.find(p => p.id === ({ vale: "lina" })[leer("personaje", "")] || p.id === leer("personaje", "")) || PERSONAJES[0];
let m = MOTOS[MOTO];
const lista = m => [
  [m, "gas", "Fuerza del gas", 200, 1100, 1],
  [m, "gasEnDos", "Gas en dos llantas", .3, 1, .01],
  [m, "golpe", "Clutchazo: golpe", 0, 500, 10],
  [m, "tiempoClutchazo", "Clutchazo: tiempo para repisar", .15, .8, .05],
  [m, "freno", "Fuerza del freno", 50, 500, 1],
  [m, "frenoSalvador", "Freno a los 90 grados", 100, 1800, 10],
  [m, "frenoCorte", "Freno: corta la volteada", 0, 40, 1],
  [m, "frenoDelantero", "Freno delantero", 200, 1500, 10],
  [m, "frenadoExtra", "Refuerzo de frenado", 0, 8, .5],
  [m, "tiempoStoppie", "Endo: suavidad", .1, 1, .05],
  [m, "pedalStoppie", "Endo: qué tan fácil voltea", .3, 1, .05],
  [m, "ayudaStoppie", "Endo: ayuda", 0, 20, 1],
  [m, "equilibrioStoppie", "Endo: ángulo de equilibrio", 20, 55, 1],
  [m, "aireStoppie", "Endo: freno del aire", 0, 1, .05],
  [m, "soltarStoppie", "Endo: suavidad al soltar", .05, .5, .05],
  [m, "velocidadStoppie", "Endo: velocidad mínima", 0, 20, 1],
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
  [AJUSTES, "enemigos", "Enemigos: 1 = salen, 0 = no", 0, 1, 1],
  [AJUSTES, "premioBeso", "Premio del beso: segundos", 3, 90, 1],
  [AJUSTES, "premioNoche", "Premio de la noche: segundos", 3, 120, 1],
  [AJUSTES, "premioFan", "Premio de la copiloto: segundos", 3, 100, 1],
  [AJUSTES, "premioPoder", "El piloto se transforma: segundos", 3, 120, 1],
  [AJUSTES, "enemigoInicial", "Primer enemigo: 0 se turnan, 1 helicóptero, 2 Botella, 3 tombos, 4 Uñas", 0, 4, 1],
  [AJUSTES, "descansoMin", "Eventos: descanso mínimo, segundos", 5, 40, 1],
  [AJUSTES, "descansoMax", "Eventos: descanso máximo, segundos", 5, 60, 1],
  [AJUSTES, "energiaMin", "Energizante: mínimo de segundos", 5, 60, 1],
  [AJUSTES, "energiaMax", "Energizante: máximo de segundos", 0, 60, 1],
  [AJUSTES, "turboFuerza", "Turbo: qué tan duro empuja", .3, 2, .1],
  [AJUSTES, "turboTope", "Turbo: velocidad máxima", 1, 1.6, .05],
  [AJUSTES, "turboDura", "Turbo: segundos", 1, 6, .5],
  [AJUSTES, "trucoPulso", "Truco: ayuda estando parado", .3, 1, .05],
  [AJUSTES, "trucoPuntos", "Truco: por cuánto valen los puntos", 1, 4, .5],
  [AJUSTES, "monedas", "Monedas en cada grupo", 0, 20, 1],
  [AJUSTES, "viejita", "Viejita: 1 = sale, 0 = no", 0, 1, 1],
  [AJUSTES, "viejitaAviso", "Viejita: segundos de aviso", 1.2, 4, .1],
  [AJUSTES, "viejitaFreno", "Viejita: cuánto hay que frenar", .03, .6, .01],
  [AJUSTES, "botellaGolpe", "Botellas: qué tanto bajan la rueda", 0, 9, .5],
  [AJUSTES, "domiciliario", "Domiciliario: 1 = pasa, 0 = no", 0, 1, 1],
  [AJUSTES, "ladronPaciencia", "Ladrón: paciencia", .5, 4, .1],
  [AJUSTES, "ladronJalon", "Ladrón: fuerza del jalón", 0, 8, .5],
  [AJUSTES, "patrullaPaciencia", "Patrulla: paciencia", .8, 4, .1],
  [AJUSTES, "resbalon", "Aguapanela: qué tanto bambolea", 0, 8, .5],
  [AJUSTES, "reductorAlto", "Altura de los policías acostados", 0, .2, .01],
  [m, "velocidadMaxima", "Velocidad máxima", 10, 40, 1],
];
// Se recuerda lo movido en cada moto. Si luego cambia ajustes.js, manda ajustes.js.
// Los que no son el creador juegan con los valores de ajustes.js.
$("btnAjustes").hidden = !creador;
const movidos = leer("sliders", {});
const clave = (id, g, k) => g === AJUSTES || id === "la450" ? k : id + "." + k;
const ORIGINALES = {};
for (const id of IDS) ORIGINALES[id] = lista(MOTOS[id]).map(([g, k]) => g[k]);
for (const id of IDS) lista(MOTOS[id]).forEach(([g, k], i) => {
  const c = clave(id, g, k);
  if (!creador) return; // Lo movido no se borra: vuelve al entrar al modo creador.
  if (movidos[c]?.original === ORIGINALES[id][i]) g[k] = movidos[c].valor; else delete movidos[c];
});

const sim = new Simulacion(planck, AJUSTES, m);
const dibujo = new Dibujo($("lienzo"));
const enemigos = new Enemigos(AJUSTES);
enemigos.puerta = x => dibujo.escenario.puerta(x, dibujo.escala); // De dónde sale la viejita.
enemigos.regalos = leer("regalos", 2); // Las dos primeras latas de la vida van por la casa, para que se aprenda cómo funciona.
const sonido = new Sonido(leer("silencio", false), leer("musica", true));

let LISTA, entradas;
function armarSliders() {
  LISTA = lista(m); $("sliders").replaceChildren();
  $("nombreMoto").textContent = "Física: " + m.nombre;
  entradas = LISTA.map(([g, k, nombre, min, max, step], i) => {
    const fila = document.createElement("label"), num = document.createElement("span"), input = document.createElement("input");
    Object.assign(input, { type: "range", min, max, step, value: g[k] });
    num.textContent = g[k];
    fila.append(nombre, num, input); $("sliders").append(fila);
    input.oninput = () => {
      g[k] = Number(input.value); num.textContent = g[k];
      movidos[clave(MOTO, g, k)] = { original: ORIGINALES[MOTO][i], valor: g[k] };
      guardar("sliders", movidos); sim.aplicarAjustes();
    };
    return { input, num };
  });
}
$("btnOriginales").onclick = () => {
  LISTA.forEach(([g, k], i) => { g[k] = ORIGINALES[MOTO][i]; entradas[i].input.value = g[k]; entradas[i].num.textContent = g[k]; delete movidos[clave(MOTO, g, k)]; });
  guardar("sliders", movidos); sim.aplicarAjustes();
};
$("btnCopiar").onclick = async () => {
  const texto = m.nombre + "\n" + LISTA.map(([g, k]) => `${k}: ${g[k]}`).join("\n");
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

/* ---------- PANTALLAS: menu, elegir, jugando, pausa, fin, ayuda, records, guardadas ---------- */
let mapa = "barrio"; // Dónde se está rodando: "barrio", "chill" (chill.js) o "sinbajar" (sinbajar.js).
let pantalla = "menu", antesDeAyuda = "menu";
function mostrar(cual) {
  pantalla = document.body.dataset.pantalla = cual;
  soltar();
  document.activeElement?.blur();
  dibujo.meta = .3; // Dónde queda la moto a lo ancho. En el menú va en la mitad (ver ciclo).
}

/* ---------- PEDALES ---------- */
const dedos = { gas: new Set(), freno: new Set() };
function soltar() { dedos.gas.clear(); dedos.freno.clear(); }
for (const pedal of ["gas", "freno"]) {
  const el = $(pedal);
  el.addEventListener("pointerdown", e => { e.preventDefault(); dedos[pedal].add(e.pointerId); try { el.setPointerCapture(e.pointerId); } catch {} });
  for (const ev of ["pointerup", "pointercancel", "lostpointercapture"]) el.addEventListener(ev, e => dedos[pedal].delete(e.pointerId));
}
// El turbo: un toque gasta una lata.
function turbo() { if (pantalla === "jugando" && espera <= 0) Energia.soltar(enemigos, sim); }
$("turbo").addEventListener("pointerdown", e => { e.preventDefault(); turbo(); });
$("truco").addEventListener("pointerdown", e => { e.preventDefault(); truco(); }); // trucos.js
let energiaVista = "";
function verEnergia() {
  const e = enemigos, ver = e.latas + " " + (e.molesta ? "!" : "") + Math.round(40 * e.turbo / AJUSTES.turboDura); if (ver === energiaVista) return; energiaVista = ver;
  [...$("energia").children].forEach((r, i) => { const lleno = i < e.latas ? 1 : i === e.latas ? e.turbo / AJUSTES.turboDura : 0; r.style.setProperty("--lleno", lleno * 100 + "%"); });
  $("turbo").classList.toggle("listo", e.latas > 0 && !e.turbo); $("turbo").classList.toggle("volate", e.latas > 0 && e.molesta); $("turbo").classList.toggle("prendido", e.turbo > 0);
  if (e.regalos !== leer("regalos", 2)) guardar("regalos", e.regalos);
}
const TECLAS = { ArrowRight: "gas", ArrowLeft: "freno" };
addEventListener("keydown", e => {
  if (["placaTexto", "apodo"].includes(e.target.id)) { if (e.key === "Escape" || (e.key === "Enter" && e.target.id === "placaTexto")) e.target.blur(); return; } // Está escribiendo la placa.
  const tecla = e.key.toLowerCase();
  if (TECLAS[e.key]) { e.preventDefault(); if (pantalla === "elegir" && !e.repeat) cambiarMoto(e.key === "ArrowRight" ? 1 : -1); if (pantalla === "pintar" && !e.repeat) cambiarMotoPintar(e.key === "ArrowRight" ? 1 : -1); if (pantalla === "jugando") dedos[TECLAS[e.key]].add("tecla"); }
  else if (e.repeat) return;
  else if (e.key === "ArrowUp" || e.key === " ") { if (pantalla === "jugando") { e.preventDefault(); turbo(); } }
  else if (e.key === "ArrowDown" || tecla === "t") { if (pantalla === "jugando") { e.preventDefault(); truco(); } }
  else if (tecla === "m") cambiarSonido();
  else if (tecla === "r" && ["jugando", "pausa", "fin"].includes(pantalla)) reiniciar();
  else if (tecla === "p" || tecla === "escape") {
    if (pantalla === "jugando") pausar(); else if (pantalla === "pausa") mostrar("jugando"); else if (pantalla === "ayuda") mostrar(antesDeAyuda); else if (pantalla === "pintar") salirPintar(); else if (["elegir", "mapas", "instalar", "records", "guardadas", "taller", "misiones", "tabla", "micuenta"].includes(pantalla)) alMenu();
  }
  else if (tecla === "enter" && document.activeElement === document.body) {
    e.preventDefault();
    ({ menu: elegir, elegir: arrancar, mapas: () => rodar(MAPAS[leer("mapa", "barrio")] ? leer("mapa", "barrio") : "barrio"), taller: alMenu, pintar: salirPintar, pausa: () => mostrar("jugando"), fin: otraVez, instalar: alMenu, records: alMenu, misiones: alMenu, tabla: alMenu, micuenta: alMenu, guardadas: alMenu, ayuda: () => mostrar(antesDeAyuda) })[pantalla]?.();
  }
});
addEventListener("keyup", e => { if (TECLAS[e.key]) dedos[TECLAS[e.key]].delete("tecla"); });
addEventListener("contextmenu", e => e.preventDefault());

/* ---------- SIN ZOOM: el iPhone agranda la pantalla con el doble toque o con dos dedos ---------- */
// Los botones, los sliders y los menús quedan por fuera, para que sigan respondiendo normal.
const TOQUE_LIBRE = "button, a, input, #panel, .pantalla";
for (const ev of ["touchstart", "touchmove", "touchend"]) document.addEventListener(ev, e => { if (e.cancelable && !e.target.closest?.(TOQUE_LIBRE)) e.preventDefault(); }, { passive: false });
for (const ev of ["gesturestart", "gesturechange", "dblclick"]) document.addEventListener(ev, e => e.preventDefault(), { passive: false });

/* ---------- PARTIDA ---------- */
const uno = n => n.toFixed(1).replace(".", ","); // En español, los decimales van con coma.
let claveRecord, claveStoppie, ruedaGuardada;
const record = { rueda: 0, stoppie: 0 }; // Segundos y metros, de la moto que se está usando.
let partida, sobrante = 0, listoDesde = 0, espera = 0; // espera: la cuenta de 3 al seguir una partida guardada.

function reiniciar() {
  if (cerrada(MOTO)) return;
  guardarMonedas();
  borrarPartida(partida?.id); espera = 0;
  sim.reiniciar(); delete sim.sentadoX; delete sim.haciaAdelante;
  // Lo mejor de esta partida.
  partida = { id: Date.now(), rueda: 0, stoppie: 0, nuevoRueda: false, nuevoStoppie: false, caida: 0, stoppieActual: null };
  sobrante = 0; mensajeHasta = 0; ultimoGrito = 0; enemigos.reiniciar(); Trucos.reiniciar(); Muertazo.reiniciar(); SinBajar.nueva(); if (mapa === "sinbajar") Sombra.nueva(sim); sonido.nueva(); $("casco").className = "";
  mostrar("jugando");
}
function pausar() { if (pantalla === "jugando" && !sim.caido) { guardarPartida(); mostrar("pausa"); } }
function otraVez() { if (pantalla === "fin" && performance.now() > listoDesde) reiniciar(); }

function anotarRueda(s) {
  if (s > partida.rueda) partida.rueda = s;
  if (s > record.rueda) { record.rueda = s; partida.nuevoRueda = true; }
}
function anotarStoppie({ s, m: metros }) {
  if (s < .4) return;
  Misiones.poner("stoppie", metros); Puntos.stoppie(partida, metros); Puntos.endo(metros);
  if (metros > record.stoppie) mensaje(`¡Qué endo! ${uno(metros)} m`);
  if (metros > partida.stoppie) partida.stoppie = metros;
  if (metros > record.stoppie) { record.stoppie = metros; partida.nuevoStoppie = true; guardar(claveStoppie, metros); guardar("registro", { ...leer("registro", {}), [MOTO]: { ...leer("registro", {})[MOTO], stoppieTuneado: tuneada(MOTO) } }); }
}
// El monedero: las monedas que quedan por gastar.
let monedero = leer("monedero", 0);
function guardarMonedas() { const nuevas = enemigos.ganadas - (partida?.cobradas || 0); if (!partida || nuevas <= 0) return; partida.cobradas = enemigos.ganadas; monedero += nuevas; guardar("monedero", monedero); }
function guardarRueda() { guardarMonedas(); if (partida) Puntos.rueda(partida.rueda); Misiones.guardar(); if (record.rueda > ruedaGuardada) { ruedaGuardada = record.rueda; guardar(claveRecord, record.rueda); guardar("registro", { ...leer("registro", {}), [MOTO]: { ...leer("registro", {})[MOTO], piloto: quien.id, fecha: Date.now(), tuneada: tuneada(MOTO) } }); } }
// Aguantó los segundos de una moto que no se vende: queda guardada de una vez.
function liberarMoto(id) {
  if (id === "laSuper") { liberada = true; guardar("liberada", true); } else { liberadas[id] = true; guardar("liberadas", liberadas); }
  partida.libero = id; celebrar(MOTOS[id].nombre + " 🏍️");
  if (sonido.ctx && !sonido.callado) sonido.campanas([523, 659, 784, 1047, 1319], .1);
}

function celebrar(que) { enemigos.gano = que; enemigos.libera = 4; }
// Las monedas por aguantar: 50 a los 50 s, 100 a los 100 s, 150 a los 150 s... Cada una, una vez por partida.
function pagarAguante(s) {
  const cada = AJUSTES.aguanteCada, va = partida.aguante || 0; if (creador || !(cada > 0) || s < cada * (va + 1)) return;
  const n = AJUSTES.aguanteMonedas * (va + 1); partida.aguante = va + 1; partida.premio = (partida.premio || 0) + n; monedero += n; guardar("monedero", monedero);
  mensaje(`¡${cada * (va + 1)} segundos! +${n} monedas`);
}
// Lo que se gana aguantando y no se vende (lujos.js). Se celebra una sola vez en la vida.
const POR_AGUANTE = [[EXCLUSIVAS.oro, "la pintura Oro puro ✨"], [EXCLUSIVAS.esmeralda, "la pintura Esmeralda 💎"], [NEONES.leyenda, "el Aura legendaria 👑"]];
function verPorAguante(s) { for (const [q, nombre] of POR_AGUANTE) { const clave = q === EXCLUSIVAS.oro ? "¡Te ganaste la pintura Oro puro!" : "gano-" + q.nombre; if (s >= q.meta && !vistos[clave]) { yaVisto(clave); if (!creador) celebrar(nombre); } } }

// Lo que se dice al caer, según cuántos segundos aguantó.
const comoTeFue = s => s < 2 ? "¡Uy, pa'l piso!" : s < 6 ? "Ahí vas cogiendo, parce" : s < 15 ? "¡Eso, qué nota!" : "¡Puro Bike Life!";
// Los gritos cuando vas aguantando en una rueda: [segundos, frase]. Cada uno, una vez por partida.
const GRITOS = [[10, "¡Puro Bike Life!"], [30, "¡Sos una leyenda!"], [60, "¡El Bike Life sos vos!"]];
let ultimoGrito = 0, antesX = 0;
// Lo que se gana jugando: escaparse 10 veces da la pintura Marrano, y 60 s en una rueda, la Oro puro.
function contarEscapes() {
  const e = enemigos, van = e.volados + e.salvadas + e.botados; if (van <= e.contados) return;
  const antes = leer("escapes", 0), total = antes + van - e.contados; e.contados = van; guardar("escapes", total);
  if (antes < EXCLUSIVAS.marrano.meta && total >= EXCLUSIVAS.marrano.meta) mensajeUnaVez("¡Te ganaste la pintura Marrano! 🐷");
}
function animar() {
  if (mapa === "sinbajar") return; // Lo suyo va en SinBajar.cuadro.
  if (mapa !== "chill") { contarEscapes(); Misiones.mirar(sim, enemigos, partida); Puntos.mirar(sim, enemigos, partida); verPorAguante(sim.tiempoRueda); Retos.mirar(); }
  const x = sim.chasis.getPosition().x, s = sim.tiempoRueda;
  const callado = ["patrulla", "ladron", "beso", "botellas", "parceros"].includes(enemigos.tipo) || enemigos.libera > 0 || enemigos.domi || enemigos.vieja || (enemigos.fan && enemigos.fan.sube < 2.8); // Ahí los que gritan son ellos.
  for (const [cuando, frase] of GRITOS) if (s >= cuando && ultimoGrito < cuando) { ultimoGrito = cuando; if (!callado) mensaje(frase); }
  // Pasó un policía acostado sin bajar la rueda.
  const paso = s > 1 && sim.enRueda && x > antesX && sim.reductores(antesX - 3, x - 3).length > 0; if (mapa !== "chill") Retos.policias(s, paso); // retos.js
  if (paso) { Misiones.sumar("policias", 1); if (!callado) mensajeUnaVez("¡Pasaste el policía en una!"); }
  antesX = x;
}

function terminar() {
  sonido.final(partida.nuevoRueda || partida.nuevoStoppie);
  contarPartida(); const mejorPartida = Puntos.cerrar(partida);
  guardarRueda(); borrarPartida(partida.id);
  const nuevo = partida.nuevoRueda || partida.nuevoStoppie;
  $("finTitulo").textContent = partida.nuevoRueda ? "¡Qué chimba! Nuevo récord" : partida.nuevoStoppie ? "¡Qué chimba de endo! Nuevo récord" : comoTeFue(partida.rueda);
  if (enemigos.detenido) $("finTitulo").textContent = enemigos.ladron ? (nuevo ? "¡Te robaron, pero hay récord!" : "¡Te robaron la nave!") : nuevo ? "¡Te agarraron, pero hay récord!" : "¡Te agarraron los tombos!";
  if (enemigos.atropello) $("finTitulo").textContent = nuevo ? "¡Le diste a la viejita, pero hay récord!" : "¡Atropellaste a la viejita!";
  if (partida.libero) $("finTitulo").textContent = `¡Te ganaste ${(MOTOS[partida.libero] || MOTOS.laSuper).nombre}! Tocá Cambiar`;
  $("finTitulo").className = nuevo || partida.libero ? "nuevo" : "";
  $("finNumero").innerHTML = uno(partida.rueda) + "<small>s</small>";
  // Una sola línea: datos y premios.
  const escapes = enemigos.volados + enemigos.salvadas, premios = (enemigos.viejitas ? "👵" : "") + (enemigos.besado ? "💋" : "") + (enemigos.fan?.sube ? "💃" : "") + (enemigos.noche ? "🌃" : "") + (enemigos.vinieron ? "🤘" : "") + (enemigos.cambio ? enemigos.poder?.icono || "" : "") + (partida.libero ? "🏍️" : "") + (Misiones.cumplidas ? "🎯" : "");
  $("finTexto").innerHTML = [`${mejorPartida ? "⭐ " : ""}${Puntos.texto(partida.puntos || 0)} puntos`, `Récord ${uno(record.rueda)} s`, partida.stoppie && `Endo ${uno(partida.stoppie)} m`, escapes && `${escapes} ${escapes === 1 ? "escape" : "escapes"}`, (enemigos.ganadas || partida.premio) && `<i class="moneda"></i>${enemigos.ganadas + (partida.premio || 0)}`, premios].filter(Boolean).map(t => `<span>${t}</span>`).join("");
  invitarFin(mejorPartida);
  listoDesde = performance.now() + 250; // Evita reiniciar sin querer al ir pisando el gas.
  mostrar("fin");
}
function alMenu() {
  guardarRueda(); espera = 0;
  Trucos.reiniciar(); Muertazo.reiniciar();
  if (partida) partida.id = 0; // Lo guardado se queda guardado aunque empiece otra.
  if (cerrada(MOTO)) MOTO = motoGuardada();
  usarMapa("barrio"); ponerMoto(); enemigos.reiniciar(); // El menú siempre es en el barrio.
  sim.reiniciar(); delete sim.sentadoX; delete sim.haciaAdelante; sobrante = 0;
  verRecords(); verGuardadas(); verBotonTaller(); verBotonMisiones(); mostrar("menu"); Nube.aplicar();
}
function verRecords() {
  $("recordsMenu").textContent = record.rueda ? `Récord ${uno(record.rueda)} s` : "Récords";
}

/* ---------- ELEGIR PILOTO Y MOTO ---------- */
for (const p of PERSONAJES) {
  const b = document.createElement("button"); b.className = "tarjeta"; b.dataset.id = p.id; b.style.background = p.fondo; b.setAttribute("aria-label", p.nombre + ". " + p.rol);
  b.innerHTML = `<span class="muneco"><img src="arte/${p.id}.png" alt=""></span><strong>${p.nombre}</strong>`;
  b.onclick = () => { quien = p; guardar("personaje", p.id); verEleccion(); };
  $("personajes").append(b);
}
// Pone en el juego la moto elegida, con sus récords y sus sliders.
function ponerMoto() {
  Trucos.reiniciar(); Muertazo.reiniciar();
  m = MOTOS[MOTO]; [sim.m, sim.a] = Mejoras.poner(m, AJUSTES, mejoras[MOTO]);
  if (mapa === "chill") sim.a = Chill.pista(sim.a); else if (mapa === "sinbajar") sim.a = SinBajar.pista(sim.a);
  sim.reiniciar(); delete sim.sentadoX; delete sim.haciaAdelante; sobrante = 0;
  claveRecord = "record-" + MOTO; claveStoppie = "record-stoppie-" + MOTO;
  record.rueda = ruedaGuardada = leer(claveRecord, 0); record.stoppie = leer(claveStoppie, 0);
  armarSliders();
}
function cambiarMoto(salto) {
  MOTO = IDS[(IDS.indexOf(MOTO) + salto + IDS.length) % IDS.length];
  if (!cerrada(MOTO)) guardar("moto", MOTO);
  ponerMoto(); verEleccion();
}
// Las mejoras también se notan en las barras.
function barraDe(k) { const { motor = 0, suspension = 0 } = mejoras[MOTO] || {}; return Math.max(5, Math.min(100, m.barras[k] + (k === "velocidad" ? 5 * motor : k === "fuerza" ? 3 * motor : k === "dificultad" ? -6 * suspension : 0))); }
// El piloto escogido, en grande y de cuerpo entero.
function verPiloto() {
  const caja = $("piloto"), [nombre, rol, muneco] = caja.children;
  caja.style.background = quien.fondo; caja.style.color = quien.letra; nombre.textContent = quien.nombre; rol.textContent = quien.rol;
  muneco.innerHTML = `<img src="arte/${quien.id}.png" alt="">` + Pintas.retrato(quien); muneco.classList.toggle("vestido", !!Pintas.de(quien));
  $("btnGafas").hidden = !quien.gafas; $("btnGafas").setAttribute("aria-pressed", Pintas.conGafas);
}
function verEleccion() {
  dibujo.personaje = Pintas.vestir(quien); verPiloto();
  document.querySelectorAll(".tarjeta").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === quien.id));
  const oculta = cerrada(MOTO) && !!m.secreta, seVende = cerrada(MOTO) && !oculta, falta = seVende ? m.precio - monedero : 0;
  $("motoNombre").textContent = oculta ? "???" : m.nombre; $("btnArrancar").disabled = oculta || falta > 0;
  $("btnArrancar").innerHTML = seVende ? (falta > 0 ? conMoneda(m.precio) : textoCompra(MOTO)) : "¡Hágale!";
  $("btnArrancar").classList.toggle("compra", seVende);
  $("motoRecord").textContent = seVende ? (falta > 0 ? `Te faltan ${falta} monedas` : "¡Ya te alcanza!") : oculta ? `Aguantá ${metaDe(MOTO)} s y es tuya` : record.rueda ? `Récord ${uno(record.rueda)} s` : "Sin récord";
  for (const k in m.barras) $("barra-" + k).style.width = (oculta ? 0 : barraDe(k)) + "%";
  if (pantalla === "elegir") dibujo.miniatura($("motoDibujo"), 0, m, true, oculta);
}
function elegir() { guardarRueda(); mostrar("elegir"); verEleccion(); }
$("motoAntes").onclick = () => cambiarMoto(-1);
$("motoDespues").onclick = () => cambiarMoto(1);
// Si la moto todavía no es de uno, el botón la compra; si ya es, arranca.
function arrancar() { if (cerrada(MOTO) && m.precio) { if (comprarMoto(MOTO, verEleccion)) guardar("moto", MOTO); } else if (!cerrada(MOTO)) abrirMapas(); }
$("btnArrancar").onclick = arrancar;

/* ---------- MAPAS: dónde se va a rodar ---------- */
const MAPAS = { barrio: ["El barrio", "Con tombos, premios y récords"], chill: ["Chill Bikelife", "Sin enemigos, pa' ensayar tus motos"], sinbajar: ["Sin Bajarla", "Barrio Antioquia: si la bajás, perdiste"] };
// Cambia las reglas y el fondo. Después hay que llamar a ponerMoto, para que coja la otra carretera.
function usarMapa(cual) {
  mapa = document.body.dataset.mapa = cual; enemigos.a = cual !== "barrio" ? Chill.calma(AJUSTES) : AJUSTES; dibujo.escenario.mapa = cual;
  $("btnReiniciar2").textContent = cual === "chill" ? "Cambiar moto" : "Reiniciar"; $("btnSalirPausa").textContent = cual !== "barrio" ? "Salir" : "Guardar y salir";
}
function rodar(cual) { if (cerrada(MOTO)) return; guardar("mapa", cual); usarMapa(cual); ponerMoto(); reiniciar(); if (cual === "chill") mensajeUnaVez("Aquí nada cuenta: ¡a disfrutar!"); if (cual === "sinbajar") mensajeUnaVez("Levantala y no la bajés: ahí se acaba"); }
for (const id in MAPAS) {
  const b = document.createElement("button"); b.className = "mapa"; b.innerHTML = `<canvas></canvas><strong>${MAPAS[id][0]}</strong><small>${MAPAS[id][1]}</small>`;
  b.onclick = () => rodar(id); $("listaMapas").append(b);
}
// La foto de cada mapa es el mismo fondo del juego, en chiquito.
function verMapas() {
  const E = dibujo.escenario, antes = [E.mapa, E.noche], quieto = { altura: () => 0, reductores: () => [], a: AJUSTES };
  Object.keys(MAPAS).forEach((id, i) => {
    const l = $("listaMapas").children[i].firstChild, dpr = Math.min(devicePixelRatio || 1, 2), c = l.getContext("2d"); l.width = l.clientWidth * dpr; l.height = l.clientHeight * dpr;
    const z = Math.max(l.width / E.ancho, l.height / (E.alto * .8)); c.setTransform(z, 0, 0, z, 0, l.height - E.alto * z * .92); E.mapa = id; E.noche = 0;
    E.fondo(c, { chill: 9, sinbajar: 14 }[id] || 2, dibujo.escala, E.alto * .735, 0, id === "chill" ? x => 2.2 * Math.sin((x - 9) / 5.5) : () => 0, id === "chill" ? 1.2 : 0, quieto);
  });
  [E.mapa, E.noche] = antes;
}
$("btnMapasVolver").onclick = () => elegir();
function abrirMapas() { mostrar("mapas"); verMapas(); }
addEventListener("resize", () => { if (pantalla === "mapas") verMapas(); });
addEventListener("resize", () => { if (pantalla === "elegir") verEleccion(); });
document.fonts?.ready.then(() => { if (pantalla === "elegir") verEleccion(); });

/* ---------- SONIDO ---------- */
function verSonido() { $("btnSonido").setAttribute("aria-pressed", sonido.callado); }
function cambiarSonido() { sonido.callar(!sonido.callado); guardar("silencio", sonido.callado); verSonido(); sonido.tic(); }
$("btnSonido").onclick = cambiarSonido; verSonido();
function verMusica() { $("btnMusica").setAttribute("aria-pressed", !sonido.conMusica); }
$("btnMusica").onclick = () => { sonido.ponerMusica(!sonido.conMusica); guardar("musica", sonido.conMusica); verMusica(); }; verMusica();
// Cualquier toque lo despierta: el iPhone no deja sonar antes, y a veces lo apaga (una llamada, por ejemplo).
for (const ev of ["pointerup", "touchend", "click", "keydown"]) addEventListener(ev, () => sonido.despertar(), true);
addEventListener("click", e => { if (e.target.closest("button:not(#btnSonido):not(#turbo)")) sonido.tic(); });
document.addEventListener("visibilitychange", () => { if (document.hidden) sonido.dormir(); });

/* ---------- BOTONES ---------- */
let toques = 0, ultimoToque = 0;
$("logo").onclick = async () => {
  const t = performance.now(); toques = t - ultimoToque < 700 ? toques + 1 : 1; ultimoToque = t;
  if (toques !== 7) return;
  const v = creador ? "" : await Llave.prueba(prompt("Código") || "").catch(() => null); if (v === null) return;
  guardar("creador", v); $("recordsMenu").textContent = creador ? "Modo creador apagado" : "¡Todo gratis, patrón! 😎";
  setTimeout(() => location.reload(), 1200);
};
$("btnJugar").onclick = $("btnCambiar").onclick = elegir;
$("btnReiniciar2").onclick = () => mapa === "chill" ? elegir() : reiniciar();
$("btnPausa").onclick = pausar;
$("btnSeguir").onclick = () => mostrar("jugando");
$("btnAjustes").onclick = () => { $("panel").hidden = false; mostrar("jugando"); };
$("btnEntendido").onclick = () => mostrar(antesDeAyuda);
// Un toque nuevo en cualquier parte. Levantar el dedo que venía pisando el gas no cuenta.
$("fin").addEventListener("pointerdown", e => { if (!e.target.closest(".alMenu, #btnCambiar, #btnInvita")) { e.preventDefault(); otraVez(); } });
$("btnOtra").onclick = e => { if (e.detail === 0) otraVez(); }; // Solo teclado.
document.querySelectorAll(".alMenu").forEach(b => b.onclick = alMenu);
document.querySelectorAll(".abreAyuda").forEach(b => b.onclick = () => {
  antesDeAyuda = pantalla; mostrar("ayuda");
  document.querySelectorAll("#trucos canvas").forEach(c => dibujo.miniatura(c, Number(c.dataset.angulo), m, false, false, false, c.dataset.truco ? 1 : 0));
});
addEventListener("blur", pausar);
document.addEventListener("visibilitychange", () => { if (document.hidden) pausar(); });
const vertical = matchMedia("(orientation: portrait) and (pointer: coarse)");
vertical.addEventListener("change", () => { if (vertical.matches) pausar(); });

/* ---------- PISTAS Y MENSAJES ---------- */
// Cada aviso sale una sola vez en la vida y no vuelve: tanta letra distraía. Los ya vistos quedan en la clave "vistos".
const APRENDER = [...Muertazo.AVISOS, "Mantené GAS pa' coger velocidad", "Soltá y pisá GAS rapidito"];
const vistos = leer("vistos", {});
function yaVisto(texto) { if (!vistos[texto]) { vistos[texto] = 1; guardar("vistos", vistos); } }
let avisoActual = "", avisoDesde = 0;
function pista() {
  if (mapa === "sinbajar") return SinBajar.aviso(sim); // Cortos y siempre: de eso depende no perder.
  const texto = textoPista(), ahora = performance.now();
  if (texto !== avisoActual) { // Se da por visto cuando termina de salir, si alcanzó a leerse.
    if (avisoActual && ahora - avisoDesde > 1000) yaVisto(avisoActual);
    avisoActual = texto; avisoDesde = ahora;
  }
  return vistos[texto] && !APRENDER.includes(texto) ? "" : texto;
}
// Las instrucciones para aprender se quedan hasta que la persona lo logre una vez.
const hecho = leer("hecho", { wheelie: IDS.some(id => leer("record-" + id, 0) > 1), stoppie: IDS.some(id => leer("record-stoppie-" + id, 0) > 0) });
function aprendio(que) { if (!hecho[que]) { hecho[que] = true; guardar("hecho", hecho); } }
const PARATE = "¡Tocá el muñeco y hacé el truco!";
const VOLATE = "¡Tocá el rayo y volátele!";
function textoPista() {
  if (sim.tiempoRueda > 1) aprendio("wheelie");
  if (sim.tiempoStoppie > .4) aprendio("stoppie");
  if (enemigos.detenido) return "";
  const cola = Muertazo.aviso(sim); if (cola) return cola;
  if (!sim.caido && enemigos.latas > 0 && enemigos.molesta && !vistos[VOLATE]) return VOLATE;
  if (!sim.caido && enemigos.aviso) return enemigos.aviso;
  if (sim.tiempoRueda > 3 && !Trucos.hechos && !vistos[PARATE] && Trucos.puede(sim, enemigos)) return PARATE;
  if (!sim.caido && sim.gasCortado) return "Con los dos, manda el FRENO";
  // Aviso del reductor, un segundo y medio antes de llegar.
  const x = sim.chasis.getPosition().x;
  if (!sim.caido && sim.reductores(x + sim.m.entreEjes, x + sim.m.entreEjes + 4 + Math.max(0, sim.velocidad) * 1.5).length) return "¡Ojo, policía acostado!";
  if (!sim.delanteraEnPiso || !sim.traseraEnPiso || sim.caido) return "";
  if (!hecho.wheelie) return sim.velocidad < 6 ? "Mantené GAS pa' coger velocidad" : "Soltá y pisá GAS rapidito";
  if (!hecho.stoppie) return sim.velocidad < 10 ? "Cogé velocidad pa'l endo" : "Mantené FRENO pa'l endo";
  return "";
}
let mensajeHasta = 0;
function mensajeUnaVez(texto) { if (!vistos[texto]) { yaVisto(texto); mensaje(texto); } }
function mensaje(texto) { $("mensaje").textContent = texto; mensajeHasta = performance.now() + 2200; }

/* ---------- BARRA: blanco (falta), verde (perfecto), rojo (te volteas) ---------- */
const FIN_BARRA = 80; // Grados en la punta derecha.
function barra(stoppie) {
  const eq = stoppie ? m.equilibrioStoppie : m.equilibrio, pct = g => Math.min(100, Math.max(0, g / FIN_BARRA * 100));
  const desde = pct(eq - 12), hasta = pct(eq + 12);
  $("zona").style.left = desde + "%"; $("zona").style.width = hasta - desde + "%";
  $("rojo").style.left = hasta + "%";
  $("marca").style.left = pct(stoppie ? -sim.angulo : sim.delanteraEnPiso && sim.traseraEnPiso ? 0 : sim.angulo) + "%";
}
function rayas(id, valor) {
  [...$(id).firstElementChild.children].forEach((r, i) => r.classList.toggle("lleno", valor > i / 4 + .01));
  $(id).classList.toggle("pisado", dedos[id].size > 0);
}

/* ---------- CICLO: la física va siempre a 120 pasos por segundo ---------- */
let antes = performance.now();
function ciclo(ahora) {
  const dt = Math.min(.1, Math.max(0, (ahora - antes) / 1000)); antes = ahora;
  if (dibujo.desmedido()) dispatchEvent(new Event("resize")); // Así se acomodan también las otras pantallas.
  const anda = (pantalla === "jugando" || pantalla === "fin") && !vertical.matches && espera <= 0;
  if (espera > 0 && pantalla === "jugando" && !vertical.matches) espera -= dt;
  $("cuenta").textContent = espera > 0 ? Math.ceil(espera) : "";
  if (anda) {
    sobrante += dt;
    while (sobrante >= PASO) {
      const preso = enemigos.detenido;
      const atras = mapa === "chill" && sim.velocidad < -.05 && !dedos.gas.size; // En esas faldas tan paradas, que no se ruede para atrás.
      sim.paso(!preso && dedos.gas.size > 0, atras || (!preso && dedos.freno.size > 0)); sobrante -= PASO;
      if (sim.caido && !preso && pantalla === "jugando" && mapa !== "sinbajar" && Equipo.salva(sim, partida, enemigos)) { $("casco").className = "salvo"; if (sonido.ctx && !sonido.callado) sonido.campanas([392, 523, 784], .08); mensajeUnaVez("¡El casco te salvó!"); }
      enemigos.fotografo = !!dibujo.personaje.bolso;
      const frase = enemigos.paso(PASO, sim); if (frase && pantalla === "jugando") mensajeUnaVez(frase);
      Trucos.paso(PASO, sim, enemigos);
      if (mapa === "sinbajar") { if (pantalla === "jugando") { Sombra.paso(sim); SinBajar.paso(PASO, sim); } continue; }
      if (preso) { // Los tombos le van parando la moto.
        for (const c of [sim.chasis, sim.trasera, sim.delantera]) { const v = c.getLinearVelocity(); c.setLinearVelocity(new planck.Vec2(v.x * .975, v.y)); }
        if (!sim.caido) continue;
      }
      if (sim.caido) continue;
      if (mapa === "chill") continue; // Desde aquí es lo que cuenta: récords y premios.
      anotarRueda(sim.tiempoRueda); pagarAguante(sim.tiempoRueda);
      if (!creador) for (const id of SECRETAS) if (!ganada(id) && sim.tiempoRueda >= metaDe(id)) liberarMoto(id);
      // El stoppie solo cuenta si la cola vuelve al piso sin caerse.
      if (sim.tiempoStoppie > 0) partida.stoppieActual = { s: sim.tiempoStoppie, m: sim.metrosStoppie };
      else if (partida.stoppieActual && sim.traseraEnPiso) { anotarStoppie(partida.stoppieActual); partida.stoppieActual = null; }
    }
    if (sim.delanteraEnPiso) guardarRueda();
    if (mapa === "chill") { // No hay resultado: se para y sigue. Y el turbo es gratis.
      enemigos.latas = Energia.LATAS;
      if (sim.caido && (partida.caida += dt) > 1.2) { Chill.levantar(sim); Trucos.reiniciar(); Muertazo.reiniciar(); partida.caida = 0; sobrante = 0; }
    }
    else if (mapa === "sinbajar") { if (pantalla === "jugando" && SinBajar.v.fin > .9) { Sombra.guardar(SinBajar.v.m); SinBajar.terminar(); } }
    // Se deja ver la caída un instante antes del resultado.
    else if (sim.caido && pantalla === "jugando" && (partida.caida += dt) > (enemigos.atropello ? 2.4 : enemigos.ladron && enemigos.detenido ? 2.6 : enemigos.detenido ? 1.7 : .45)) terminar();
    else if (enemigos.detenido && pantalla === "jugando" && (partida.caida += dt) > (enemigos.ladron ? 2.6 : 1.9)) terminar();
  }
  if (pantalla === "menu" || (pantalla === "ayuda" && antesDeAyuda === "menu")) dibujo.meta = .5 - m.entreEjes / 2 * dibujo.escala / dibujo.ancho;
  // Cuando viene la patrulla o el ladrón, la cámara deja ver más atrás.
  if (pantalla === "jugando") dibujo.meta = enemigos.tipo === "patrulla" || enemigos.ladron ? .47 : enemigos.tipo === "parceros" ? .42 : .3;
  // La pantalla tiembla al pisar la aguapanela.
  const tiembla = pantalla !== "jugando" ? 0 : sim.resbalo > 0 ? 7 * sim.resbalo / AJUSTES.resbalonDura : enemigos.trancazo > 0 || (enemigos.vieja?.golpe > 0 && enemigos.vieja.golpe < .35) ? 5 : Muertazo.sacude > 0 ? 18 * Muertazo.sacude : enemigos.turbo > 0 ? 1.6 : 0;
  $("lienzo").style.transform = tiembla ? `translate(${Math.sin(ahora * .071) * tiembla}px, ${Math.sin(ahora * .093) * tiembla}px) scale(1.04)` : "";
  dibujo.truco = suave(Trucos.f); dibujo.cualTruco = Trucos.tipo;
  dibujo.cuadro(sim, sobrante / PASO, dt, pantalla === "menu" ? null : enemigos);
  if (pantalla === "jugando") {
    const stoppie = sim.inclinacion < -4 && !sim.caido;
    Muertazo.mirar(dt, sim, partida, mapa === "barrio"); barra(stoppie); if (!sim.caido) animar();
    $("queHace").textContent = stoppie ? "Endo" : "En una rueda";
    $("segundos").textContent = uno(stoppie ? sim.metrosStoppie : sim.tiempoRueda); $("unidad").textContent = stoppie ? "m" : "s"; // El endo (stoppie) se mide en metros.
    $("detalle").textContent = Math.max(0, Math.round(sim.velocidad * 3.6)) + " km/h";
    if (mapa === "sinbajar") SinBajar.cuadro();
    const cogidas = enemigos.ganadas + (partida.premio || 0); $("monedas").hidden = !cogidas; $("cuantas").textContent = cogidas;
    $("casco").hidden = mapa === "sinbajar" || !Equipo.mio.casco || (partida.casco && $("casco").className !== "salvo");
    verEnergia(); verTruco(); $("pista").textContent = pista();
    $("mensaje").classList.toggle("ver", performance.now() < mensajeHasta);
    // Marco de cámara: alguien te está grabando.
    const graba = sim.tiempoRueda > 2 && !stoppie && !sim.caido;
    $("visor").hidden = $("rec").hidden = !graba;
    rayas("gas", sim.gas); rayas("freno", sim.freno);
  }
  sonido.cuadro(dt, sim, enemigos, pantalla === "jugando" && !vertical.matches, MOTO, m);
  requestAnimationFrame(ciclo);
}
ponerMoto(); verEleccion(); verRecords(); mostrar("menu"); dibujo.ancla = .5 - m.entreEjes / 2 * dibujo.escala / dibujo.ancho;
requestAnimationFrame(ciclo);
