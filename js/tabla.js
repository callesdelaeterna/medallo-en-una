/* TABLA: las pantallas "Top 100" y "Mi cuenta". La conexión está en nube.js y los puntos en puntos.js.
   El apodo lo escribe cada quien: siempre va con textContent, nunca como HTML. */
const TOP = 100, DE_A = 25; // Se van trayendo de a 25 al bajar, para no gastar las lecturas gratis de Firebase.

const Tabla = {
  filas: [], ultimo: null, cuando: 0, completa: false, trayendo: false,
  async abrir() {
    mostrar("tabla"); $("miPuesto").textContent = this.mia();
    if (Date.now() - this.cuando < 6e5 && this.filas.length) return this.pintar(); // Lo que se trajo sirve por diez minutos.
    this.filas = []; this.ultimo = null; this.completa = false; $("listaTabla").replaceChildren(); await this.traer();
  },
  mia() { const g = leer("mejor", null); return g ? `Tu mejor partida: ${Puntos.texto(g.puntos)} puntos${Nube.cuenta ? "" : ". Entrá a tu cuenta pa' salir en la lista"}` : "Jugá una partida y salís en la lista"; },
  async traer() {
    if (this.trayendo || this.completa) return; this.trayendo = true; $("avisoTabla").textContent = "Cargando…";
    try {
      const f = await conectar(), { filas, ultimo } = await f.pagina(Math.min(DE_A, TOP - this.filas.length), this.ultimo);
      this.filas.push(...filas); this.ultimo = ultimo; this.completa = filas.length < DE_A || this.filas.length >= TOP; this.cuando = Date.now(); this.pintar();
    } catch { $("avisoTabla").textContent = "No se pudo cargar. Revisá el internet, parce."; } finally { this.trayendo = false; }
  },
  pintar() {
    $("avisoTabla").textContent = this.filas.length ? "" : "Todavía no hay nadie. ¡Sé el primero!";
    $("listaTabla").replaceChildren(...this.filas.map((q, i) => {
      const li = document.createElement("li"), p = PERSONAJES.find(p => p.id === q.piloto) || PERSONAJES[0], pon = (que, texto) => { const e = document.createElement(que); e.textContent = texto; li.append(e); return e; };
      if (q.id === Nube.cuenta?.id) { li.className = "yo"; $("miPuesto").textContent = `¡Vas de ${i + 1}, parce!`; }
      pon("b", i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1);
      const cara = pon("i", ""); cara.style.background = p.fondo; const foto = new Image(); foto.src = `arte/${p.id}.png`; foto.alt = ""; foto.loading = "lazy"; cara.append(foto);
      pon("strong", String(q.apodo).slice(0, 14)); pon("small", `${uno(Number(q.segundos) || 0)} s en ${Object.hasOwn(MOTOS, q.moto) ? MOTOS[q.moto].nombre : "moto"}`); pon("span", Puntos.texto(Number(q.puntos) || 0));
      return li;
    }));
  }
};
$("cajaTabla").addEventListener("scroll", e => { const c = e.target; if (c.scrollTop + c.clientHeight > c.scrollHeight - 160) Tabla.traer(); }, { passive: true });
$("btnTabla").onclick = () => { guardarRueda(); Tabla.abrir(); };

/* ---------- Mi cuenta ---------- */
const APODO = /^[A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ _.\-]{3,14}$/, limpio = t => t.replace(/\s+/g, " ").trim();
let avisoCuenta = "", confirmaBorrar = 0;
globalThis.verCuenta = () => {
  const c = Nube.cuenta, apodo = leer("apodo", ""), red = APARATO.startsWith("red"), vencida = Nube.estado === "vencida";
  const boton = $("btnCuenta"), texto = document.createElement("span"), debajo = !c ? AJUSTES.regaloCuenta > 0 && !leer("regaloCuenta", false) && conMoneda("+" + AJUSTES.regaloCuenta) : vencida ? "Volvé a entrar" : !apodo && "Poné tu apodo";
  texto.textContent = c && apodo ? apodo : "Mi cuenta"; if (debajo) { const s = document.createElement("small"); s.innerHTML = debajo; texto.append(s); } // El apodo, siempre como texto.
  boton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4.2"/><path d="M4 20.5c.8-4.2 4-6 8-6s7.200 1.800 8 6"/></svg>'; boton.append(texto); boton.classList.toggle("llama", !c || !apodo || vencida);
  $("cuentaTexto").textContent = !c ? (red ? "Google no deja entrar desde aquí. Tocá los tres puntitos y abrí el juego en Safari o Chrome." : `Se guardan tus puntos, monedas y motos, aunque cambiés de celular.${AJUSTES.regaloCuenta ? ` ¡Y te regalamos ${AJUSTES.regaloCuenta} monedas!` : ""}`)
    : vencida ? "Google pide que volvás a entrar." : !apodo ? "Ponete un apodo. Los demás solo ven tu apodo y tu puntaje." : "Los demás solo ven tu apodo y tu puntaje.";
  $("btnEntrar").hidden = (c && !vencida) || (!c && red); $("cuentaApodo").hidden = !c || vencida; $("cuentaMas").hidden = !c;
  $("btnBorrarCuenta").textContent = confirmaBorrar ? "¿Seguro? Se borra todo" : "Borrar mi cuenta";
  $("cuentaAviso").textContent = avisoCuenta || (creador ? "En modo creador no se suman puntos." : c && !vencida ? { lista: "✓ Todo guardado", sinRed: "Se guarda apenas haya internet" }[Nube.estado] || "Guardando…" : "");
};
function abrirCuenta() {
  guardarRueda(); avisoCuenta = ""; confirmaBorrar = 0; $("apodo").value = leer("apodo", ""); mostrar("micuenta"); verCuenta();
  // Se conecta desde ya: si se espera al toque, el iPhone bloquea la ventana de Google.
  if (!$("btnEntrar").hidden) { $("btnEntrar").disabled = true; conectar().then(() => { $("btnEntrar").disabled = false; }, () => { avisoCuenta = "Sin internet no se puede entrar."; verCuenta(); }); }
}
const intenta = async (hacer, falla) => { avisoCuenta = "Un momentico…"; verCuenta(); try { await hacer(); avisoCuenta = ""; } catch (e) { avisoCuenta = /popup-closed|cancelled-popup/.test(e?.code) ? "" : e?.code === "auth/popup-blocked" ? "El navegador bloqueó la ventana de Google. Permitila y volvé a tocar." : falla; } verCuenta(); };
$("btnCuenta").onclick = abrirCuenta;
$("btnEntrar").onclick = () => intenta(() => Nube.entrar(), "No se pudo entrar. Intentá otra vez.");
$("cuentaApodo").onsubmit = e => {
  e.preventDefault(); const t = limpio($("apodo").value); $("apodo").blur();
  if (!APODO.test(t)) { avisoCuenta = "De 3 a 14 letras o números, sin emojis."; return verCuenta(); }
  $("apodo").value = t; guardar("apodo", t); Nube.estado = ""; intenta(() => Nube.subir(), "Quedó guardado aquí. Se sube apenas haya internet.");
};
$("btnSalirCuenta").onclick = () => intenta(() => Nube.salir(), "Falta subir lo último. Intentá con internet.");
$("btnBorrarCuenta").onclick = () => { if (!confirmaBorrar) { confirmaBorrar = setTimeout(() => { confirmaBorrar = 0; verCuenta(); }, 4000); return verCuenta(); } clearTimeout(confirmaBorrar); confirmaBorrar = 0; intenta(() => Nube.borrar(), "No se pudo borrar. Intentá otra vez."); };
verCuenta();
/* ---------- Invitaciones a crear la cuenta: nunca es obligatoria ---------- */
// En el resultado, cuando hace su mejor partida. mejor: si lo fue.
function invitarFin(mejor) {
  const b = $("btnInvita"), sinApodo = Nube.cuenta && !leer("apodo", ""); b.hidden = !mejor || creador || (!!Nube.cuenta && !sinApodo);
  if (!b.hidden) b.textContent = sinApodo ? "Ponete un apodo y salí en el Top 100" : `Guardá tus ${Puntos.texto(leer("mejor", { puntos: 0 }).puntos)} puntos y salí en el Top 100`;
}
// Al comprar la primera moto. Sale una sola vez en la vida.
function invitarCompra() { if (Nube.cuenta || creador || vistos.invitaCompra) return; yaVisto("invitaCompra"); $("invita").hidden = false; }
$("btnInvita").onclick = $("btnInvitaSi").onclick = () => { $("invita").hidden = true; abrirCuenta(); };
$("btnInvitaNo").onclick = () => { $("invita").hidden = true; };

const vuelve = leer("volverA", "");
if (vuelve) { localStorage.removeItem("volverA"); abrirCuenta(); if (vuelve === "regalo") { avisoCuenta = `¡Te ganaste ${AJUSTES.regaloCuenta} monedas!`; verCuenta(); } }
Nube.abrir();
