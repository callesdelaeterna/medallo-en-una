/* TUNEAR (pantalla "pintar"): colores, exclusivos, neón, humo, pintas, mejoras y equipo. Las motos se compran en taller.js.
   Todo queda guardado en el celular:
   - "compras" y "puestas": los colores normales, por moto. En "puestas" también va el exclusivo que lleve cada una.
   - "pintasPuestas": la pinta de cada muñeco. Las compradas van en "lujos".
   - "lujos" y "lujosPuestos": exclusivos, neón y humo. Se compran una vez y sirven para todas las motos. */
// En modo creador todo es de uno (juego.js).
const compras = leer("compras", {}), lujos = leer("lujos", {});
Pintura.puestas = leerSuya("puestas"); Lujos.puestos = leerSuya("lujosPuestos"); Pintas.puestas = leerSuya("pintasPuestas");
let pestana = "colores", mirando = "original";

// Lo que hay en cada pestaña: lo que se vende, y el botón para quedarse sin nada.
const CATALOGO = {
  colores:    { cosas: Object.fromEntries(Object.entries(PINTURAS).map(([k, [nombre, a, b, precio]]) => [k, { nombre, precio, muestra: `linear-gradient(135deg, ${a} 55%, ${b} 55%)` }])) },
  exclusivos: { cosas: EXCLUSIVAS },
  neon:       { cosas: Object.fromEntries(Object.entries(NEONES).map(([k, n]) => [k, { ...n, muestra: n.muestra || `radial-gradient(circle, #fff 12%, hsl(${n.tono},100%,60%) 42%, hsl(${n.tono},90%,32%))` }])) },
  pintas:     { cosas: PINTAS },
  placa:      { cosas: PLACAS },
  humo:       { cosas: Object.fromEntries(Object.entries(HUMOS).map(([k, h]) => [k, { ...h, muestra: h.muestra || `radial-gradient(circle at 38% 34%, #ffffff99, transparent 42%), rgb(${h.colores[0]})` }])) }
};
const esColor = () => pestana === "colores" || pestana === "exclusivos";
const enTarjetas = () => pestana === "mejoras" || pestana === "equipo";
const puesto = () => (pestana === "pintas" ? Pintas.puestas[quien.id] : esColor() ? Pintura.puestas[MOTO] : Lujos.puestos[pestana]) || "original";
// Viste al muñeco que maneja y a los retratos de la pantalla de elegir.
function vestirTodos() {
  dibujo.personaje = Pintas.vestir(quien);
  for (const b of document.querySelectorAll(".tarjeta")) { const p = PERSONAJES.find(p => p.id === b.dataset.id), s = b.querySelector(".muneco"); s.querySelectorAll("svg").forEach(v => v.remove()); s.insertAdjacentHTML("beforeend", Pintas.retrato(p)); s.classList.toggle("vestido", !!Pintas.de(p)); }
}
// Cuánto lleva de lo que se gana jugando.
const avance = q => Math.min(q.meta, q.gana === "escapes" ? leer("escapes", 0) : Math.floor(Math.max(record.rueda, ...IDS.map(id => leer("record-" + id, 0)))));
function esMia(k) {
  const q = CATALOGO[pestana].cosas[k]; if (creador || k === "original" || !q) return true;
  return q.gana ? avance(q) >= q.meta : pestana === "colores" ? !!compras[MOTO]?.includes(k) : !!lujos[pestana]?.includes(k);
}

function abrirPintar() { guardarMonedas(); if (cerrada(MOTO)) cambiarMotoPintar(1); mostrar("pintar"); verPestana("colores"); moverGaraje(); }
function verPestana(cual) {
  pestana = cual; parteLista = ""; $("pintar").dataset.pestana = cual;
  for (const b of $("pestanas").children) b.setAttribute("aria-pressed", b.dataset.ver === cual);
  dejarDeProbar(); mirando = enTarjetas() ? "original" : puesto();
  if (cual === "placa" && !lujos.placa && !creador) return mirar("amarilla"); // Si todavía no tiene ninguna, se le muestra una.
  verPintar();
}
function dejarDeProbar() { Pintura.probando = {}; Lujos.probando = {}; Pintas.probando = {}; vestirTodos(); }
// Se ve en la moto de una vez. Si ya es suya, queda puesta.
function mirar(k) {
  mirando = k; if (pestana === "pintas") Pintas.probando = { [quien.id]: k }; else if (esColor()) Pintura.probando = { [MOTO]: k }; else Lujos.probando = { [pestana]: k };
  if (esMia(k)) {
    if (pestana === "pintas") { Pintas.puestas[quien.id] = k; guardar(suya("pintasPuestas"), Pintas.puestas); } else if (esColor()) { Pintura.puestas[MOTO] = k; guardar(suya("puestas"), Pintura.puestas); } else { Lujos.puestos[pestana] = k; guardar(suya("lujosPuestos"), Lujos.puestos); }
  }
  if (pestana === "pintas") vestirTodos();
  verPintar();
}
function verPintar() {
  $("pintarMoto").textContent = pestana === "pintas" ? quien.nombre : m.nombre; $("pintarSaldo").innerHTML = saldo();
  const boton = $("btnComprar"); boton.disabled = false; boton.innerHTML = "¡Listo!";
  if (pestana === "mejoras") { verMejoras(); return verGaraje(); }
  if (pestana === "equipo") { verEquipo(); return verGaraje(); }
  const { cosas } = CATALOGO[pestana], { colores, ya } = ORIGINAL[MOTO], usa = puesto();
  const nada = esColor() ? { nombre: "Original", muestra: `linear-gradient(135deg, ${colores[0]} 55%, ${colores[1]} 55%)` } : pestana === "pintas" ? { nombre: "Su ropa", icono: "👕", muestra: "#3a434b" } : { nombre: "Sin nada", muestra: "linear-gradient(135deg, transparent 46%, #e6372e 46% 54%, transparent 54%), #2b3036" };
  $("pinturas").replaceChildren(...["original", ...Object.keys(cosas)].filter(k => k !== ya || pestana !== "colores").map(k => {
    const q = cosas[k] || nada, b = document.createElement("button"), mia = esMia(k); b.className = "pintura"; b.setAttribute("aria-pressed", k === mirando); b.setAttribute("aria-label", q.nombre);
    b.innerHTML = `<i style="background:${q.muestra}">${q.icono || ""}</i><small>${mia ? (k === usa ? "Puesto" : k === "original" ? q.nombre : "Tuyo") : q.gana ? `★ ${avance(q)}/${q.meta}` : conMoneda(q.precio)}</small>`;
    b.onclick = () => mirar(k); return b;
  }));
  const q = cosas[mirando], falta = q ? q.precio - monedero : 0;
  if (!esMia(mirando)) { boton.disabled = !!q.gana || falta > 0; boton.innerHTML = q.gana ? q.pide : falta > 0 ? `Te faltan ${falta}` : `Comprar ${conMoneda(q.precio)}`; }
  boton.classList.toggle("larga", !!q?.gana && !esMia(mirando));
  verGaraje();
}
function verGaraje() { dibujo.miniatura($("pintarDibujo"), 0, m, pestana !== "pintas", false, true); if (pestana === "placa") Placa.grande($("pintarDibujo")); }
// Mientras se está en Tunear, la moto se mueve: brilla, bota humo y alumbra.
let ultimoGaraje = 0;
function moverGaraje(t = 0) { if (pantalla !== "pintar") return; if (t - ultimoGaraje > 30) { ultimoGaraje = t; verGaraje(); } requestAnimationFrame(moverGaraje); }

function comprar() {
  if (enTarjetas() || esMia(mirando)) return salirPintar();
  const { precio } = CATALOGO[pestana].cosas[mirando]; if (!precio || monedero < precio) return;
  monedero -= precio; guardar("monedero", monedero);
  if (pestana === "colores") { (compras[MOTO] ??= []).push(mirando); guardar("compras", compras); } else { (lujos[pestana] ??= []).push(mirando); guardar("lujos", lujos); }
  sonido.compra(); mirar(mirando);
}
// Pasa a la siguiente moto que esté abierta.
function cambiarMotoPintar(salto) {
  if (pestana === "pintas" && pantalla === "pintar") { quien = PERSONAJES[(PERSONAJES.indexOf(quien) + salto + PERSONAJES.length) % PERSONAJES.length]; guardar("personaje", quien.id); return verPestana(pestana); } // Ahí se cambia de muñeco.
  do cambiarMoto(salto); while (cerrada(MOTO)); if (pantalla === "pintar") verPestana(pestana); }
function salirPintar() { dejarDeProbar(); elegir(); }

// Lo que se escribe en la placa se ve de una vez y queda guardado.
Placa.texto = $("placaTexto").value = Placa.limpiar(String(leer("placaTexto", ""))); $("placaTexto").maxLength = PLACA_LETRAS;
$("placaTexto").oninput = e => { Placa.texto = Placa.limpiar(e.target.value); guardar("placaTexto", Placa.texto.trim()); };
$("placaTexto").onblur = e => { e.target.value = Placa.texto = Placa.texto.trim(); };
// Las gafitas: un botón en la tarjeta del que las tenga. Son gratis.
Pintas.conGafas = leer("gafas", true) !== false;
PERSONAJES.forEach((p, i) => {
  if (!p.gafas) return;
  const tarjeta = $("personajes").querySelector(`[data-id=${p.id}]`), b = document.createElement("button"), ver = () => b.setAttribute("aria-pressed", Pintas.conGafas);
  b.className = "gafas"; b.setAttribute("aria-label", `Gafas de ${p.nombre}`); b.innerHTML = `<svg viewBox="0 0 48 24"><g fill="#14171a"><circle cx="13" cy="13" r="8"/><circle cx="35" cy="13" r="8"/></g><path d="M21 11q3-3 6 0M5 11L2 8M43 11l3-3"/><path class="raya" d="M8 23L40 1"/></svg>`;
  tarjeta.style.gridArea = b.style.gridArea = `1 / ${i + 1}`;
  b.onclick = () => { Pintas.conGafas = !Pintas.conGafas; guardar("gafas", Pintas.conGafas); ver(); vestirTodos(); };
  tarjeta.after(b); ver();
});
Equipo.poner(leerSuya("equipo")); vestirTodos();
$("btnPintar").onclick = abrirPintar;
$("btnComprar").onclick = comprar;
$("btnSalirPintar").onclick = salirPintar;
$("pintarAntes").onclick = () => cambiarMotoPintar(-1);
$("pintarDespues").onclick = () => cambiarMotoPintar(1);
addEventListener("resize", () => { if (pantalla === "pintar") verPintar(); });
