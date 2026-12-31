/* FÍSICA: la moto, las llantas y el piso. No dibuja nada.
   El motor solo empuja la llanta trasera; su reacción es la que levanta la moto. */

const PASO = 1 / 120; // Siempre igual, sin importar si la pantalla es de 60 o 120 Hz.
const MASA_TRASERA = 12, MASA_DELANTERA = 10; // Incluidas en el peso de la moto.

/* LA PISTA: empieza plana y después viene por tramos iguales de largo.
   Cada tramo trae una subida y una bajada suaves (o al revés, una hondonada),
   que van creciendo hasta "lomaAlta". Empieza y termina siempre a la misma altura. */
const TRAMO = 180, RAMPA = 50, CIMA = 16, ANTES = 30; // Metros.
function alturaLoma(x, a) {
  if (a.pista) return a.pista(x); // Otro mapa trae su propia carretera (chill.js).
  if (x <= a.lomasDesde) return 0;
  const n = Math.floor((x - a.lomasDesde) / TRAMO), p = x - a.lomasDesde - n * TRAMO - ANTES;
  const alto = a.lomaAlta * Math.min(1, .5 + n * .125) * (n % 3 === 2 ? -.8 : 1); // Uno de cada tres es hondonada.
  const f = p < RAMPA ? p / RAMPA : 1 - (p - RAMPA - CIMA) / RAMPA;
  return alto * (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, f)))) / 2;
}

// REDUCTORES: dónde queda el centro de cada uno en un tramo (metros desde que empieza).
// El primer tramo trae uno; después también hay en la cima, y del cuarto en adelante, tres.
const reductoresDelTramo = n => n < 1 ? [15] : n < 3 ? [15, 88] : [15, 88, 163];
function reductoresEntre(desde, hasta, a) {
  const lista = [];
  if (a.reductorAlto > 0) for (let n = Math.max(0, Math.floor((desde - a.lomasDesde) / TRAMO)); a.lomasDesde + n * TRAMO < hasta; n++)
    for (const d of reductoresDelTramo(n)) { const x = a.lomasDesde + n * TRAMO + d; if (x >= desde && x <= hasta) lista.push(x); }
  return lista;
}
// La calle completa: la loma más el reductor, si hay uno en ese punto.
function alturaPiso(x, a) {
  let y = alturaLoma(x, a);
  for (const r of reductoresEntre(x - a.reductorLargo / 2, x + a.reductorLargo / 2, a)) y += a.reductorAlto * (1 + Math.cos(Math.PI * 2 * (x - r) / a.reductorLargo)) / 2;
  return y;
}

class Simulacion {
  constructor(pl, ajustes, moto) {
    this.pl = pl; this.a = ajustes; this.m = moto;
    this.reiniciar();
  }

  reiniciar() {
    const { pl, m } = this, V = (x, y) => new pl.Vec2(x, y), r = m.radioLlanta;
    this.mundo = new pl.World({ gravity: V(0, -this.a.gravedad), allowSleep: false });
    this.piso = this.mundo.createBody();
    this.piso.createFixture({ shape: new pl.Edge(V(-1000, 0), V(this.a.lomasDesde, 0)), friction: 1 });
    this.tramos = [];        // Los pedazos de pista que existen ahora: solo los de cerca.
    this.siguienteTramo = 0;

    // El punto (0,0) del chasis es el eje trasero.
    this.chasis = this.mundo.createBody({ type: "dynamic", position: V(0, r) });
    const pieza = { density: 0, friction: 0.5, filterGroupIndex: -1 };
    this.chasis.createFixture({ ...pieza, shape: new pl.Polygon([V(0, .55), V(1.05, .55), V(1.05, .8), V(0, .72)]) });
    this.chasis.createFixture({ ...pieza, shape: new pl.Polygon([V(.5, -.08), V(.95, -.08), V(1, .3), V(.5, .3)]) });
    // La punta de la cola: con ella se apoya la moto en el muertazo.
    this.cola = this.chasis.createFixture({ ...pieza, friction: this.a.colaRoce ** 2, shape: new pl.Circle(V(m.cola[0] + .04, m.cola[1]), .04) });
    // Piloto: cabeza y espalda. Solo avisan cuando tocan el piso.
    this.zonasPiloto = [[.55, 1.5, .15], [.3, 1.05, .12]].map(([x, y, radio]) =>
      this.chasis.createFixture({ ...pieza, shape: new pl.Circle(V(x, y), radio), isSensor: true }));

    const llanta = (x, masa) => {
      const c = this.mundo.createBody({ type: "dynamic", position: V(x, r) });
      c.createFixture({ shape: new pl.Circle(r), density: masa / (Math.PI * r * r), friction: 1, filterGroupIndex: -1 });
      return c;
    };
    this.trasera = llanta(0, MASA_TRASERA);
    this.delantera = llanta(m.entreEjes, MASA_DELANTERA);
    const union = (c, motor) => this.mundo.createJoint(new pl.WheelJoint(
      { enableMotor: motor, maxMotorTorque: 0, motorSpeed: 0 }, this.chasis, c, c.getPosition(), V(0, 1)));
    this.ejeT = union(this.trasera, true);
    this.ejeD = union(this.delantera, true);

    this.charcos = []; this.resbalo = 0; this.lado = 1; // Aguapanela en la calle (la riega enemigos.js).
    this.gas = 0; this.freno = 0;
    this.ambos = 0;                // Segundos seguidos con los dos pedales pisados.
    this.frenoAdelante = 0;        // El freno delantero entra más despacio que el trasero.
    this.puedeStoppie = false; this.pisabaFreno = false;
    this.tiempoStoppie = 0; this.metrosStoppie = 0;
    this.levantando = false;       // true desde el clutchazo hasta que la rueda vuelve al piso.
    this.pisabaGas = false; this.desdeSoltarGas = 9; this.desdeGolpe = 9; this.desdeCaer = 9;
    this.caido = false;
    this.garras = false;     // true = no patina (lo pone enemigos.js).
    this.pulso = 1;          // Más de 1 = se equilibra más fácil (lo pone enemigos.js).
    this.raspa = 0;          // Segundos desde que la cola tocó la calle.
    this.tocoEn = 0;         // A cuántos grados tocó la cola.
    this.muertazo = false;   // true desde que la cola toca hasta que la salva (o se cae).
    this.porSalvar = false;  // true desde que la cola toca hasta que la rueda vuelve a ir firme: mientras tanto nada suma.
    this.firme = 0;          // Segundos sosteniendo la rueda después de tocar.
    this.muertazos = 0;      // Cuántos ha salvado en esta rueda y las anteriores.
    this.colaQuieta = 0;     // Segundos con la cola apoyada en la calle y la moto casi quieta.
    this.tiempoRueda = 0;    // Segundos del wheelie actual.
    this.traseraEnPiso = true; this.delanteraEnPiso = true; this.delanteraAire = 0;
    this.aplicarAjustes();
    this.guardarAnterior();
  }

  // Se llama al empezar y cada vez que se mueve un slider.
  aplicarAjustes() {
    const { a, m } = this, V = (x, y) => new this.pl.Vec2(x, y);
    this.mundo.setGravity(V(0, -a.gravedad));
    const total = m.peso + a.pesoPiloto, mc = total - MASA_TRASERA - MASA_DELANTERA;
    // Se acomoda el chasis para que el conjunto completo quede con el centro de peso pedido.
    const cx = (total * m.pesoAdelante - MASA_DELANTERA * m.entreEjes) / mc;
    const cy = total * (m.pesoAlto - m.radioLlanta) / mc;
    this.chasis.setMassData({
      mass: mc, center: V(cx, cy),
      I: mc * (m.resistenciaGiro ** 2 + cx * cx + cy * cy),
    });
    // Planck calcula los Hz solo con el peso de la llanta. Se corrige para que
    // sean los Hz de la moto completa apoyada (si no, se hunde 10 cm en reposo).
    for (const [eje, masa] of [[this.ejeT, MASA_TRASERA], [this.ejeD, MASA_DELANTERA]]) {
      const efectiva = 1 / (1 / masa + 1 / mc);
      eje.setSpringFrequencyHz(a.suspensionDureza * Math.sqrt(mc / 2 / efectiva));
      eje.setSpringDampingRatio(a.suspensionFreno);
    }
    this.ponerAgarre(this.resbalo > 0 ? this.a.agarreCharco : 1);
  }

  ponerAgarre(parte) {
    const g = this.a.agarre * parte;
    for (const c of [this.trasera, this.delantera])
      for (let f = c.getFixtureList(); f; f = f.getNext()) f.setFriction(g * g);
    // Los contactos ya abiertos guardan el agarre viejo: se refresca.
    for (let c = this.mundo.getContactList(); c; c = c.getNext()) c.resetFriction();
  }

  // Al pisar un charco la llanta patina y la moto se bambolea, cada vez menos.
  pisarCharcos() {
    const x = this.trasera.getPosition().x, { a } = this;
    for (const q of this.charcos) if (!q.pisado && this.traseraEnPiso && !this.caido && Math.abs(x - q.x) < q.medio) {
      q.pisado = true; if (this.garras) continue; // Reptil transformado: se agarra con las garras.
      this.resbalo = a.resbalonDura; this.lado = -this.lado; this.ponerAgarre(a.agarreCharco);
    }
    if (this.resbalo <= 0) return;
    this.resbalo -= PASO;
    const f = this.resbalo / a.resbalonDura;
    this.chasis.applyTorque(this.lado * a.resbalon * (this.m.peso + a.pesoPiloto) * Math.sin((1 - f) * 11) * Math.max(0, f), true);
    if (this.resbalo <= 0) this.ponerAgarre(1);
  }

  // Va poniendo pista adelante y quitando la que ya quedó atrás.
  ponerPista() {
    const x = this.chasis.getPosition().x, { a, pl } = this;
    while (a.lomasDesde + this.siguienteTramo * TRAMO < x + 150) {
      const desde = a.lomasDesde + this.siguienteTramo++ * TRAMO, puntos = [];
      // Un punto cada medio metro, y más juntos en los reductores para que queden redondos.
      const cerca = reductoresEntre(desde, desde + TRAMO, a), medio = a.reductorLargo / 2, xs = [];
      for (let i = 0; i <= TRAMO * 2; i++) if (!cerca.some(r => Math.abs(desde + i / 2 - r) < medio + .1)) xs.push(desde + i / 2);
      for (const r of cerca) for (let i = 0; i <= 24; i++) xs.push(r - medio + i * medio / 12);
      for (const x of xs.sort((p, q) => p - q)) puntos.push(new pl.Vec2(x, alturaPiso(x, a)));
      this.tramos.push(this.piso.createFixture({ shape: new pl.Chain(puntos, false), friction: 1 }));
    }
    if (this.tramos.length > 3) this.piso.destroyFixture(this.tramos.shift());
  }

  altura(x) { return alturaPiso(x, this.a); }
  loma(x) { return alturaLoma(x, this.a); } // Sin reductores.
  reductores(desde, hasta) { return reductoresEntre(desde, hasta, this.a); }
  // Grados de la calle debajo de la moto.
  get pendiente() {
    const x = this.chasis.getPosition().x, L = this.m.entreEjes;
    return Math.atan2(this.loma(x + L) - this.loma(x), L) * 180 / Math.PI;
  }
  // Ángulo de la moto respecto a la calle. En dos llantas es casi 0, aun en una loma.
  get inclinacion() { return this.angulo - this.pendiente; }

  get angulo() { return this.chasis.getAngle() * 180 / Math.PI; }
  get gasCortado() { return this.ambos > this.a.tiempoAmbos; }
  get velocidad() { return this.chasis.getLinearVelocity().x; }

  // 0 = sin ayuda, 1 = justo en el equilibrio.
  get cercania() {
    if (this.caido || this.delanteraEnPiso || !this.traseraEnPiso) return 0;
    return Math.max(0, 1 - Math.abs(this.angulo - this.m.equilibrio) / (this.m.zonaAyuda * this.pulso));
  }

  // En el stoppie la llanta delantera da brinquitos de milésimas al dosificar el freno.
  // Esos no cuentan como despegar: el stoppie sigue.
  get delanteraApoyada() { return this.delanteraEnPiso || (this.inclinacion < -2 && this.delanteraAire < .1); }

  guardarAnterior() {
    this.anterior = [this.chasis, this.trasera, this.delantera].map(c =>
      ({ x: c.getPosition().x, y: c.getPosition().y, a: c.getAngle() }));
  }

  // Avanza 1/120 de segundo. pideGas y pideFreno: true si el pedal está pisado.
  paso(pideGas, pideFreno) {
    const { a, m } = this;
    this.guardarAnterior(); this.ponerPista(); this.pisarCharcos();
    const cambio = PASO / Math.max(a.tiempoPedal, PASO);
    const mover = (v, on, veces) => Math.min(1, Math.max(0, v + (on ? cambio : -cambio) * veces));
    // Pasado el equilibrio, pisar el freno responde más rápido: ahí cada instante cuenta.
    const pasado = Math.min(1, Math.max(0, (this.angulo - m.equilibrio) / (90 - m.equilibrio)));
    const rapido = pideFreno && !this.caido ? 1 + 3 * Math.min(1, pasado * 3) : 1;
    // Con los dos pedales a fondo la moto se sostenía sola. Un toque de freno con el gas pisado
    // se permite, pero si se dejan los dos, manda el freno.
    this.ambos = pideGas && pideFreno ? this.ambos + PASO : 0;
    const daGas = pideGas && !this.gasCortado;
    this.gas = mover(this.gas, daGas && !this.caido, daGas ? 1 : rapido);
    this.freno = mover(this.freno, pideFreno && !this.caido, rapido);

    const golpe = this.revisarClutchazo(pideGas && !this.caido);

    const c = this.cercania;
    const pedales = 1 - (1 - a.ayudaPedales) * c;

    // El aire frena más entre más rápido se va, y es lo que pone la velocidad máxima.
    // Así el gas conserva su fuerza y la moto se deja levantar a cualquier velocidad.
    const v = this.velocidad / m.velocidadMaxima;
    // En el stoppie pesa menos, para que la velocidad que traes se convierta en un stoppie más largo.
    const aire = this.tiempoStoppie > 0 ? m.aireStoppie : 1;
    this.chasis.applyForceToCenter(new this.pl.Vec2(-m.gas * m.gasEnDos / m.radioLlanta * v * Math.abs(v) * aire, 0), true);
    // Límite de revoluciones: solo actúa si la llanta gira en falso (patinando o en el aire).
    const vLlanta = -this.trasera.getAngularVelocity() * m.radioLlanta / m.velocidadMaxima;
    const quedaFuerza = Math.min(1, Math.max(0, (1.3 - vLlanta) / .2));
    // Freno de motor: al soltar el gas la moto retiene, más entre más rápido va.
    const retiene = m.frenoMotor * (1 - this.gas) * Math.min(1, Math.max(0, vLlanta));
    // La ayuda suaviza los dos pedales en el equilibrio, pero al pasarse suelta el freno: es el que salva.
    // Pasado el equilibrio, el freno va ganando fuerza hasta el máximo a los 90 grados.
    const freno = m.freno + (m.frenoSalvador - m.freno) * pasado;
    // Y mientras la moto siga yéndose hacia atrás, frenar también le corta ese giro.
    const seVaAtras = !this.delanteraEnPiso && this.chasis.getAngularVelocity() > 0;
    const corte = seVaAtras ? m.frenoCorte * this.freno * Math.min(1, pasado * 3) : 0;
    const ayudaStoppie = this.frenarAdelante(pideFreno && !this.caido);
    this.chasis.setAngularDamping(Math.max(a.ayudaFreno * this.pulso * c, corte, ayudaStoppie));
    // En dos llantas el gas acelera sin levantar. Con el clutchazo sale toda la fuerza.
    // En una subida la moto se quiere levantar sola: sin clutchazo el gas afloja para que no pase.
    const seLevanta = Math.min(1, Math.max(0, 1 - (this.inclinacion - 2) / 3)) * (1 - .05 * Math.max(0, this.pendiente));
    const fuerzaGas = this.levantando ? m.gas + golpe : m.gas * m.gasEnDos * seLevanta;
    const neto = this.gas * fuerzaGas * quedaFuerza * pedales - this.freno * freno * (pedales + (1 - pedales) * Math.min(1, pasado * 3)) - retiene;
    this.ejeT.setMotorSpeed(neto > 0 ? -1000 : 0);
    this.ejeT.setMaxMotorTorque(Math.abs(neto));

    // Muertazo: nada la sostiene a la fuerza. Mandan el peso, el raspón de la cola (que la empuja hacia adelante mientras lleve velocidad) y el freno.
    // Aquí solo va lo que absorben el plástico de la cola y el cuerpo del piloto: el golpe al tocar y, frenando, el envión al volver.
    if (this.muertazo && !this.caido) {
      const w = this.chasis.getAngularVelocity() * 180 / Math.PI;
      if (this.colaRaspa && w > 0) this.chasis.setAngularDamping(Math.max(this.chasis.getAngularDamping(), a.colaCalma));
      if (-w > a.colaVuelve * Math.min(1, Math.max(.35, (this.inclinacion - m.equilibrio) / 40))) this.chasis.setAngularDamping(Math.max(this.chasis.getAngularDamping(), a.colaCuerpo));
    }

    this.mundo.step(PASO, 10, 8);
    this.revisarContactos();
    this.revisarMuertazo();
    // Pasada de 90 grados la moto se podía quedar parada en la cola, quieta y sumando segundos: eso es caerse.
    const parada = this.colaEnPiso && (this.muertazo || this.inclinacion > 90) && Math.abs(this.velocidad) < a.colaVelocidad;
    this.colaQuieta = parada ? this.colaQuieta + PASO : 0;
    if (this.colaQuieta > a.colaTiempo) this.caido = true;
    this.delanteraAire = this.delanteraEnPiso ? 0 : this.delanteraAire + PASO;
    // Si la llanta apenas flota en una loma, sin levantar la moto de verdad, no cuenta.
    const enUna = this.traseraEnPiso && !this.delanteraEnPiso && (this.levantando || this.inclinacion > 5);
    if (!this.caido) this.tiempoRueda = enUna && !this.porSalvar ? this.tiempoRueda + PASO // Desde que toca con la cola el reloj espera: así nadie suma segundos acostado.
      : this.delanteraEnPiso ? 0 : this.tiempoRueda;
    // Stoppie: cola arriba más de 4 grados, para no contar brincos.
    if (!this.caido) this.tiempoStoppie = this.delanteraApoyada && !this.traseraEnPiso && this.inclinacion < -4 ? this.tiempoStoppie + PASO : 0;
    this.metrosStoppie = this.tiempoStoppie > 0 ? this.metrosStoppie + this.delantera.getLinearVelocity().x * PASO : 0;
  }

  // Clutchazo: soltar el gas y volverlo a pisar rápido. Es como se decide levantar la moto.
  // Devuelve la fuerza extra del golpe.
  revisarClutchazo(pisa) {
    const { m } = this;
    if (pisa && !this.pisabaGas && this.desdeSoltarGas < m.tiempoClutchazo && (this.delanteraEnPiso || (!this.levantando && this.inclinacion < 8))) {
      this.levantando = true; this.desdeGolpe = 0;
    }
    this.desdeSoltarGas = pisa ? 0 : this.desdeSoltarGas + PASO;
    this.pisabaGas = pisa;
    // Si va brincando por un reductor, el golpe espera a que la llanta de atrás toque el piso.
    if (this.traseraEnPiso) this.desdeGolpe += PASO;
    // Cuando la rueda vuelve al piso, el gas vuelve a ser el normal.
    if (this.delanteraEnPiso && this.desdeGolpe > .5) this.levantando = false;
    return this.desdeGolpe < .2 ? m.golpe : 0;
  }

  // Freno delantero: es el que más frena, y el que levanta la cola en el stoppie.
  // Devuelve cuánta ayuda de equilibrio toca dar.
  frenarAdelante(pisa) {
    const { m } = this;
    // El stoppie se pide pisando el freno con la llanta delantera en el piso.
    // Si vienes frenando desde un wheelie, al caer hay medio segundo en que solo frena.
    this.desdeCaer = this.delanteraEnPiso ? this.desdeCaer + PASO : 0;
    if (!this.delanteraApoyada) this.puedeStoppie = false;
    else if (pisa && (!this.pisabaFreno || this.desdeCaer > .5)) this.puedeStoppie = true;
    this.pisabaFreno = pisa;

    // En el stoppie el freno también afloja suave: con toques se puede dejar "a medias".
    const sube = PASO / m.tiempoStoppie, baja = PASO / (this.tiempoStoppie > 0 ? m.soltarStoppie : .1);
    this.frenoAdelante = !this.delanteraApoyada ? 0
      : Math.min(1, Math.max(0, this.frenoAdelante + (pisa ? sube : -baja)));

    // Despacio no hay impulso para levantar la cola: la moto solo se detiene.
    const impulso = Math.min(1, Math.max(0, this.velocidad / m.velocidadStoppie));
    const fuerza = this.puedeStoppie ? .6 + .4 * impulso : .6;

    // Con la cola arriba hace falta menos freno para sostenerla: la ayuda lo suaviza.
    const cola = this.delanteraApoyada && !this.traseraEnPiso && !this.caido ? Math.max(0, -this.angulo) : 0;
    const cerca = Math.min(1, cola / m.equilibrioStoppie);
    this.ejeD.setMotorSpeed(0);
    this.ejeD.setMaxMotorTorque(m.frenoDelantero * this.frenoAdelante * fuerza * (1 - (1 - m.pedalStoppie) * cerca));
    // Refuerzo de frenado: representa al piloto echando el cuerpo atrás para frenar más duro.
    // Empuja en el centro de peso, así que frena sin levantar ni bajar la cola.
    const refuerzo = m.frenadoExtra * this.frenoAdelante * Math.max(0, 1 - 2 * cerca) * Math.min(1, Math.max(0, this.velocidad / 2));
    this.chasis.applyForceToCenter(new this.pl.Vec2(-refuerzo * (m.peso + this.a.pesoPiloto), 0), true);
    // La ayuda es máxima en el equilibrio y desaparece si te pasas demasiado.
    return m.ayudaStoppie * Math.max(0, 1 - Math.abs(cola - m.equilibrioStoppie) / m.equilibrioStoppie);
  }

  // Va en una rueda de verdad, sin la cola en la calle. Es lo que miran los premios, los metros y las monedas dobles.
  get enRueda() { return this.tiempoRueda > 0 && !this.porSalvar; }

  // El muertazo empieza cuando la cola toca la calle y termina cuando la moto vuelve a su punto.
  // Solo vale como salvado si después sigue la rueda "muertazoFirme" segundos, sin tocar con la cola ni bajar la llanta.
  revisarMuertazo() {
    if (this.caido || this.delanteraEnPiso) { this.muertazo = this.porSalvar = false; this.raspa = this.firme = 0; return; }
    if (this.colaRaspa && !this.muertazo) { this.tocoEn = this.inclinacion; this.muertazo = this.porSalvar = true; this.raspa = this.firme = 0; }
    if (this.muertazo) {
      if (this.inclinacion > this.tocoEn - 5) this.raspa += PASO; // Cuenta desde que toca, aunque la cola brinque.
      if (this.inclinacion < this.m.equilibrio + 15) { this.muertazo = false; this.raspa = 0; }
    } else if (this.porSalvar && (this.firme += PASO) >= this.a.muertazoFirme) { this.porSalvar = false; this.firme = 0; this.muertazos++; }
  }

  revisarContactos() {
    this.traseraEnPiso = this.delanteraEnPiso = this.colaEnPiso = this.colaRaspa = false;
    for (let c = this.mundo.getContactList(); c; c = c.getNext()) {
      if (!c.isTouching()) continue;
      const fa = c.getFixtureA(), fb = c.getFixtureB();
      if (fa.getBody() !== this.piso && fb.getBody() !== this.piso) continue;
      const otra = fa.getBody() === this.piso ? fb : fa;
      if (otra.getBody() === this.trasera) this.traseraEnPiso = true;
      else if (otra.getBody() === this.delantera) this.delanteraEnPiso = true;
      else if (this.zonasPiloto.includes(otra)) { if (!this.muertazo || this.inclinacion > this.tocoEn + 25) this.caido = true; } // En el muertazo va recogido, casi rozando la calle.
      else { this.colaEnPiso = true; if (otra === this.cola) this.colaRaspa = true; }
    }
  }
}

if (typeof module !== "undefined") module.exports = { Simulacion, PASO, alturaPiso };
