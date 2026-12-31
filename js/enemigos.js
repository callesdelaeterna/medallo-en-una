/* ENEMIGOS: el helicóptero de la aguapanela, la patrulla de los tombos y El Uñas, el ladrón de motos. Son de caricatura.
   Se turnan, salen por poquito tiempo y nunca al mismo tiempo.
   paso() es la lógica (no dibuja nada) y devuelve una frase cuando pasa algo. */

const OLLAZOS = [2.4, 4, 5.6]; // Segundos en que vacía la olla.
const GRITOS_TOMBOS = ["¡PARE, GONORREA!", "¡Quieto ahí!", "¡PARE, GONORREA!", "¡Oríllese!"];
const GRITOS_LADRON = ["¡Esa nave es mía!", "¡Una vueltica!", "¡Soltala pues!", "¡Qué rica nave!"];
const GRITOS_BOTELLA = ["¡Dejen dormir!", "¡Qué bulla, home!", "¡Tomá pa' que llevés!", "¡Bájenle al mofle!"];
const GRITOS_DOMI = ["¡Chamo, eres un mamahuevo!", "¡Vergación, quítate, mamahuevo!"]; // En el mismo orden que VOCES_DOMI, en voces.js.
const TURNOS = ["helicoptero", "botellas", "patrulla", "ladron"];
const BOTELLAZOS = [2.6, 4.3, 6, 7.7], VUELO = .8, EMPUJA = .3; // Segundos en que tira cada botella, lo que se demora en llegar y lo que dura el golpe.
const JALA = .5, AMAGA = .8, CADA_JALON = 3; // Segundos: lo que dura el jalón, el aviso antes, y cada cuánto.
const FOTO = { bolso: .35, ojo: .75, clic: 1.15, baja: 1.55, guarda: 1.95, fin: 2.3 }; // Segundos: mano al bolso, cámara al ojo, clic, baja, guarda y vuelve al manubrio.
const REBASA = 1.3; // Segundos que se demora en quedar atrás el que se deja botado con el turbo.
const LLEGAN = 1.5, SEVAN = 1.8; // Segundos en que los parceros llegan y se van.
const suave = f => { f = Math.min(1, Math.max(0, f)); return f * f * (3 - 2 * f); };
const LEJOS = 3.6, ATRAPA = 1.75; // Metros entre la patrulla y la moto: persiguiendo, y cuando la alcanza.

class Enemigos {
  constructor(ajustes) { this.a = ajustes; this.reiniciar(); }

  reiniciar() {
    this.tipo = null; this.t = 0; 
    // La fila sigue donde quedó en la partida anterior, para que salgan todos aunque uno se caiga rápido.
    this.turno = this.a.enemigoInicial ? Math.round(this.a.enemigoInicial) - 1 : this.turno || 0;
    this.fan = null;                                     // La copiloto. x: dónde espera. sube: segundos desde que se montó (0 = esperando).
    this.rebasa = 0;                                     // Segundos desde que el turbo dejó atrás al helicóptero o a Don Botella (0 = no).
    this.enAire = []; this.trancazo = 0;                 // Botellas volando y lo que falta del golpe.
    this.foto = 0; this.faltaFoto = this.proximaFoto(.5); // Calles sacando la cámara: segundos desde que empezó (0 = no).
    this.domi = null;
    // Un solo reloj para todos. vez: va uno que molesta y uno que pasa (viejita o domiciliario), por turnos.
    this.falta = this.a.primerEnemigo; this.vez = this.a.enemigoInicial ? 0 : this.vez || 0;
    this.vendedor = null; this.latas = 0; this.turbo = 0; this.turbos = 0; this.sinRueda = 9; this.faltaEnergia = 8; this.regalos ??= 0; // energia.js. regalos: latas que se dan sin tener que ir en una rueda.
    this.monedas = []; this.ganadas = 0; this.faltaMonedas = 5; // monedas.js
    this.vieja = null; this.viejitas = 0; this.atropello = false; // La viejita que cruza (viejita.js).
    this.distancia = 12; this.detenido = false; this.volados = 0; this.botados = 0; this.contados = 0; // contados: escapes que ya se sumaron al total (juego.js).
    this.gotas = []; this.tiradas = 0; this.seVa = 0;
    this.noche = false; this.letrero = 0; this.besado = false; this.vinoElla = false; // Premio: una vez por partida.
    this.vinieron = false; this.libera = 0;               // Los parceros (una vez por partida) y el confeti de la moto secreta.
    this.cambio = 0; this.nervio = 0;                     // La transformación: segundos desde que cambió, y cuánto le falta (0 a 1).
    this.salvadas = 0; this.lazo = 0; // lazo: segundos desde que empezó a tirarlo (0 = no lo está tirando).
  }

  /* ---------- Premio: la admiradora de la moto roja ---------- */
  get llega() { return 4.1; }                                        // Segundo en que el beso toca el cachete.
  get vuelo() { return this.tipo === "beso" ? (this.t - 3.2) / .9 : 0; } // 0 a 1 mientras el beso va en el aire.
  get admiradora() {
    const t = this.t, ida = suave((t - 6.4) / 1.8);
    return { x: -9 + 13.2 * suave(t / 1.7) + 13 * ida * ida, rueda: .5 * suave((t - 6.3) / .5), mano: suave((t - 2.5) / .35) * (1 - suave((t - 4.3) / .4)), lanza: suave((t - 3.05) / .25), pico: t > 2.7 && t < 3.6, guino: t > 3.9 && t < 5.2 };
  }
  pasoBeso() {
    if (!this.besado && this.t >= this.llega) this.besado = true;
    if (this.t > 8.3) this.irse();
  }

  /* ---------- Premio: dos parceros montan un rato al lado ---------- */
  pasoParceros(sim) {
    const sale = LLEGAN + this.a.parcerosDura; if (sim.caido) this.t = Math.max(this.t, sale); // Si se cae, siguen derecho.
    if (this.t > sale + SEVAN) this.irse();
  }

  /* ---------- Premio: la fan que se monta de copiloto y ya no se baja ---------- */
  pasoFan(dt, sim) {
    if (this.fan.sube) { this.fan.sube += dt; return; }
    if (sim.caido || sim.chasis.getPosition().x < this.fan.x - .9) return;
    this.fan.sube = .001;
  }

  /* ---------- Calles toma fotos mientras maneja. Es solo dibujo: no cambia la moto ---------- */
  proximaFoto(parte = 1) { return this.a.fotoCada ? this.a.fotoCada * parte * (.7 + Math.random() * .6) : Infinity; }
  pasoFoto(dt, sim) {
    if (sim.caido || !this.fotografo) { this.foto = 0; return; }
    if (this.foto) {
      const antes = this.foto; this.foto += dt;
      if (antes < FOTO.clic && this.foto >= FOTO.clic) { const paga = sim.enRueda ? this.ventaja("fotoMonedas", 0) : 0; this.fotoPaga = paga > 0; this.ganadas += paga; } // Calles de director
      if (this.foto > FOTO.fin) { this.foto = 0; this.faltaFoto = this.proximaFoto(); } return; }
    if (sim.velocidad > 5 && (this.faltaFoto -= dt) <= 0) this.foto = .001;
  }

  /* ---------- El domiciliario: pasa cuando menos piensa, sin hacer daño ---------- */
  pasoDomi(dt) {
    if (!this.domi) return;
    this.domi.t += dt; this.domi.x = -8 + 6.2 * this.domi.t;
    if (this.domi.x > 17) { this.domi = null; this.falta = this.descanso(); }
  }
  saleDomi() {
    const frase = ((this.ultimaFrase ?? -1) + 1) % GRITOS_DOMI.length; // Se turnan.
    this.ultimaFrase = frase; this.domi = { t: 0, x: -8, frase };
  }

  /* ---------- Don Botella: va adelante en su carreta y tira botellas que bajan la rueda ---------- */
  get carreta() { return 13 - 8.2 * suave(this.t / 1.8) + 11 * suave((this.t - 10) / 1.6) - 18 * suave(this.rebasa / REBASA); } // Metros adelante de la moto.
  get brazoBotella() { return Math.max(0, ...BOTELLAZOS.map(b => { const f = this.t - b; return f < -.35 || f > .35 ? 0 : f < 0 ? (f + .35) / .35 : 1 - f / .35; })); }
  pasoBotellas(dt, sim) {
    if (this.tiradas < BOTELLAZOS.length && this.t > BOTELLAZOS[this.tiradas] && !sim.caido) { this.tiradas++; this.enAire.push({ f: 0 }); }
    if (this.t > 11.6) { this.irse(); return sim.caido ? "" : "¡Aguantaste los botellazos!"; }
  }
  // El vuelo y el golpe van aparte, para que terminen aunque él ya se haya ido.
  volarBotellas(dt, sim) {
    for (const b of this.enAire) { const antes = b.f; b.f += dt / (b.f < 1 ? VUELO : .9); if (antes < 1 && b.f >= 1 && !sim.caido) this.trancazo = EMPUJA; }
    if (this.enAire.length) this.enAire = this.enAire.filter(b => b.f < 2);
    if (this.trancazo <= 0) return;
    this.trancazo -= dt;
    if (!sim.caido && sim.tiempoRueda > 0) sim.chasis.applyTorque(-this.a.botellaGolpe * this.ventaja("reyBotella", 1) * (sim.m.peso + this.a.pesoPiloto) * Math.sin(Math.PI * Math.max(0, this.trancazo) / EMPUJA), true);
  }

  get ladron() { return this.tipo === "ladron"; }
  // Cuando roba la moto: el piloto queda sentado y la moto se va amarrada, a "robo" metros.
  get robada() { return this.detenido && this.ladron && this.t > .9; }
  get robo() { const u = this.t - 1.15; return this.robada && u > 0 ? Math.min(60, 7 * u * u) : 0; }

  // La patrulla está persiguiendo de verdad (ya pasó el aviso y todavía no se rinde).
  get persigue() { return (this.tipo === "patrulla" || this.ladron) && this.t > 2.4 && !this.seVa; }

  get aviso() {
    if (this.detenido) return "";
    if (this.vieja?.avisada && !this.vieja.salta && !this.vieja.golpe) return "¡Una viejita! Tocá FRENO";
    if (this.libera > 0) return `¡Te ganaste ${this.gano}!`;
    if (this.cambio > 0 && this.cambio < 3 && this.poder) return this.poder.aviso;
    if (this.tipo === "parceros" && this.t < 3) return "¡Llegaron los parceros! 🤘";
    if (this.tipo === "beso" && this.t < 2) return "¡Uy, parce! Te salió admiradora";
    if (this.tipo === "beso" && this.besado && this.t < 7) return "¡Te ganaste un beso! 💋";
    if (this.tipo === "helicoptero" && this.t < 6.4) return "¡Ojo, viene aguapanela!";
    if (this.ladron && !this.seVa) return this.t < 2.4 ? "¡El ladrón! Levantala ya" : this.lazo ? "¡Te jala! Tocá FRENO" : "¡No bajés la rueda!";
    if (this.tipo === "patrulla" && !this.seVa) return this.t < 2.4 ? "¡Los tombos! Levantala ya" : "¡No bajés la rueda!";
    if (this.tipo === "botellas" && this.t < 10) return this.t < 2.6 ? "¡Ojo, vienen botellazos!" : "Si te baja la rueda, tocá GAS";
    if (this.fan && !this.fan.sube) return "¡Una fan! Pasá a recogerla";
    if (this.fan && this.fan.sube < 2.8) return "¡Se te montó la fan! 💃";
    if (this.latas > 0 && !this.turbos) return "Tocá el rayo: ¡turbo!";
    if (this.vendedor && !this.vendedor.fin) return "Cogé el energizante en una rueda";
    if (this.letrero > 0) return "¡Se prendió Medallo Neón! 🌃";
    return "";
  }

  // Segundos libres entre un evento y otro.
  // apura: al aguantar mucho en una rueda, el descanso se va acortando un poquito.
  descanso() { return (this.a.descansoMin + Math.random() * Math.max(0, this.a.descansoMax - this.a.descansoMin)) * (1 - (this.apura || 0)); }

  // A quién le toca salir.
  sale(sim) {
    const pasan = [this.a.viejita && "viejita", this.a.domiciliario && "domi"].filter(Boolean);
    if (pasan.length && (!this.a.enemigos || this.vez % 2)) {
      if (pasan[(this.vez >> 1) % pasan.length] === "domi") this.saleDomi(); else if (!Viejita.sale(this, sim)) return; // Si va muy despacio, espera.
      this.vez += this.a.enemigos ? 1 : 2; return;
    }
    if (!this.a.enemigos) { this.falta = this.descanso(); return; }
    this.vez++; this.tipo = TURNOS[this.turno++ % TURNOS.length]; this.lazo = 0; this.faltaJalon = CADA_JALON * .7;
    this.t = 0; this.tiradas = 0; this.seVa = 0; this.distancia = 12;
  }

  // El piloto se transforma una vez y se queda así hasta el final de la partida. poder: su bloque (aguila.js, reptil.js, poderes.js).
  get poder() { return quien.poder?.() || null; }
  // El valor de su ventaja (ajustes.js) si ya se transformó, o el normal.
  ventaja(cual, normal) { return this.cambio > 0 && this.poder?.ventaja === cual ? this.a[cual] : normal; }
  pasoPoder(dt, sim) {
    const meta = this.a.premioPoder, seg = sim.caido ? 0 : sim.tiempoRueda;
    if (this.cambio > 0) this.cambio += dt; else if (seg >= meta) { this.cambio = .001; this.nervio = 0; } else this.nervio = Math.max(0, (seg - meta + 5) / 5);
  }

  paso(dt, sim) {
    if (this.poder) this.pasoPoder(dt, sim);
    this.apura = this.a.apuraCuanto * Math.min(1, Math.max(0, (sim.tiempoRueda - this.a.apuraDesde) / Math.max(1, this.a.apuraHasta - this.a.apuraDesde)));
    sim.garras = this.cambio > 0 && !!this.poder?.garras; // Reptil no patina.
    sim.pulso = this.ventaja("leyendaPulso", 1); // Gaviria se equilibra mejor.
    if (this.detenido) { this.t += dt; this.distancia = Math.max(1.35, this.distancia - dt); return; }
    if (!this.noche && !sim.caido && sim.tiempoRueda >= this.a.premioNoche) { this.noche = true; this.letrero = 3; }
    this.letrero -= dt; this.libera = Math.max(0, this.libera - dt);
    const libre = Energia.paso(this, dt, sim); if (libre) return libre;
    const moneda = Monedas.paso(this, dt, sim); this.pasoDomi(dt); this.pasoFoto(dt, sim); this.volarBotellas(dt, sim);
    if (this.fan) this.pasoFan(dt, sim);
    const dice = Viejita.paso(this, dt, sim); if (this.vieja || dice || moneda) return dice || moneda; // Mientras cruza, los demás esperan.
    if (!this.tipo) {
      if (!this.vinoElla && !sim.caido && sim.tiempoRueda >= this.a.premioBeso) { this.vinoElla = true; this.tipo = "beso"; this.t = 0; return; }
      if (!this.fan && !sim.caido && sim.tiempoRueda >= this.a.premioFan) { this.fan = { x: sim.chasis.getPosition().x + 18, sube: 0 }; return; }
      if (this.domi || this.fan?.sube === 0) return; // De a un invitado a la vez.
      if (!this.vinieron && !sim.caido && sim.tiempoRueda >= this.a.premioParceros && !(this.cambio > 0 && this.cambio < 6)) { this.vinieron = true; this.tipo = "parceros"; this.t = 0; return; }
      // Solo corre el reloj cuando la moto va andando.
      if (sim.caido || sim.velocidad < 6) return;
      if ((this.falta -= dt) <= 0) this.sale(sim);
      return;
    }
    this.t += dt;
    if (this.rebasa) { if ((this.rebasa += dt) > REBASA) this.irse(); return; }
    if (this.tipo === "beso") return this.pasoBeso();
    if (this.tipo === "parceros") return this.pasoParceros(sim);
    if (this.tipo === "botellas") return this.pasoBotellas(dt, sim);
    return this.tipo === "helicoptero" ? this.pasoHelicoptero(dt, sim) : this.pasoPatrulla(dt, sim);
  }

  /* ---------- Volarse con el turbo ---------- */
  // Hay alguien molestando y todavía no se ha ido.
  get molesta() { return TURNOS.includes(this.tipo) && !this.seVa && !this.rebasa && !this.detenido && this.t > 1; }
  // Los de atrás se rinden; a los de adelante la moto los pasa y quedan botados.
  volarse(sim) {
    if (this.tipo === "patrulla" || this.ladron) {
      this.seVa = .01; this.lazo = 0; if (this.ladron) { this.salvadas++; return "¡Salvaste la nave, qué chimba!"; }
      this.volados++; return;
    }
    this.rebasa = .001; this.botados++; this.gotas = []; this.enAire = []; this.trancazo = 0;
    for (const q of sim.charcos) q.pisado = true; // Por los charcos que quedaron pasa volando.
    return "¡Lo dejaste botado!";
  }

  irse() { this.tipo = null; this.rebasa = 0; this.gotas = []; this.falta = this.descanso(); }

  /* ---------- Helicóptero: entra, vacía la olla dos veces y se va ---------- */
  // Dónde va, en metros respecto a la moto.
  get helicoptero() {
    const t = this.t;
    return { x: -9 + 14.3 * suave(t / 1.8) + 12 * suave((t - 6.8) / 1.6) - 22 * suave(this.rebasa / REBASA), y: 2.95 + .12 * Math.sin(t * 3.1) + 2.5 * suave((t - 7) / 1.6), olla: this.rebasa ? 0 : Math.max(...OLLAZOS.map(c => this.volteo(c))) };
  }
  // 0 = olla derecha, 1 = volteada. Empieza a voltearse antes de regar, para que se alcance a ver.
  volteo(cuando) { const f = this.t - cuando; return f < -.7 || f > .7 ? 0 : f < 0 ? (f + .7) / .7 : f < .4 ? 1 : (.7 - f) / .3; }

  pasoHelicoptero(dt, sim) {
    const x = sim.chasis.getPosition().x;
    if (this.tiradas < OLLAZOS.length && this.t > OLLAZOS[this.tiradas] && !sim.caido) { this.tiradas++; this.gotas.push({ f: 0, dx: this.helicoptero.x + .95 }); }
    for (const g of this.gotas) if (g.f < 1 && (g.f += dt / .55) >= 1) sim.charcos.push({ x: x + g.dx, medio: 1.4, pisado: false });
    this.gotas = this.gotas.filter(g => g.f < 1);
    if (this.t > 8.6) { this.irse(); return sim.caido ? "" : "¡Se les acabó la aguapanela!"; }
  }

  /* ---------- Patrulla y ladrón: si bajas la rueda se acercan; en una rueda no te alcanzan ---------- */
  pasoPatrulla(dt, sim) {
    if (this.seVa) { this.seVa += dt; this.distancia += dt * 7 * this.seVa; if (this.seVa > 1.8) this.irse(); return; }
    if (this.t < 2.4) { this.distancia = 12 - (12 - LEJOS) * Math.max(0, (this.t - .8) / 1.6); return; }
    // Con la cola en la calle nadie gana: ni se acercan ni se te acaba la persecución.
    if (sim.porSalvar && !sim.caido && !(this.turbo > 0)) { this.t -= dt; return; }
    // Al ladrón no lo engañas con un stoppie: solo sirve en una rueda.
    const L = this.ladron, enUna = sim.tiempoRueda > 0 || this.turbo > 0 || (!L && sim.tiempoStoppie > 0); // Con turbo tampoco te alcanzan.
    this.distancia = enUna ? Math.min(LEJOS, this.distancia + dt * (L ? .6 : .9)) : this.distancia - dt * (LEJOS - ATRAPA) / this.ventaja("duraChance", 1) / (L ? this.a.ladronPaciencia : this.a.patrullaPaciencia);
    if (L) this.jalar(dt, sim);
    if (sim.caido || this.distancia <= ATRAPA) { this.detenido = true; this.t = 0; this.lazo = 0; return L ? "¡Te robaron la nave!" : sim.caido ? "" : "¡Quieto ahí, papeles!"; }
    if (this.t > 2.4 + (L ? this.a.ladronDura : this.a.patrullaDura)) {
      this.seVa = .01; this.lazo = 0;
      if (L) { this.salvadas++; return "¡Salvaste la nave, qué chimba!"; }
      this.volados++; return; // Lo que grita el piloto está en dibujarAdelante.
    }
  }

  // El Uñas tira el lazo (se ve venir) y jala la moto hacia atrás: hay que tocar el freno.
  jalar(dt, sim) {
    if (this.cambio > 0 && this.poder?.sinLazo) { this.lazo = 0; return; } // Al Águila no la enlaza.
    if (!this.lazo) { if (sim.tiempoRueda > .8 && (this.faltaJalon -= dt) <= 0) this.lazo = .001; return; }
    this.lazo += dt;
    const f = (this.lazo - AMAGA) / JALA;
    if (f > 1 || sim.tiempoRueda <= 0) { this.lazo = 0; this.faltaJalon = CADA_JALON - AMAGA - JALA; return; }
    if (f > 0) sim.chasis.applyTorque(this.a.ladronJalon * (sim.m.peso + this.a.pesoPiloto) * Math.sin(Math.PI * f), true);
  }

  /* ======================= DIBUJO =======================
     d: el Dibujo, en metros con la "y" hacia arriba. x: dónde va la moto. */
  dibujarAtras(d, sim, x) {
    Energia.dibujar(d, this, sim, x);
    for (const q of sim.charcos) if (Math.abs(q.x - x) < 25) this.charco(d, q.x, sim.loma(q.x));
    if (this.vieja && !this.vieja.golpe) Viejita.dibujar(d, this, sim);
    if (this.domi) Gente.domiciliario(d, this, sim, x);
    Energia.fuego(d, this, sim, x);
    if (this.fan?.sube === 0) Gente.esperando(d, this, sim);
    if (this.ladron) this.unas(d, x, sim);
    if (this.tipo === "parceros") Parceros.dibujar(d, this, sim, x);
    if (this.tipo === "patrulla") { const p = x - this.distancia; this.patrulla(d, p, sim); }
  }
  dibujarAdelante(d, sim, x) {
    Monedas.dibujar(d, this, sim, x); Energia.brinca(d, this, sim, x);
    this.chapuzon(d, sim); this.poder?.adelante(d, this, sim);
    if (this.vieja?.golpe) Viejita.dibujar(d, this, sim);
    if (this.tipo === "patrulla" && this.seVa && !sim.caido) this.globo(d, x + .3, sim.loma(x) + 2.75, (this.cambio > 0 && quien.gritoPoder) || quien.grito || "¡A mamar, pirobos!", 30);
    if (this.tipo === "beso") Premios.admiradora(d, this, sim, x);
    if (this.tipo === "botellas") Gente.donBotella(d, this, sim, x);
    if (this.enAire.length) Gente.botellas(d, this, sim, x);
    const s = this.fan?.sube; if (s > .6 && s < 2.8 && !sim.caido && !this.robada) this.globo(d, x - .5, sim.loma(x) + 2.75, "¡Dale, que yo me agarro!", 25);
    if (s > 6 && s < 8.4 && !sim.caido && !this.robada) this.globo(d, x - .5, sim.loma(x) + 2.75, "¡Mor, me talla el culo!", 25); // Va con la voz (voces.js).
    if (this.tipo !== "helicoptero") return;
    const h = this.helicoptero, y = sim.loma(x);
    for (const g of this.gotas) {
      const gx = x + g.dx, alto = y + 2.5 * (1 - g.f * g.f);
      for (let i = 0; i < 5; i++) d.circulo(gx + Math.sin(i * 2.4) * .09, alto + i * .13 * (1 - g.f), .13 - i * .017, i % 2 ? "#c9802f" : "#a85f1c");
    }
    this.nave(d, x + h.x, y + h.y, h.olla);
  }

  // El chapuzón: goterones que saltan de la llanta de atrás cuando pisa el charco.
  chapuzon(d, sim) {
    const f = 1 - sim.resbalo / this.a.resbalonDura; if (sim.resbalo <= 0 || f > .6) return;
    const p = sim.trasera.getPosition(), t = f * this.a.resbalonDura;
    for (let i = 0; i < 16; i++) {
      const vx = -3.4 + (i * 37 % 16) * .36, vy = 2.6 + (i * 23 % 11) * .28, y = p.y - .25 + vy * t - 4.9 * t * t;
      if (y > p.y - .35) d.circulo(p.x + vx * t, y, .05 + (i % 4) * .022, i % 3 ? "#b86f24" : "#e0a04e");
    }
  }

  // Trabaja en centímetros, con la "y" hacia abajo, como los otros dibujos.
  enCm(d, x, y, giro, dibujar) { const c = d.c; c.save(); c.translate(x, y); c.rotate(giro); c.scale(.01, -.01); dibujar(c); c.restore(); }
  texto(c, t, x, y, tam, color) { c.fillStyle = color; c.font = `900 ${tam}px Lexend, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, x, y); }

  charco(d, x, y) {
    const c = d.c, forma = (w, h, color, dx = 0, dy = 0) => { c.fillStyle = color; c.beginPath(); c.ellipse(x + dx, y - .13 + dy, w, h, 0, 0, 7); c.fill(); };
    forma(1.45, .16, "#8a4b14"); forma(1.34, .13, "#b86f24"); forma(.3, .03, "rgba(255,235,190,.75)", -.4, .05);
    forma(.12, .05, "#9CC634", .45, .02); forma(.08, .03, "#e4f2b8", .45, .02); // Con su rodaja de limón.
  }

  // Cabeza de tombo: cachetón, ojos saltones, bigotón y gorra.
  cabeza(d, x, y, z, piel = "#d39a70") {
    const c = d.c, mira = Math.sin(d.tiempo * 5) * 1.5; c.save(); c.translate(x, y); c.scale(z, z);
    d.circulo(0, 0, 17, piel); d.circulo(14, 3, 5, "#c98560");
    d.circulo(5, -5, 6, "#fff"); d.circulo(15, -5, 5.5, "#fff"); d.circulo(7 + mira, -5, 2.6, "#1b1e23"); d.circulo(16.5 + mira, -5, 2.6, "#1b1e23");
    d.curva("M2 7 Q10 0 14 5 Q20 0 26 8 Q18 13 13 9 Q8 14 2 7 Z", "#2b1a10");
    d.curva("M-18 -7 Q-18 -26 2 -26 Q18 -25 18 -11 Z", "#24479a"); d.curva("M8 -13 L30 -10 Q30 -6 20 -7 L6 -8 Z", "#152c63"); d.circulo(9, -18, 3.5, "#f5c928");
    c.restore();
  }

  sirena(d, x, y, z = 1) {
    const roja = Math.floor(d.tiempo * 7) % 2, c = d.c, color = roja ? "230,55,46" : "0,147,255";
    d.circulo(x, y, 21 * z, `rgba(${color},.28)`); c.fillStyle = `rgb(${color})`; c.beginPath(); c.arc(x, y + 5 * z, 8 * z, Math.PI, 0); c.fill();
    c.fillStyle = "#1b1e23"; c.fillRect(x - 10 * z, y + 5 * z, 20 * z, 4 * z);
  }

  nave(d, x, y, olla) {
    this.enCm(d, x, y, -.05 + Math.sin(d.tiempo * 4) * .035, c => {
      const t = d.tiempo, aspa = Math.cos(t * 38);
      // Cola y rotor de cola
      d.curva("M-40 -16 L-138 -22 L-140 -10 L-40 16 Z", "#dfe5e8"); d.curva("M-128 -21 L-146 -48 L-132 -48 L-112 -20 Z", "#24479a");
      d.linea([[-139, -34 - 20 * Math.sin(t * 45)], [-139, -34 + 20 * Math.sin(t * 45)]], "#6b757b", 4);
      // Patines
      d.linea([[-22, 40], [-28, 62]], "#4a5259", 5); d.linea([[26, 40], [30, 62]], "#4a5259", 5); d.linea([[-52, 62], [48, 62], [58, 55]], "#1b1e23", 6);
      // Cuerpo barrigón
      c.fillStyle = "#fbfbf9"; c.beginPath(); c.ellipse(0, 0, 66, 46, 0, 0, 7); c.fill();
      c.save(); c.beginPath(); c.ellipse(0, 0, 66, 46, 0, 0, 7); c.clip(); c.fillStyle = "#24479a"; c.fillRect(-70, 17, 140, 40); c.fillStyle = "#9CC634"; c.fillRect(-70, 13, 140, 5); c.restore();
      d.curva("M24 -40 Q64 -30 64 8 L22 8 Z", "#bfe6ef"); this.cabeza(d, 36, -11, .8);
      this.texto(c, "TOMBOS", -19, 28, 13, "#fff");
      this.sirena(d, -34, -46, .8);
      // Rotor
      d.linea([[0, -45], [0, -62]], "#4a5259", 7); d.linea([[-105 * aspa, -63], [105 * aspa, -63]], "rgba(43,48,54,.9)", 5); d.linea([[-105, -63], [105, -63]], "rgba(43,48,54,.16)", 7);
      // El de la olla, asomado por la puerta
      c.fillStyle = "#2b3036"; c.beginPath(); c.roundRect(-46, -30, 44, 42, 8); c.fill();
      d.linea([[-24, 8], [-14, -4]], "#3563c4", 26); this.cabeza(d, -16, -20, .95, "#8a5636");
      d.linea([[-14, 2], [22, 24], [52, 26]], "#3563c4", 10); d.circulo(55, 26, 6.5, "#8a5636");
      c.save(); c.translate(80, 30); c.rotate(olla * 2.1);
      d.curva("M-20 -13 L20 -13 L17 17 Q0 23 -17 17 Z", "#a3abaf"); d.curva("M6 -13 L20 -13 L17 17 Q12 20 6 20 Z", "#7d868b");
      c.fillStyle = "#b86f24"; c.beginPath(); c.ellipse(0, -13, 19, 4.5, 0, 0, 7); c.fill(); d.linea([[-20, -6], [-28, -4]], "#4a5259", 5); d.linea([[20, -6], [28, -4]], "#4a5259", 5);
      c.restore();
    });
  }

  patrulla(d, x, sim) {
    const c = d.c, y = sim.altura(x), t = d.tiempo, brinca = Math.abs(Math.sin(t * 13)) * .035 * (this.detenido ? 0 : 1);
    const giro = Math.atan2(sim.loma(x + .5) - sim.loma(x - .5), 1);
    c.fillStyle = "rgba(20,23,26,.45)"; c.beginPath(); c.ellipse(x, sim.loma(x) - .03, .95, .07, giro, 0, 7); c.fill();
    if (this.seVa) for (let i = 0; i < 5; i++) d.circulo(x - .9 - i * .22, y + .35 + i * .1, .1 + i * .045, `rgba(70,74,78,${.6 - i * .1})`); // Se les fundió.
    this.enCm(d, x, y + brinca, giro, () => {
      const rueda = q => { d.circulo(q, -25, 25, "#14171a"); d.circulo(q, -25, 15, "#a3abaf"); for (let i = 0; i < 3; i++) { const a = t * -14 + i * 2.09; d.linea([[q, -25], [q + 14 * Math.cos(a), -25 - 14 * Math.sin(a)]], "#4a5259", 3); } };
      rueda(-58); rueda(58);
      // Motico
      d.linea([[58, -25], [40, -92]], "#6b757b", 6); d.linea([[-58, -25], [-10, -34]], "#4a5259", 8);
      d.curva("M-80 -66 Q-50 -76 -20 -66 L12 -66 Q30 -84 46 -78 L40 -34 Q10 -20 -22 -30 L-56 -48 Z", "#fbfbf9"); d.curva("M-62 -52 L38 -48 L36 -38 L-46 -42 Z", "#24479a");
      this.texto(c, "TOMBOS", -6, -56, 12, "#24479a"); d.circulo(50, -78, 8, "#fff3cc"); d.linea([[40, -92], [28, -98]], "#1b1e23", 7);
      d.linea([[-78, -64], [-82, -112]], "#4a5259", 4); this.sirena(d, -82, -118);
      // El de atrás: flaco, con el atrapamariposas
      const red = this.detenido ? .55 : Math.sin(t * 6) * .22 + (1 - Math.min(1, (this.distancia - ATRAPA) / (LEJOS - ATRAPA))) * .35;
      d.linea([[-38, -76], [-16, -58], [-20, -32]], "#1b2f63", 14); d.linea([[-38, -80], [-34, -122]], "#3563c4", 23); this.cabeza(d, -31, -146, 1, "#8a5636");
      c.save(); c.translate(-30, -116); c.rotate(-.75 + red);
      d.linea([[0, 0], [118, 0]], "#c9a17c", 5); d.linea([[0, 0], [24, 0]], "#3563c4", 10); d.circulo(26, 0, 6, "#8a5636");
      c.strokeStyle = "#a3abaf"; c.lineWidth = 4; c.beginPath(); c.ellipse(140, 0, 23, 27, 0, 0, 7); c.fillStyle = "rgba(255,255,255,.45)"; c.fill(); c.stroke();
      c.lineWidth = 1.2; c.beginPath(); for (let i = -2; i < 3; i++) { c.moveTo(140 + i * 9, -22); c.lineTo(140 + i * 9, 22); c.moveTo(121, i * 9); c.lineTo(159, i * 9); } c.stroke();
      c.restore();
      // El que maneja: barrigón
      d.linea([[-2, -72], [24, -56], [18, -30]], "#1b2f63", 16); c.fillStyle = "#3563c4"; c.beginPath(); c.ellipse(4, -92, 24, 29, .15, 0, 7); c.fill();
      c.fillStyle = "#1b2f63"; c.beginPath(); c.ellipse(6, -72, 23, 6, .1, 0, 7); c.fill(); d.circulo(14, -74, 4, "#f5c928");
      this.cabeza(d, 12, -130, 1.15); d.linea([[2, -104], [22, -94], [32, -99]], "#3563c4", 11); d.circulo(33, -99, 6.5, "#d39a70");
    });
    // Mientras persiguen, gritan cada rato.
    const grito = this.t - 1.7, cual = Math.floor(grito / 1.9);
    if (!this.detenido && !this.seVa && grito > 0 && grito % 1.9 < 1.5) this.globo(d, x + .3, y + 2.3, GRITOS_TOMBOS[cual % GRITOS_TOMBOS.length], cual % 2 ? 26 : 31);
    if (this.detenido) this.globo(d, x + .1, y + 2.15, this.t < .9 ? "¡PAPELES!" : "¡Pa' los patios!");
  }

  /* ---------- El Uñas ---------- */
  unas(d, x, sim) {
    const c = d.c, t = d.tiempo, roba = this.detenido;
    // Al robar: se adelanta, y arranca con la moto amarrada atrás.
    const p = roba ? x - this.distancia + 4.6 * suave((this.t - .45) / .7) + this.robo : x - this.distancia + .7 * suave(this.lazo / AMAGA);
    const y = sim.altura(p) + Math.abs(Math.sin(t * 15)) * .03, giro = Math.atan2(sim.loma(p + .5) - sim.loma(p - .5), 1);
    c.fillStyle = "rgba(20,23,26,.45)"; c.beginPath(); c.ellipse(p, sim.loma(p) - .03, .95, .07, giro, 0, 7); c.fill();
    if (this.seVa) for (let i = 0; i < 6; i++) d.circulo(p - .9 - i * .22, y + .35 + i * .1, .1 + i * .045, `rgba(70,74,78,${.6 - i * .09})`);
    // El lazo: dando vueltas arriba, volando hacia la moto, o templado.
    const cuerda = "#d9b26a", mano = [p - .3, y + 1.83], cola = [x + this.robo - .35, sim.altura(x + this.robo) + (sim.caido ? .35 : .85)];
    const vuela = roba ? suave(this.t / .4) : this.lazo ? suave(this.lazo / AMAGA) : 0;
    if (vuela) {
      const punta = [mano[0] + (cola[0] - mano[0]) * vuela, mano[1] + (cola[1] - mano[1]) * vuela + .5 * Math.sin(Math.PI * vuela)];
      const tiembla = this.lazo > AMAGA ? Math.sin(t * 60) * .03 : 0;
      c.strokeStyle = cuerda; c.lineWidth = .05; c.beginPath(); c.moveTo(...mano); c.quadraticCurveTo((mano[0] + punta[0]) / 2, (mano[1] + punta[1]) / 2 - .35 * (1 - vuela) + tiembla, ...punta); c.stroke();
      c.beginPath(); c.ellipse(punta[0], punta[1], .26, .13, .3, 0, 7); c.stroke();
    } else {
      const a = t * 9, gx = mano[0] + .14 * Math.cos(a), gy = mano[1] + .55;
      c.strokeStyle = cuerda; c.lineWidth = .045; c.beginPath(); c.moveTo(...mano); c.lineTo(gx + .3 * Math.cos(a), gy + .07 * Math.sin(a)); c.stroke();
      c.beginPath(); c.ellipse(gx, gy, .42, .1, Math.sin(a) * .12, 0, 7); c.stroke();
    }
    this.enCm(d, p, y, giro, () => {
      const rueda = (q, r, color) => { d.circulo(q, -r, r, "#14171a"); d.circulo(q, -r, r * .62, color); for (let i = 0; i < 3; i++) { const a = t * -15 + i * 2.09; d.linea([[q, -r], [q + r * .58 * Math.cos(a), -r - r * .58 * Math.sin(a)]], "#2b3036", 3); } };
      // Moto de retazos: cada parte de un color, una llanta grande y una chiquita.
      rueda(-56, 30, "#f5c928"); rueda(60, 21, "#e6372e");
      d.linea([[60, -21], [38, -92]], "#a3abaf", 6); d.linea([[-56, -30], [-6, -36]], "#4a5259", 9);
      d.curva("M-78 -70 Q-50 -80 -18 -68 L-22 -34 L-56 -52 Z", "#0093b8"); d.curva("M-20 -68 L14 -68 L12 -30 L-22 -34 Z", "#e6372e"); d.curva("M12 -68 Q30 -86 46 -80 L38 -36 L10 -30 Z", "#9CC634");
      d.linea([[-20, -66], [-22, -36]], "#fff", 2.5); d.linea([[13, -66], [11, -32]], "#fff", 2.5); // Remiendos
      d.circulo(49, -80, 8, "#fff3cc"); d.linea([[38, -92], [27, -98]], "#1b1e23", 7);
      // Costal con partes robadas
      d.circulo(-88, -126, 17, "#14171a"); d.circulo(-88, -126, 9, "#a3abaf"); d.linea([[-66, -122], [-58, -152]], "#a3abaf", 4); d.circulo(-57, -156, 9, "#bfe6ef");
      d.curva("M-98 -70 Q-112 -112 -80 -122 Q-52 -124 -48 -96 Q-46 -74 -56 -68 Z", "#a5825a"); this.texto(d.c, "$", -77, -94, 30, "#5b4228");
      // Cuerpo flaco con camiseta de rayas
      d.linea([[-20, -74], [14, -58], [10, -32]], "#2b3036", 14); d.linea([[10, -32], [22, -31]], "#fff", 8);
      d.linea([[-18, -78], [-6, -122]], "#f4f4f0", 26); for (let i = 0; i < 4; i++) { const k = i / 3.4; d.linea([[-30 + 12 * k, -82 - 40 * k], [-5 + 12 * k, -88 - 40 * k]], "#1b1e23", 5.5); }
      d.linea([[-6, -112], [16, -94], [32, -99]], "#f4f4f0", 9); d.circulo(33, -99, 6, "#1b1e23");
      d.linea([[-10, -114], [-32, -136], [-30, -178]], "#f4f4f0", 9); d.circulo(-30, -181, 6.5, "#1b1e23"); // El brazo del lazo, detrás de la cabeza.
      this.caraDeLadron(d, 0, -146);
    });
    const g = this.t - 2.1, cual = Math.floor(g / 2.1);
    if (roba) { this.globo(d, p + .1, y + 2.35, this.t < 1 ? "¡Coronamos!" : "¡Chao, pues!", 27); if (this.robada) this.globo(d, x - .6, sim.altura(x) + 1.65, "¡Mi nave!", 25); }
    else if (!this.seVa && g > 0 && g % 2.1 < 1.6) this.globo(d, p + .3, y + 2.75, GRITOS_LADRON[cual % GRITOS_LADRON.length], 27);
    else if (this.seVa) this.globo(d, p, y + 2.4, "¡Ay, mi motico!", 25);
  }

  // Gorro de lana, antifaz, ojos vivos, barba de tres días y sonrisa con diente de oro.
  caraDeLadron(d, x, y) {
    const c = d.c, mira = Math.sin(d.tiempo * 3) * 1.2; c.save(); c.translate(x, y); c.scale(1.12, 1.12);
    d.circulo(0, 0, 17, "#d8a47c"); c.fillStyle = "rgba(60,45,38,.35)"; c.beginPath(); c.ellipse(5, 9, 13, 7.5, 0, 0, 7); c.fill();
    d.curva("M-18 -9 L20 -9 Q22 -1 15 1 L-6 1 L-18 -3 Z", "#1b1e23"); d.linea([[-16, -6], [-28, -12]], "#1b1e23", 4); d.linea([[-16, -5], [-28, -2]], "#1b1e23", 4);
    d.circulo(5, -4, 4.8, "#fff"); d.circulo(15, -4, 4.3, "#fff"); d.circulo(6.5 + mira, -4, 2.2, "#1b1e23"); d.circulo(16 + mira, -4, 2.2, "#1b1e23");
    d.curva("M17 -1 Q28 3 18 5 Z", "#c98f68");
    d.curva("M2 7 Q11 10 18 6 Q15 15 8 14 Q3 13 2 7 Z", "#fff"); c.fillStyle = "#f5c928"; c.fillRect(9, 8.5, 3.6, 5);
    d.curva("M-18 -7 Q-19 -27 1 -27 Q19 -26 19 -9 Z", "#6b3fa0"); d.curva("M-19 -12 L20 -12 L20 -6 L-19 -6 Z", "#533080"); d.circulo(0, -29, 5, "#9CC634");
    c.restore();
  }

  globo(d, x, y, frase, tam = 24) {
    this.enCm(d, x, y, 0, c => {
      c.translate(0, 36); c.scale(.76, .76); c.translate(0, -36); // Más pequeños, para que no tapen.
      c.font = `900 ${tam}px Lexend, sans-serif`; const w = c.measureText(frase).width / 2 + 14;
      c.fillStyle = "#fff"; c.strokeStyle = "#1b1e23"; c.lineWidth = 4; c.beginPath(); c.roundRect(-w, -22, w * 2, 44, 14); c.stroke(); c.fill();
      d.figura([[-8, 20], [12, 20], [4, 36]], "#fff"); this.texto(c, frase, 0, 1, tam, "#1b1e23");
    });
  }

  // Encima de todo, en pixeles: la sirena que se asoma y las gotas en el lente.
  pantalla(c, ancho, alto, sim, tiempo, d) {
    Energia.aviso(c, this, d, sim, ancho, alto, tiempo);
    Viejita.aviso(c, this, d, sim, ancho, alto, tiempo);
    if (this.libera > 0) Parceros.confeti(c, ancho, alto, 4 - this.libera);
    if (this.tipo === "patrulla" && !this.seVa && !this.detenido) {
      const color = Math.floor(tiempo * 7) % 2 ? "230,55,46" : "0,120,255", g = c.createLinearGradient(0, 0, ancho * .16, 0);
      g.addColorStop(0, `rgba(${color},.5)`); g.addColorStop(1, `rgba(${color},0)`); c.fillStyle = g; c.fillRect(0, 0, ancho * .16, alto);
    }
    // Con el ladrón cerca se oscurecen los bordes, y más cuando va a jalar.
    if (this.ladron && !this.seVa && !this.detenido) {
      const g = c.createRadialGradient(ancho / 2, alto / 2, alto * .5, ancho / 2, alto / 2, ancho * .62), f = Math.min(1, this.t / 1.5) * (this.lazo ? .8 : .5 + .1 * Math.sin(tiempo * 5));
      g.addColorStop(0, "rgba(30,8,45,0)"); g.addColorStop(1, `rgba(30,8,45,${f})`); c.fillStyle = g; c.fillRect(0, 0, ancho, alto);
    }
    if (sim.resbalo > 0) {
      c.fillStyle = `rgba(168,95,28,${Math.min(.75, sim.resbalo)})`;
      for (const [x, y, r] of [[.07, .42, .05], [.13, .6, .025], [.93, .38, .06], [.86, .55, .028], [.72, .1, .03], [.24, .08, .035]]) { c.beginPath(); c.arc(ancho * x, alto * y, alto * r, 0, 7); c.fill(); c.fillRect(ancho * x - alto * r * .3, alto * y, alto * r * .6, alto * r * 2.2); }
    }
  }
}

if (typeof module !== "undefined") module.exports = { Enemigos };
