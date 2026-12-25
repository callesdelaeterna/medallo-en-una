/* TUNEAR: la pestaña de mejoras de la pantalla "pintar". Los colores están en pintar.js y los valores en mejoras.js.
   Se compra con dos toques. Lo comprado queda en la clave "mejoras": { moto: { motor, llantas, suspension } }. */
let parteLista = "", relojParte = 0; // La mejora que espera el segundo toque.

function verPestana(cual) {
  $("pintar").dataset.pestana = cual; parteLista = "";
  for (const b of $("pestanas").children) b.setAttribute("aria-pressed", b.dataset.ver === cual);
  if (cual === "mejoras") { Pintura.probando = {}; mirar(Pintura.puestas[MOTO] || "original"); } // Un color que no se compró, se quita.
  verPintar();
}
function verMejoras() {
  $("mejoras").replaceChildren(...Object.entries(MEJORAS).map(([k, { nombre, que, precios }]) => {
    const b = document.createElement("button"), n = mejoras[MOTO]?.[k] || 0, precio = precios[n], falta = precio - monedero;
    b.className = "mejora" + (parteLista === k ? " confirmar" : ""); b.disabled = !precio || falta > 0;
    b.innerHTML = `<strong>${nombre}</strong><small>${que}</small><span aria-label="Nivel ${n} de ${precios.length}">${precios.map((_, i) => `<i class="${i < n ? "lleno" : ""}"></i>`).join("")}</span><b>${!precio ? "¡Full!" : parteLista === k ? "¿Seguro?" : falta > 0 ? `Te faltan ${falta}` : conMoneda(precio)}</b>`;
    b.onclick = () => mejorar(k); return b;
  }));
}
function mejorar(k) {
  const n = mejoras[MOTO]?.[k] || 0, precio = MEJORAS[k].precios[n]; clearTimeout(relojParte);
  if (!precio || monedero < precio) return;
  if (parteLista !== k) { parteLista = k; relojParte = setTimeout(() => { parteLista = ""; verMejoras(); }, 3000); return verMejoras(); }
  parteLista = ""; monedero -= precio; guardar("monedero", monedero);
  mejoras[MOTO] = { ...mejoras[MOTO], [k]: n + 1 }; guardar("mejoras", mejoras);
  ponerMoto(); sonido.compra(); verPintar();
}
for (const b of $("pestanas").children) b.onclick = () => verPestana(b.dataset.ver);
