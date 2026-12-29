/* GUARDAR: las partidas a medias y el registro de récords. Todo queda en el celular (localStorage).
   - Cada pausa guarda la partida sola, y al caerse se borra: así el récord sigue valiendo.
   - Caben tres. Si se guarda otra, sale la más vieja. */
const CUPOS = 3, MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const fecha = f => { const d = new Date(f); return d.getDate() + " " + MESES[d.getMonth()]; };
const sueltos = o => Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v === "number" || typeof v === "boolean"));

const guardadas = () => { const g = leer("guardadas", []); return Array.isArray(g) ? g.filter(p => p?.id && MOTOS[p.moto] && !cerrada(p.moto)) : []; };
function borrarPartida(id) { if (id) guardar("guardadas", guardadas().filter(p => p.id !== id)); }

function guardarPartida() {
  guardarRueda(); if (mapa !== "barrio") return; // Ahí no hay nada que perder.
  const cuerpo = c => { const p = c.getPosition(), v = c.getLinearVelocity(); return [p.x, p.y, c.getAngle(), v.x, v.y, c.getAngularVelocity()]; };
  const { a, ...bandidos } = enemigos;
  const foto = { id: partida.id, fecha: Date.now(), moto: MOTO, piloto: quien.id, partida, enemigos: bandidos,
    // La pista se vuelve a armar desde el primer tramo que estaba puesto.
    sim: { ...sueltos(sim), charcos: sim.charcos, siguienteTramo: sim.siguienteTramo - sim.tramos.length }, cuerpos: [sim.chasis, sim.trasera, sim.delantera].map(cuerpo) };
  guardar("guardadas", [foto, ...guardadas().filter(p => p.id !== partida.id)].slice(0, CUPOS));
  navigator.storage?.persist?.().catch(() => {}); // Le pide al celular que no borre lo guardado.
}

function seguirPartida(g) {
  try {
    usarMapa("barrio"); MOTO = g.moto; guardar("moto", MOTO); ponerMoto();
    quien = PERSONAJES.find(p => p.id === g.piloto) || quien; guardar("personaje", quien.id); verEleccion();
    Object.assign(sim, g.sim);
    [sim.chasis, sim.trasera, sim.delantera].forEach((c, i) => {
      const [x, y, giro, vx, vy, w] = g.cuerpos[i];
      c.setTransform(new planck.Vec2(x, y), giro); c.setLinearVelocity(new planck.Vec2(vx, vy)); c.setAngularVelocity(w);
    });
    sim.aplicarAjustes(); sim.ponerPista(); sim.guardarAnterior();
    enemigos.reiniciar(); Object.assign(enemigos, g.enemigos);
    for (const k of ["faltaFoto"]) enemigos[k] ??= Infinity; // "Nunca" no se puede guardar como número.
    enemigos.regalos = leer("regalos", 2);
    partida = g.partida; $("casco").className = ""; sobrante = 0; mensajeHasta = 0; ultimoGrito = sim.tiempoRueda; antesX = sim.chasis.getPosition().x;
    sonido.nueva(); espera = 3; // Tres segundos para acomodar los dedos.
    mostrar("jugando");
  } catch { borrarPartida(g.id); alMenu(); }
}

/* ---------- Pantallas: partidas guardadas y récords ---------- */
function verGuardadas() { $("btnGuardadas").hidden = !guardadas().length; }
function abrirGuardadas() {
  $("cupos").replaceChildren(...guardadas().map(g => {
    const b = document.createElement("button"), p = PERSONAJES.find(p => p.id === g.piloto) || PERSONAJES[0]; b.className = "cupo";
    b.innerHTML = `<i style="background:${p.fondo}"><img src="arte/${p.id}.png" alt=""></i><strong>${uno(g.partida.rueda)} s</strong><small>${p.nombre} en ${MOTOS[g.moto].nombre}</small><small>${fecha(g.fecha)}</small>`;
    b.onclick = () => seguirPartida(g); return b;
  }));
  mostrar("guardadas");
}
function abrirRecords() {
  const registro = leer("registro", {});
  $("tablaRecords").innerHTML = IDS.map(id => {
    if (cerrada(id) && MOTOS[id].precio) return `<article class="cerrada"><h3>${MOTOS[id].nombre}</h3><b><i class="moneda"></i>${MOTOS[id].precio}</b><small>en el Taller</small></article>`;
    if (cerrada(id)) return `<article class="cerrada"><h3>???</h3><b>${metaDe(id)} s</b><small>pa' ganártela</small></article>`;
    const sin = SinBajar.record(id), s = leer("record-" + id, 0), st = leer("record-stoppie-" + id, 0), r = registro[id], p = r && PERSONAJES.find(p => p.id === r.piloto);
    return `<article><h3>${MOTOS[id].nombre}</h3><b>${s ? uno(s) + " s" : "–"}</b>${[s && p && `${r.tuneada ? "★ " : ""}${p.nombre}, ${fecha(r.fecha)}`, st && `${r?.stoppieTuneado ? "★ " : ""}Endo ${uno(st)} m`, sin && `Sin bajarla ${sin} m`].filter(Boolean).map(t => `<small>${t}</small>`).join("") || "<small>Sin récord</small>"}</article>`;
  }).join("");
  $("monedero").innerHTML = monedero ? `<i class="moneda"></i>${monedero}` : "";
  $("notaRecords").hidden = !Object.values(registro).some(r => r?.tuneada || r?.stoppieTuneado);
  mostrar("records");
}
$("btnGuardadas").onclick = abrirGuardadas;
$("recordsMenu").onclick = abrirRecords;
verGuardadas();
