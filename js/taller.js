/* EL TALLER: la tienda donde se gastan las monedas. Por ahora vende pinturas (pinturas.js).
   Lo comprado queda para siempre en el celular: "compras" (qué tiene cada moto) y "puestas" (qué color lleva). */
const compras = leer("compras", {});
Pintura.puestas = leer("puestas", {});
const esMia = (id, color) => color === "original" || !!compras[id]?.includes(color);
let mirando = "original";

function abrirTaller() {
  guardarMonedas(); if (cerrada(MOTO)) cambiarMotoTaller(1);
  mostrar("taller"); mirar(Pintura.puestas[MOTO] || "original");
}
// Se ve en la moto de una vez. Si ya es suya, queda puesta.
function mirar(color) {
  mirando = color; Pintura.probando = { [MOTO]: color };
  if (esMia(MOTO, color)) { Pintura.puestas[MOTO] = color; guardar("puestas", Pintura.puestas); }
  verTaller();
}
function verTaller() {
  const id = MOTO, { colores, ya } = ORIGINAL[id], precio = PINTURAS[mirando]?.[3] || 0, falta = precio - monedero, mia = esMia(id, mirando);
  $("tallerMoto").textContent = m.nombre; $("tallerSaldo").innerHTML = `<i class="moneda"></i>${monedero}`;
  $("pinturas").replaceChildren(...["original", ...Object.keys(PINTURAS)].filter(k => k !== ya).map(k => {
    const b = document.createElement("button"), [nombre, a, s, vale] = PINTURAS[k] || ["Original", ...colores, 0]; b.className = "pintura"; b.setAttribute("aria-pressed", k === mirando); b.setAttribute("aria-label", nombre);
    b.innerHTML = `<i style="background:linear-gradient(135deg, ${a} 55%, ${s} 55%)"></i><small>${esMia(id, k) ? (k === Pintura.puestas[id] || (k === "original" && !Pintura.puestas[id]) ? "Puesta" : "Tuya") : `<i class="moneda"></i>${vale}`}</small>`;
    b.onclick = () => mirar(k); return b;
  }));
  $("btnComprar").disabled = !mia && falta > 0;
  $("btnComprar").innerHTML = mia ? "¡Listo!" : falta > 0 ? `Te faltan ${falta}` : `Comprar <i class="moneda"></i>${precio}`;
  dibujo.miniatura($("tallerDibujo"), 0, m, true);
}
function comprar() {
  if (esMia(MOTO, mirando)) return salirTaller();
  const precio = PINTURAS[mirando][3]; if (monedero < precio) return;
  monedero -= precio; guardar("monedero", monedero);
  (compras[MOTO] ??= []).push(mirando); guardar("compras", compras);
  sonido.compra(); mirar(mirando);
}
// Pasa a la siguiente moto que esté abierta.
function cambiarMotoTaller(salto) { do cambiarMoto(salto); while (cerrada(MOTO)); if (pantalla === "taller") mirar(Pintura.puestas[MOTO] || "original"); }
function salirTaller() { Pintura.probando = {}; elegir(); }

$("btnTaller").onclick = abrirTaller;
$("btnComprar").onclick = comprar;
$("btnSalirTaller").onclick = salirTaller;
$("tallerAntes").onclick = () => cambiarMotoTaller(-1);
$("tallerDespues").onclick = () => cambiarMotoTaller(1);
addEventListener("resize", () => { if (pantalla === "taller") verTaller(); });
