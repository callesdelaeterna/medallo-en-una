/* TUNEAR: la pestaña de mejoras de la pantalla "pintar". Lo demás de la pantalla está en pintar.js y los valores en mejoras.js.
   Se compra con dos toques. Lo comprado queda en la clave "mejoras": { moto: { motor, llantas, suspension } }. */
let parteLista = "", relojParte = 0; // La mejora que espera el segundo toque.

function verMejoras() {
  $("mejoras").replaceChildren(...Object.entries(MEJORAS).map(([k, { nombre, que, precios }]) => {
    const b = document.createElement("button"), n = mejoras[MOTO]?.[k] || 0, precio = precios[n], falta = precio - monedero;
    b.className = "mejora" + (parteLista === k ? " confirmar" : ""); b.disabled = !precio || falta > 0;
    b.innerHTML = `<strong>${nombre}</strong><small>${que}</small><span aria-label="Nivel ${n} de ${precios.length}">${precios.map((_, i) => `<i class="${i < n ? "lleno" : ""}"></i>`).join("")}</span><b>${!precio ? "¡Full!" : parteLista === k ? "¿Seguro?" : falta > 0 ? `Te faltan ${falta}` : conMoneda(precio)}</b>`;
    if (creador) { b.disabled = false; b.className = "mejora"; b.lastChild.textContent = precio ? "Gratis" : "¡Full! Quitar"; }
    b.onclick = () => mejorar(k); return b;
  }));
}
function mejorar(k) {
  const n = mejoras[MOTO]?.[k] || 0, precio = MEJORAS[k].precios[n]; clearTimeout(relojParte);
  if (creador) { mejoras[MOTO] = { ...mejoras[MOTO], [k]: precio ? n + 1 : 0 }; guardar(suya("mejoras"), mejoras); ponerMoto(); return verPintar(); } // Gratis; después del último nivel vuelve a cero.
  if (!precio || monedero < precio) return;
  if (parteLista !== k) { parteLista = k; relojParte = setTimeout(() => { parteLista = ""; if (pestana === "mejoras") verMejoras(); }, 3000); return verMejoras(); }
  parteLista = ""; monedero -= precio; guardar("monedero", monedero);
  mejoras[MOTO] = { ...mejoras[MOTO], [k]: n + 1 }; guardar("mejoras", mejoras);
  ponerMoto(); sonido.compra(); verPintar();
}
// La pestaña Equipo: lo de equipo.js. También se compra con dos toques.
function verEquipo() {
  $("mejoras").replaceChildren(...Object.entries(EQUIPO).map(([k, { nombre, que, precio }]) => {
    const b = document.createElement("button"), mio = !!Equipo.mio[k], falta = precio - monedero;
    b.className = "mejora" + (parteLista === k ? " confirmar" : ""); b.disabled = mio || falta > 0;
    b.innerHTML = `<strong>${nombre}</strong><small>${que}</small><span><i class="${mio ? "lleno" : ""}"></i></span><b>${mio ? "¡Tuyo!" : parteLista === k ? "¿Seguro?" : falta > 0 ? `Te faltan ${falta}` : conMoneda(precio)}</b>`;
    if (creador) { b.disabled = false; b.className = "mejora"; b.lastChild.textContent = mio ? "Quitar" : "Gratis"; }
    b.onclick = () => equipar(k); return b;
  }));
}
function equipar(k) {
  if (creador) { Equipo.poner({ ...Equipo.mio, [k]: !Equipo.mio[k] }); guardar(suya("equipo"), Equipo.mio); return verPintar(); }
  const { precio } = EQUIPO[k]; clearTimeout(relojParte); if (Equipo.mio[k] || monedero < precio) return;
  if (parteLista !== k) { parteLista = k; relojParte = setTimeout(() => { parteLista = ""; if (pestana === "equipo") verEquipo(); }, 3000); return verEquipo(); }
  parteLista = ""; monedero -= precio; guardar("monedero", monedero);
  Equipo.poner({ ...Equipo.mio, [k]: true }); guardar("equipo", Equipo.mio); sonido.compra(); verPintar();
}
for (const b of $("pestanas").children) b.onclick = () => verPestana(b.dataset.ver);
