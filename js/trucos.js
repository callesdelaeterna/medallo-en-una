/* TRUCOS: lo que se hace encima de la moto cuando va en una rueda.
   - "sillin": pararse en el sillín, con una pierna al aire. Lo hacen todos.
   - "mano": mano al piso, colgado atrás de la moto. En pausa: por ahora nadie lo hace, vuelve en la sesión de trucos. Para prenderlo, truco: "mano" en el piloto (personajes.js). Con la copiloto montada no cabe, y se para.
   Un toque para hacerlo y otro para sentarse. Haciéndolo los segundos valen más puntos, pero cuesta más sostenerla. Valores en ajustes.js (TRUCO). */

const Trucos = {
  parado: false,   // Lo que pidió el jugador: true = haciendo el truco.
  tipo: "sillin",  // Cuál está haciendo.
  f: 0,            // 0 = sentado, 1 = parado del todo. En la mitad, se está parando.
  hechos: 0,       // Cuántas veces se paró en esta partida.
  reiniciar() { this.parado = false; this.f = 0; this.hechos = 0; },
  puede(sim, e) { return !sim.caido && !sim.muertazo && !e.detenido && !e.robada && sim.tiempoRueda > .3 && sim.inclinacion > AJUSTES.trucoDesde && sim.inclinacion < 80; },
  cual(e) { return quien.truco === "mano" && !(e.fan?.sube > 0) ? "mano" : "sillin"; },
  // Devuelve true si se alcanzó a parar.
  tocar(sim, e) {
    if (this.parado) { this.parado = false; return false; }
    if (!this.puede(sim, e)) return false;
    if (!this.f) this.tipo = this.cual(e);
    this.parado = true; this.hechos++; return true;
  },
  // Va después de enemigos.paso, que es el que pone "pulso" en cada paso.
  paso(dt, sim, e) {
    // Si la rueda va a caer o lo cogen, se sienta solo: bajar nunca es castigo.
    if (this.parado && (sim.caido || sim.muertazo || e.detenido || e.robada || !sim.tiempoRueda || sim.inclinacion < AJUSTES.trucoDesde * .6 || (this.tipo === "mano" && e.fan?.sube > 0))) this.parado = false;
    this.f = Math.min(1, Math.max(0, this.f + (this.parado ? dt : -dt) / AJUSTES.trucoTiempo));
    if (this.f) sim.pulso *= 1 - (1 - AJUSTES.trucoPulso) * this.f;
  },
  puntos() { return this.f > .9 ? AJUSTES.trucoPuntos : 1; },

  // Dónde va cada parte del cuerpo. a: inclinación de la moto. f: qué tan parado va. s: cómo va sentado. Todo en metros, desde el eje trasero.
  pose(d, a, f, est, s) {
    const u = [Math.sin(a), Math.cos(a)], w = [Math.cos(a), -Math.sin(a)], suma = (p, x, y) => [p[0] + w[0] * x + u[0] * y, p[1] + w[1] * x + u[1] * y]; // x: hacia adelante, y: hacia arriba, según la calle.
    const pisa = [est.cadera[0] - .1, est.cadera[1] - .11], mueve = Math.sin(d.tiempo * 6.5) * .018, mano = s.mano;
    // El hombro queda encima del pie, pero sin soltar el manubrio.
    let hombro = suma(pisa, .12 + mueve, 1.36); const lx = hombro[0] - mano[0], ly = hombro[1] - mano[1], largo = Math.hypot(lx, ly); if (largo > .665) hombro = [mano[0] + lx * .665 / largo, mano[1] + ly * .665 / largo];
    const talon = [pisa[0], pisa[1] + .08], cadera = d.doblez(hombro, talon, .53, .9, -1);
    const atras = suma(cadera, -.52 + mueve, -.52 + mueve * 2), mezcla = (p, q) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
    const sube = Math.sin(Math.PI * f) * .1; // Al pararse, el pie brinca por encima del sillín.
    const pie = mezcla(s.pie, pisa); pie[1] += sube;
    return { cadera: mezcla(s.cadera, cadera), hombro: mezcla(s.hombro, hombro), pie, giroPie: 0, otra: { pie: mezcla(s.pie, atras), giro: (-a - 1.15) * f } };
  },

  /* ---------- Mano al piso ---------- */
  // La moto se ve casi parada en la cola, como en la calle. Es solo dibujo: el equilibrio lo sigue mostrando la barra.
  empinar(f, ch, de) {
    const mas = (1.4 - ch.a) * .85 * f; if (mas <= 0) return; const x = de.x - ch.x, y = de.y - ch.y, s = Math.sin(mas), k = Math.cos(mas);
    de.x = ch.x + x * k - y * s; de.y = ch.y + x * s + y * k; ch.a += mas;
  },
  colgado(d, ch, f, est, s, sim) {
    const sn = Math.sin(ch.a), cs = Math.cos(ch.a), local = (x, y) => [(x - ch.x) * cs + (y - ch.y) * sn, -(x - ch.x) * sn + (y - ch.y) * cs], mezcla = (p, q) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
    const cadera = [est.cadera[0] - .1, est.cadera[1] - .06], X = ch.x + cadera[0] * cs - cadera[1] * sn, piso = x => sim.altura(x), hx = X - .47, hombro = local(hx, piso(hx) + .86 + Math.sin(d.tiempo * 5) * .012);
    const mx = hx - .13, toca = local(mx, piso(mx) + .05), desde = s.mano; // La mano suelta el manubrio y baja a la calle.
    return { cadera: mezcla(s.cadera, cadera), hombro: mezcla(s.hombro, hombro), pie: s.pie, otra: { pie: s.pie, giro: 0, mano: mezcla(desde, toca), roza: f > .95 ? 1 : 0 } };
  }
};

// El botón va encima del gas, a la misma altura del turbo. En el PC, flecha abajo o la T.
function truco() {
  if (pantalla !== "jugando" || espera > 0 || mapa === "sinbajar") return; // En Sin Bajarla, solo la rueda.
  if (!Trucos.tocar(sim, enemigos)) return;
  if (sonido.ctx && !sonido.callado) { sonido.soplo(.35, .22, 700, 2400, 1.4); sonido.campanas([659, 988], .07, .12); }
  mensajeUnaVez(Trucos.tipo === "mano" ? "¡Mano al piso! Puntos dobles" : "¡Parado en el sillín! Puntos dobles");
}
let trucoVisto = "";
function verTruco() {
  const ver = Trucos.parado ? "puesto" : Trucos.puede(sim, enemigos) ? "listo" : ""; if (ver === trucoVisto) return; trucoVisto = ver;
  document.getElementById("truco").className = ver;
}
