/* TUNEAR (pantalla "pintar"): colores, exclusivos, neón, humo y mejoras. Las motos se compran en taller.js.
   Todo queda guardado en el celular:
   - "compras" y "puestas": los colores normales, por moto. En "puestas" también va el exclusivo que lleve cada una.
   - "lujos" y "lujosPuestos": exclusivos, neón y humo. Se compran una vez y sirven para todas las motos. */
const compras = leer("compras", {}), lujos = leer("lujos", {});
Pintura.puestas = leer("puestas", {}); Lujos.puestos = leer("lujosPuestos", {});
let pestana = "colores", mirando = "original";

// Lo que hay en cada pestaña: lo que se vende, y el botón para quedarse sin nada.
const CATALOGO = {
  colores:    { cosas: Object.fromEntries(Object.entries(PINTURAS).map(([k, [nombre, a, b, precio]]) => [k, { nombre, precio, muestra: `linear-gradient(135deg, ${a} 55%, ${b} 55%)` }])) },
  exclusivos: { cosas: EXCLUSIVAS },
  neon:       { cosas: Object.fromEntries(Object.entries(NEONES).map(([k, n]) => [k, { ...n, muestra: n.muestra || `radial-gradient(circle, #fff 12%, hsl(${n.tono},100%,60%) 42%, hsl(${n.tono},90%,32%))` }])) },
  humo:       { cosas: Object.fromEntries(Object.entries(HUMOS).map(([k, h]) => [k, { ...h, muestra: h.muestra || `radial-gradient(circle at 38% 34%, #ffffff99, transparent 42%), rgb(${h.colores[0]})` }])) }
};
const esColor = () => pestana === "colores" || pestana === "exclusivos";
const puesto = () => (esColor() ? Pintura.puestas[MOTO] : Lujos.puestos[pestana]) || "original";
// Cuánto lleva de lo que se gana jugando.
const avance = q => Math.min(q.meta, q.gana === "escapes" ? leer("escapes", 0) : Math.floor(Math.max(record.rueda, ...IDS.map(id => leer("record-" + id, 0)))));
function esMia(k) {
  const q = CATALOGO[pestana].cosas[k]; if (k === "original" || !q) return true;
  return q.gana ? avance(q) >= q.meta : pestana === "colores" ? !!compras[MOTO]?.includes(k) : !!lujos[pestana]?.includes(k);
}

function abrirPintar() { guardarMonedas(); if (cerrada(MOTO)) cambiarMotoPintar(1); mostrar("pintar"); verPestana("colores"); moverGaraje(); }
function verPestana(cual) {
  pestana = cual; parteLista = ""; $("pintar").dataset.pestana = cual;
  for (const b of $("pestanas").children) b.setAttribute("aria-pressed", b.dataset.ver === cual);
  dejarDeProbar(); mirando = cual === "mejoras" ? "original" : puesto(); verPintar();
}
function dejarDeProbar() { Pintura.probando = {}; Lujos.probando = {}; }
// Se ve en la moto de una vez. Si ya es suya, queda puesta.
function mirar(k) {
  mirando = k; if (esColor()) Pintura.probando = { [MOTO]: k }; else Lujos.probando = { [pestana]: k };
  if (esMia(k)) {
    if (esColor()) { Pintura.puestas[MOTO] = k; guardar("puestas", Pintura.puestas); } else { Lujos.puestos[pestana] = k; guardar("lujosPuestos", Lujos.puestos); }
  }
  verPintar();
}
function verPintar() {
  $("pintarMoto").textContent = m.nombre; $("pintarSaldo").innerHTML = conMoneda(monedero);
  const boton = $("btnComprar"); boton.disabled = false; boton.innerHTML = "¡Listo!";
  if (pestana === "mejoras") { verMejoras(); return verGaraje(); }
  const { cosas } = CATALOGO[pestana], { colores, ya } = ORIGINAL[MOTO], usa = puesto();
  const nada = esColor() ? { nombre: "Original", muestra: `linear-gradient(135deg, ${colores[0]} 55%, ${colores[1]} 55%)` } : { nombre: "Sin nada", muestra: "linear-gradient(135deg, transparent 46%, #e6372e 46% 54%, transparent 54%), #2b3036" };
  $("pinturas").replaceChildren(...["original", ...Object.keys(cosas)].filter(k => k !== ya || pestana !== "colores").map(k => {
    const q = cosas[k] || nada, b = document.createElement("button"), mia = esMia(k); b.className = "pintura"; b.setAttribute("aria-pressed", k === mirando); b.setAttribute("aria-label", q.nombre);
    b.innerHTML = `<i style="background:${q.muestra}"></i><small>${mia ? (k === usa ? "Puesto" : k === "original" ? q.nombre : "Tuyo") : q.gana ? `★ ${avance(q)}/${q.meta}` : conMoneda(q.precio)}</small>`;
    b.onclick = () => mirar(k); return b;
  }));
  const q = cosas[mirando], falta = q ? q.precio - monedero : 0;
  if (!esMia(mirando)) { boton.disabled = !!q.gana || falta > 0; boton.innerHTML = q.gana ? q.pide : falta > 0 ? `Te faltan ${falta}` : `Comprar ${conMoneda(q.precio)}`; }
  boton.classList.toggle("larga", !!q?.gana && !esMia(mirando));
  verGaraje();
}
function verGaraje() { dibujo.miniatura($("pintarDibujo"), 0, m, true, false, true); }
// Mientras se está en Tunear, la moto se mueve: brilla, bota humo y alumbra.
let ultimoGaraje = 0;
function moverGaraje(t = 0) { if (pantalla !== "pintar") return; if (t - ultimoGaraje > 30) { ultimoGaraje = t; verGaraje(); } requestAnimationFrame(moverGaraje); }

function comprar() {
  if (pestana === "mejoras" || esMia(mirando)) return salirPintar();
  const { precio } = CATALOGO[pestana].cosas[mirando]; if (!precio || monedero < precio) return;
  monedero -= precio; guardar("monedero", monedero);
  if (pestana === "colores") { (compras[MOTO] ??= []).push(mirando); guardar("compras", compras); } else { (lujos[pestana] ??= []).push(mirando); guardar("lujos", lujos); }
  sonido.compra(); mirar(mirando);
}
// Pasa a la siguiente moto que esté abierta.
function cambiarMotoPintar(salto) { do cambiarMoto(salto); while (cerrada(MOTO)); if (pantalla === "pintar") verPestana(pestana); }
function salirPintar() { dejarDeProbar(); elegir(); }

$("btnPintar").onclick = abrirPintar;
$("btnComprar").onclick = comprar;
$("btnSalirPintar").onclick = salirPintar;
$("pintarAntes").onclick = () => cambiarMotoPintar(-1);
$("pintarDespues").onclick = () => cambiarMotoPintar(1);
addEventListener("resize", () => { if (pantalla === "pintar") verPintar(); });
