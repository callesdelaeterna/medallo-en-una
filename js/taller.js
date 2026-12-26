/* EL TALLER: aquí se compran motos con las monedas del monedero.
   El precio de cada una está en ajustes.js ("precio"). Las que no tienen precio son gratis.
   Las compradas quedan en el celular, en la clave "compradas". Falta la segunda parte: mejorar cada moto. */

const EN_VENTA = IDS.filter(id => MOTOS[id].precio).sort((a, b) => MOTOS[a].precio - MOTOS[b].precio);
const conMoneda = n => `<i class="moneda"></i>${n}`;
let porConfirmar = "", relojConfirmar = 0; // La moto que espera el segundo toque.

// Se compra con dos toques, para que nadie gaste sin querer. Devuelve si ya la compró.
function comprarMoto(id, refrescar) {
  const { precio } = MOTOS[id]; clearTimeout(relojConfirmar);
  if (!cerrada(id) || monedero < precio) return false;
  if (porConfirmar !== id) { porConfirmar = id; relojConfirmar = setTimeout(() => { porConfirmar = ""; refrescar(); }, 3000); refrescar(); return false; }
  porConfirmar = ""; monedero -= precio; compradas[id] = true;
  guardar("compradas", compradas); guardar("monedero", monedero);
  if (sonido.ctx && !sonido.callado) sonido.campanas([523, 659, 784, 1047], .09);
  refrescar(); invitarCompra(); return true; // tabla.js
}
// Lo que dice el botón de una moto que todavía no es de uno.
const textoCompra = id => porConfirmar === id ? "¿Seguro? Tocá otra vez" : `Comprar ${conMoneda(MOTOS[id].precio)}`;

function verTaller() {
  $("plata").innerHTML = saldo();
  $("vitrina").replaceChildren(...EN_VENTA.map(id => {
    const mia = !cerrada(id), falta = MOTOS[id].precio - monedero, a = document.createElement("article"), b = document.createElement("button");
    a.innerHTML = `<canvas></canvas><h3>${MOTOS[id].nombre}</h3><p>${MOTOS[id].descripcion}</p>`;
    b.innerHTML = mia ? "Usar" : falta > 0 ? `Te faltan ${conMoneda(falta)}` : textoCompra(id);
    b.className = mia ? "mia" : porConfirmar === id ? "confirmar" : ""; b.disabled = !mia && falta > 0;
    b.onclick = () => { if (!mia) { comprarMoto(id, verTaller); return; } MOTO = id; guardar("moto", id); ponerMoto(); elegir(); };
    a.append(b); return a;
  }));
  if (pantalla === "taller") $("vitrina").querySelectorAll("canvas").forEach((c, i) => dibujo.miniatura(c, 0, MOTOS[EN_VENTA[i]], true));
}
function abrirTaller() { guardarRueda(); mostrar("taller"); verTaller(); }

// El botón del menú: muestra las monedas y se pone verde cuando alcanza para una moto.
function verBotonTaller() {
  $("btnTaller").innerHTML = `Taller ${saldo()}`;
  $("btnTaller").classList.toggle("alcanza", EN_VENTA.some(id => cerrada(id) && monedero >= MOTOS[id].precio));
}
$("btnTaller").onclick = abrirTaller;
addEventListener("resize", () => { if (pantalla === "taller") verTaller(); });
verBotonTaller(); verEleccion();
