/* SONIDO: lo crea el juego, menos las voces grabadas (voces.js) y las motos que suenan con grabaciones de motores de verdad (GRABADOS).
   cuadro() se llama en cada imagen: mira qué está pasando y mueve los sonidos.
   Los volúmenes y el carácter de cada motor se cambian aquí arriba. */

const VOLUMEN = { todo: .9, motor: .5, viento: .16, llanta: .22, helicoptero: .5, sirena: .1, otraMoto: .22, golpes: .7, musiquitas: .3, monedas: .16, musica: .36 }; // musica: el beat de fondo.

// minimo y maximo: explosiones por segundo, en reposo y a fondo. tonos: el "cuerpo" del sonido.
// seco: qué tan corta es cada explosión. ruido: qué tan rasposo. pares: explosiones por vuelta (en qué momento).
const MOTORES = {
  la450:        { minimo: 17, maximo: 82,  tonos: [310, 940],  seco: .26, ruido: .55, pares: [0],       marchas: 5, truena: .5 },
  laGigante:    { minimo: 13, maximo: 58,  tonos: [190, 620],  seco: .3,  ruido: .4,  pares: [0, .375], marchas: 6, truena: .35, nivel: .62 },
  laCien:       { minimo: 20, maximo: 88,  tonos: [430, 1250], seco: .2,  ruido: .3,  pares: [0],       marchas: 4, truena: 0 },
  la175:        { minimo: 30, maximo: 155, tonos: [560, 1750], seco: .34, ruido: .45, pares: [0],       marchas: 5, truena: 0 }, // Dos tiempos: suena agudita.
  laAutomatica: { minimo: 19, maximo: 66,  tonos: [270, 800],  seco: .4,  ruido: .22, pares: [0],       marchas: 0, truena: 0, nivel: .75 }, // Sin cambios.
  la250:        { minimo: 16, maximo: 76,  tonos: [340, 1020], seco: .24, ruido: .32, pares: [0],       marchas: 6, truena: .1, nivel: .8 }, // Pareja y suavecita.
  la650:        { minimo: 11, maximo: 52,  tonos: [170, 560],  seco: .34, ruido: .5,  pares: [0],       marchas: 5, truena: .45, nivel: .9 }, // Un solo pistón grande: ronca.
  laParcera:    { minimo: 18, maximo: 80,  tonos: [380, 1120], seco: .22, ruido: .28, pares: [0],       marchas: 5, truena: 0, nivel: .9 },
  laRana:       { minimo: 30, maximo: 165, tonos: [620, 1900], seco: .32, ruido: .45, pares: [0],       marchas: 6, truena: 0 },               // Dos tiempos.
  la500:        { minimo: 11, maximo: 56,  tonos: [200, 640],  seco: .3,  ruido: .5,  pares: [0],       marchas: 5, truena: .55, nivel: .95 }, // Un pistón grande: tacatá.
  laPatrona:    { minimo: 7,  maximo: 40,  tonos: [120, 430],  seco: .3,  ruido: .5,  pares: [0, .4],   marchas: 4, truena: .8, nivel: .85 },  // Dos pistones disparejos: potato, potato.
  laLlorona:    { minimo: 22, maximo: 120, tonos: [520, 1700], seco: .24, ruido: .55, pares: [0, .5],   marchas: 6, truena: 0, nivel: .8 },    // Dos cilindros de dos tiempos: llora.
  laSuper:      { minimo: 9,  maximo: 62,  tonos: [430, 1600], seco: .2,  ruido: .35, pares: [0, .25, .5, .75], marchas: 6, truena: .7, nivel: .62 }, // Cuatro cilindros: chilla.
  la200:        { minimo: 25, maximo: 142, tonos: [420, 1500], seco: .34, ruido: .5,  pares: [0],       marchas: 6, truena: 0 },               // Mientras carga su grabación.
  la125:        { minimo: 30, maximo: 194, tonos: [640, 2100], seco: .32, ruido: .5,  pares: [0],       marchas: 6, truena: 0 },               // Mientras carga su grabación.
  la660:        { minimo: 10, maximo: 50,  tonos: [185, 600],  seco: .32, ruido: .5,  pares: [0],       marchas: 5, truena: .5, nivel: .9 },   // Un solo pistón de 660: ronca y retumba.
  la700:        { minimo: 11, maximo: 60,  tonos: [225, 760],  seco: .28, ruido: .6,  pares: [0],       marchas: 5, truena: .65, nivel: .85 }, // Un solo pistón de 700, destapado.
  cacharro:     { minimo: 24, maximo: 70,  tonos: [520, 1400], seco: .16, ruido: .9,  pares: [0, .43],  marchas: 0, truena: 0 }  // La de los tombos y la de El Uñas.
};
// GRABADOS: motores de verdad, de dominio público (CC0), cortados y afinados en pedacitos que se repiten.
// Cada capa: [explosiones por segundo, 1 = con gas o 0 = sin gas, segundo en que empieza, segundo en que acaba].
// Para cambiar uno: reemplazar el archivo y volver a medir sus capas.
const GRABADOS = {
  // Enduro de 250 y dos tiempos, grabada andando: "motorbike crm 250 cc onboard" de martian (freesound.org/s/148868).
  la200: { archivo: "motores/nipona.wav", nivel: 1.6, capas: [[36, 0, .030023, 2.023401], [54, 0, 2.083447, 3.375873], [84, 0, 3.435918, 4.99483], [58, 1, 5.054875, 7.715283], [78, 1, 7.775329, 9.85424], [98, 1, 9.914286, 11.96458]] },
  // Motocross de 125 y dos tiempos: "Exhaust Note" y "RM125S" de Rustys29 (freesound.org/s/193494 y 193490).
  la125: { archivo: "motores/candela.wav", nivel: 1.6, capas: [[52, 0, .030023, 1.10712], [78, 0, 1.167166, 3.286576], [115, 0, 3.346621, 5.373424], [165, 0, 5.433469, 7.528163], [88, 1, 7.588209, 9.060816], [140, 1, 9.120862, 10.367302], [205, 1, 10.427347, 11.1561]] }
};
const TOPES = { 4: [.3, .53, .77, 1.05], 5: [.25, .43, .62, .82, 1.05], 6: [.21, .36, .52, .68, .85, 1.05] };
const BASE = 40; // Explosiones por segundo con que se graba el pedacito que se repite.
const entre = (v, a, b) => Math.min(b, Math.max(a, v));

class Motor {
  constructor(ctx, salida, est) {
    this.ctx = ctx; this.est = est;
    const src = this.src = ctx.createBufferSource(); src.buffer = this.explosiones(); src.loop = true;
    const nodo = (tipo, f, q, g) => { const n = ctx.createBiquadFilter(); n.type = tipo; n.frequency.value = f; n.Q.value = q; if (g) n.gain.value = g; return n; };
    this.filtro = nodo("lowpass", 900, .5);
    const curva = new Float32Array(513); for (let i = 0; i < 513; i++) curva[i] = Math.tanh((i / 256 - 1) * 2.2);
    const satura = ctx.createWaveShaper(); satura.curve = curva;
    this.vol = ctx.createGain(); this.vol.gain.value = 0;
    [src, nodo("highpass", 70, .5), nodo("peaking", est.tonos[0], 1.6, 9), nodo("peaking", est.tonos[1], 2, 7), satura, this.filtro, this.vol, salida].reduce((a, b) => (a.connect(b), b));
    src.start();
  }
  // Dieciséis vueltas de motor, cada una un poquito distinta para que no suene a máquina.
  explosiones() {
    const { est } = this, sr = this.ctx.sampleRate, vuelta = Math.round(sr / BASE), n = vuelta * 16, b = this.ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
    let gris = 0;
    for (let k = 0; k < 16; k++) est.pares.forEach((parte, j) => {
      const ini = Math.round((k + parte) * vuelta + (Math.random() - .5) * vuelta * .03), fuerza = (j ? .8 : 1) * (.86 + Math.random() * .28), cae = est.seco * vuelta * .5;
      for (let i = 0; i < vuelta * 1.6; i++) {
        const t = i / sr, e = Math.min(1, i / 24) * Math.exp(-i / cae); gris += (Math.random() * 2 - 1 - gris) * .45;
        d[(ini + i + n) % n] += fuerza * e * (Math.sin(6.283 * 95 * t) * .8 + Math.sin(6.283 * est.tonos[0] * t) * .4 + gris * est.ruido * 1.5);
      }
    });
    let max = 0; for (const v of d) max = Math.max(max, Math.abs(v)); for (let i = 0; i < n; i++) d[i] *= .7 / max;
    return b;
  }
  poner(vueltas, gas, vol) {
    const t = this.ctx.currentTime, { minimo, maximo } = this.est;
    this.src.playbackRate.setTargetAtTime((minimo + (maximo - minimo) * vueltas) / BASE, t, .025);
    this.filtro.frequency.setTargetAtTime(650 + 1500 * vueltas + 3600 * gas, t, .04);
    this.vol.gain.setTargetAtTime(vol * (this.est.nivel ?? 1) * (.5 + .22 * vueltas + .5 * gas), t, .04);
  }
  quitar() { try { this.src.stop(); } catch {} this.vol.disconnect(); }
}

// Un motor grabado: suenan los dos pedacitos más cercanos a las vueltas que lleva, acelerados o frenados para que den justo.
class MotorGrabado {
  constructor(ctx, salida, est, grabado, audio) {
    this.ctx = ctx; this.est = est; this.nivel = grabado.nivel; this.gas = 0;
    this.filtro = ctx.createBiquadFilter(); this.filtro.type = "lowpass"; this.filtro.frequency.value = 4000; this.filtro.Q.value = .4;
    this.vol = ctx.createGain(); this.vol.gain.value = 0; this.filtro.connect(this.vol).connect(salida);
    this.capas = grabado.capas.map(([tono, abierto, desde, hasta]) => {
      const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = audio; src.loop = true; src.loopStart = desde; src.loopEnd = hasta; g.gain.value = 0;
      src.connect(g).connect(this.filtro); src.start(0, desde + Math.random() * (hasta - desde) * .9); return { tono, abierto, src, g };
    });
  }
  // Cuánto suena cada capa de un grupo: en la mitad entre dos se mezclan, y cerca de una suena solo esa.
  reparto(grupo, tono) {
    const n = grupo.length, i = grupo.findIndex(c => c.tono > tono); if (i < 0) return grupo.map((_, k) => +(k === n - 1)); if (!i) return grupo.map((_, k) => +(k === 0));
    const f = Math.log(tono / grupo[i - 1].tono) / Math.log(grupo[i].tono / grupo[i - 1].tono), x = entre((f - .3) / .4, 0, 1), s = x * x * (3 - 2 * x);
    return grupo.map((_, k) => k === i ? Math.sqrt(s) : k === i - 1 ? Math.sqrt(1 - s) : 0);
  }
  poner(vueltas, gas, vol) {
    const t = this.ctx.currentTime, { minimo, maximo } = this.est, tono = minimo + (maximo - minimo) * vueltas;
    for (const abierto of [0, 1]) {
      const grupo = this.capas.filter(c => c.abierto === abierto), parte = this.reparto(grupo, tono), g = Math.sqrt(abierto ? gas : 1 - gas);
      grupo.forEach((c, k) => { c.src.playbackRate.setTargetAtTime(tono / c.tono, t, .025); c.g.gain.setTargetAtTime(parte[k] * g, t, .035); });
    }
    this.filtro.frequency.setTargetAtTime(2600 + 2600 * vueltas + 6000 * gas, t, .04);
    this.vol.gain.setTargetAtTime(vol * this.nivel * (.42 + .26 * vueltas + .5 * gas), t, .04);
  }
  quitar() { for (const c of this.capas) try { c.src.stop(); } catch {} this.vol.disconnect(); }
}

class Sonido {
  constructor(callado, conMusica = true) { this.callado = callado; this.conMusica = conMusica; this.ctx = null; this.nueva(); }

  // Se llama al empezar cada partida.
  nueva() { this.v = { marcha: 0, vueltas: .1, corte: 0, x: 0, charcos: 0, pisados: 0, tipo: null, lazo: 0, rueda: 0, detenido: false, caido: false, seVa: 0, enPiso: true }; }

  // El celular solo deja sonar después de un toque.
  despertar() {
    if (this.callado) return;
    if (!this.ctx) {
      const Contexto = window.AudioContext || window.webkitAudioContext; if (!Contexto) return;
      try { if (navigator.audioSession) navigator.audioSession.type = "ambient"; } catch {} // No le corta la música al que venga oyendo.
      try { this.armar(new Contexto()); } catch { this.ctx = null; return; }
    }
    if (this.ctx.state !== "running") this.ctx.resume?.()?.catch?.(() => {});
  }
  dormir() { if (this.ctx?.state === "running") this.ctx.suspend?.()?.catch?.(() => {}); }
  callar(si) { this.callado = si; if (si) this.dormir(); else this.despertar(); }

  armar(ctx) {
    this.ctx = ctx;
    const freno = ctx.createDynamicsCompressor(); freno.threshold.value = -14; freno.ratio.value = 6; freno.attack.value = .004; freno.release.value = .18;
    this.todo = ctx.createGain(); this.todo.gain.value = VOLUMEN.todo; this.todo.connect(freno); freno.connect(ctx.destination);
    // Dos segundos de ruido: con filtros sirve para viento, llantas, golpes y agua.
    this.ruido = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = this.ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const constante = (tipo, f, q) => { const s = ctx.createBufferSource(), n = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = this.ruido; s.loop = true; n.type = tipo; n.frequency.value = f; n.Q.value = q; g.gain.value = 0; s.connect(n).connect(g).connect(this.todo); s.start(0, Math.random()); return { g: g.gain, f: n.frequency, n, salida: g }; };
    this.viento = constante("bandpass", 500, .6); this.llanta = constante("bandpass", 1500, 5); this.lazo = constante("bandpass", 800, 1.5);
    // Helicóptero: ruido que late con las aspas.
    this.heli = constante("bandpass", 340, .8);
    const late = ctx.createGain(), aspas = ctx.createOscillator(); late.gain.value = .5; aspas.type = "sawtooth"; aspas.frequency.value = 11; const hondo = ctx.createGain(); hondo.gain.value = -.5; aspas.connect(hondo).connect(late.gain); aspas.start();
    this.heli.salida.disconnect(); this.heli.salida.connect(late).connect(this.todo);
    // Sirena de dos notas.
    this.sirena = ctx.createOscillator(); this.sirena.type = "square"; this.sirenaVol = ctx.createGain(); this.sirenaVol.gain.value = 0; const suave = ctx.createBiquadFilter(); suave.type = "lowpass"; suave.frequency.value = 1900;
    this.sirena.connect(suave).connect(this.sirenaVol).connect(this.todo); this.sirena.start();
    this.otra = new Motor(ctx, this.todo, MOTORES.cacharro); this.motor = null; this.deQuien = "";
    // La música va aparte, para que el motor no la apachurre.
    this.musicaVol = ctx.createGain(); this.musicaVol.gain.value = 0; this.musicaVol.connect(ctx.destination); this.cancion = null; this.ponerMusica(this.conMusica);
    Voces.cargar(this);
  }

  // Trae la grabación la primera vez que se usa esa moto. Mientras llega, o si no llega, suena el motor hecho por el juego.
  traerMotor(id) {
    const q = GRABADOS[id]; if (!q || q.pedido) return; q.pedido = true;
    fetch(q.archivo).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(d => new Promise((si, no) => this.ctx.decodeAudioData(d, si, no))).then(a => { q.audio = a; if (this.deQuien === id) this.deQuien = ""; }).catch(() => { setTimeout(() => { q.pedido = false; }, 15000); });
  }
  motorDe(id) { const q = GRABADOS[id]; return q?.audio ? new MotorGrabado(this.ctx, this.todo, MOTORES[id], q, q.audio) : new Motor(this.ctx, this.todo, MOTORES[id]); }

  /* ---------- El beat de fondo (musica.js) ---------- */
  async ponerMusica(si) {
    this.conMusica = si; const { ctx } = this; if (!ctx) return;
    this.musicaVol.gain.setTargetAtTime(si ? VOLUMEN.musica : 0, ctx.currentTime, si ? .8 : .15); // Entra y sale suave.
    if (!si || this.cancion) return;
    this.cancion = "grabando";
    try { const s = ctx.createBufferSource(); s.buffer = await Musica.grabar(ctx); s.loop = true; s.connect(this.musicaVol); s.start(); this.cancion = s; } catch { this.cancion = null; } // Si no se puede, el juego sigue sin música.
  }

  /* ---------- Sonidos de un solo golpe ---------- */
  soplo(vol, dura, desde, hasta, q = 1, tarde = 0, tipo = "bandpass") {
    const { ctx } = this, t = ctx.currentTime + tarde, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = this.ruido; f.type = tipo; f.Q.value = q; f.frequency.setValueAtTime(desde, t); f.frequency.exponentialRampToValueAtTime(hasta, t + dura);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(.012, dura / 5)); g.gain.exponentialRampToValueAtTime(.0001, t + dura);
    s.connect(f).connect(g).connect(this.todo); s.start(t, Math.random() * 1.2, dura + .05);
  }
  nota(vol, dura, desde, hasta = desde, tipo = "triangle", tarde = 0, tope = 6000) {
    const { ctx } = this, t = ctx.currentTime + tarde, o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = tipo; o.frequency.setValueAtTime(desde, t); o.frequency.exponentialRampToValueAtTime(hasta, t + dura); f.type = "lowpass"; f.frequency.value = tope;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.setValueAtTime(vol, t + dura * .5); g.gain.exponentialRampToValueAtTime(.0001, t + dura);
    o.connect(f).connect(g).connect(this.todo); o.start(t); o.stop(t + dura + .02);
  }
  porrazo(f) { const v = VOLUMEN.golpes * f; this.nota(v, .16, 170, 60, "sine"); this.soplo(v * .5, .09, 900, 300); }
  splash(f) { const v = VOLUMEN.golpes * f; this.soplo(v, .35, 2600, 500, .7); this.soplo(v * .7, .5, 900, 260, .8, .05); for (let i = 0; i < 5; i++) this.nota(v * .18, .07, 380 + Math.random() * 500, 900 + Math.random() * 700, "sine", .08 + i * .06); }
  estrellon() {
    const v = VOLUMEN.golpes * .75; this.porrazo(.6); this.soplo(v * .65, .5, 3200, 400, .6);
    for (const [f, c] of [[523, 0], [1187, .02], [1741, .05], [2630, .07], [830, .22], [2210, .26], [640, .42]]) this.nota(v * .16, .3, f, f * .985, "square", c, 4000);
  }
  silbato() { for (const c of [0, .3]) for (let i = 0; i < (c ? 12 : 6); i++) this.nota(VOLUMEN.golpes * .3, .036, 2350, 2500, "square", c + i * .036, 5200); }
  trombon() { [[233, .26], [220, .26], [208, .26], [185, .8]].reduce((t, [f, d]) => (this.nota(VOLUMEN.musiquitas * .9, d, f, d > .5 ? f * .8 : f * .97, "sawtooth", t, 1100), t + d + .03), .15); }
  campanas(notas, paso = .09, tarde = 0) { notas.forEach((f, i) => this.nota(VOLUMEN.musiquitas, i === notas.length - 1 ? .4 : .13, f, f, "triangle", tarde + i * paso)); }
  tic() { if (this.ctx && !this.callado) this.nota(.12, .05, 700, 420, "triangle"); }
  compra() { if (this.ctx && !this.callado) { this.soplo(.25, .3, 1400, 4200, .8); this.campanas([784, 988, 1319, 1568], .08, .2); } } // Pistola de pintura y caja registradora.
  final(record) { if (this.ctx && !this.callado && record) this.campanas([523, 659, 784, 1047, 1319], .1, .15); }

  /* ---------- Cada imagen ---------- */
  cuadro(dt, sim, enemigos, jugando, id, m) {
    if (!this.ctx || this.callado) return;
    const { v } = this, t = this.ctx.currentTime, ir = (p, x, lento = .05) => p.setTargetAtTime(x, t, lento);
    if (this.deQuien !== id) { this.motor?.quitar(); this.motor = this.motorDe(id); this.deQuien = id; }
    this.traerMotor(id);
    if (!jugando) { // Pausa, menú o resultado: todo se apaga suave.
      this.motor.poner(v.vueltas *= .9, 0, 0); this.otra.poner(.3, 0, 0);
      for (const p of [this.viento.g, this.llanta.g, this.lazo.g, this.heli.g, this.sirenaVol.gain]) ir(p, 0);
      return;
    }
    const est = MOTORES[id], rapidez = entre(sim.velocidad / m.velocidadMaxima, 0, 1.2), gas = sim.caido ? 0 : sim.gas, x = sim.chasis.getPosition().x;

    // Vueltas del motor: suben con la velocidad y bajan en cada cambio, como una moto de verdad.
    let meta;
    if (est.marchas) {
      const topes = TOPES[est.marchas]; let r = rapidez / topes[v.marcha];
      if (r > .94 && gas > .4 && v.marcha < topes.length - 1) { v.marcha++; v.corte = .11; r = rapidez / topes[v.marcha]; }
      else if (v.marcha && rapidez / topes[v.marcha - 1] < .66) { v.marcha--; r = rapidez / topes[v.marcha]; }
      meta = Math.max(.06 + .45 * gas * (1 - Math.min(1, rapidez * 6)), r * .82 + gas * .14);
    } else meta = .06 + rapidez * .45 + gas * .42;
    if (sim.desdeGolpe < .35) meta += .32 * (1 - sim.desdeGolpe / .35); // Clutchazo
    if (sim.caido) meta = v.caido ? .04 : .9;
    const antes = v.vueltas; v.vueltas += (entre(meta, .02, 1.12) - v.vueltas) * Math.min(1, dt * (meta > v.vueltas ? 13 : 7));
    v.corte = Math.max(0, v.corte - dt);
    this.motor.poner(v.vueltas, v.corte ? 0 : gas, sim.caido ? (v.apaga = Math.max(0, (v.apaga ?? 1) - dt * 1.6)) * VOLUMEN.motor : VOLUMEN.motor * (v.corte ? .35 : 1));
    if (est.truena && gas < .1 && antes > .5 && !sim.caido && Math.random() < dt * 9 * est.truena) this.soplo(.3 * est.truena, .06, 700, 180, .8); // Totazos al soltar el gas.

    ir(this.viento.g, VOLUMEN.viento * rapidez * rapidez); ir(this.viento.f, 350 + 700 * rapidez);
    // Llantas: chillan al frenar duro y patinan en la aguapanela.
    const chilla = sim.caido ? 0 : Math.max(sim.frenoAdelante * (sim.delanteraEnPiso ? 1 : 0), sim.traseraEnPiso ? sim.freno * .25 : 0) * entre((sim.velocidad - 3) / 8, 0, 1);
    ir(this.llanta.g, VOLUMEN.llanta * Math.max(chilla, sim.resbalo > 0 ? .6 : 0), .03); ir(this.llanta.f, sim.resbalo > 0 ? 700 : 1250 + 500 * rapidez);

    // Golpes: caída, rueda que aterriza y policías acostados.
    if (sim.caido && !v.caido) this.estrellon();
    if (sim.delanteraEnPiso && !v.enPiso && v.rueda > .35 && !sim.caido) this.porrazo(.6);
    if (x > v.x && x - v.x < 5 && !sim.caido) for (const lejos of [0, m.entreEjes]) if (sim.reductores(v.x + lejos, x + lejos).length && (lejos ? sim.delanteraEnPiso : sim.traseraEnPiso)) this.porrazo(.75);
    v.caido = sim.caido; v.enPiso = sim.delanteraEnPiso; v.x = x; if (sim.tiempoRueda || sim.delanteraEnPiso) v.rueda = sim.tiempoRueda;

    Voces.cuadro(this, sim, enemigos); // Antes de lo demás: compara con la imagen anterior.
    this.enemigos(sim, enemigos, ir);
  }

  enemigos(sim, e, ir) {
    const { v } = this, tipo = e.tipo, chasis = e.detenido ? .6 : 1;
    const h = tipo === "helicoptero" ? e.helicoptero : null, cerca = h ? 1 / (1 + (h.x / 5) ** 2 + Math.max(0, h.y - 3) / 2) : 0;
    ir(this.heli.g, VOLUMEN.helicoptero * 2.4 * cerca, .1);
    const pisados = sim.charcos.filter(q => q.pisado).length;
    if (pisados > v.pisados) this.splash(1); else if (sim.charcos.length > v.charcos) this.splash(.35);
    v.charcos = sim.charcos.length; v.pisados = pisados;

    // Los que persiguen: su motico y la sirena suenan más duro entre más cerca.
    const ella = tipo === "beso" ? e.admiradora : null, banda = tipo === "parceros", sigue = tipo === "patrulla" || e.ladron || !!ella || banda;
    const lejos = banda ? .8 * entre(Math.min(e.t / LLEGAN, (LLEGAN + e.a.parcerosDura + SEVAN - e.t) / SEVAN), 0, 1) : ella ? entre(1.2 - Math.abs(ella.x) / 11, 0, .7) : sigue ? entre(1.25 - (e.distancia + (e.robo || 0)) / 12, 0, 1) : 0;
    this.otra.poner(sigue ? (banda ? .6 + .08 * Math.sin(e.t * 3) : ella ? .5 + ella.rueda : e.seVa ? Math.max(0, .5 - e.seVa * .4) : .62 + .06 * Math.sin(e.t * 5)) : .3, sigue ? .5 : 0, VOLUMEN.otraMoto * lejos * chasis);
    this.sirena.frequency.setValueAtTime(e.t % .8 < .4 ? 830 : 1110, this.ctx.currentTime);
    ir(this.sirenaVol.gain, tipo === "patrulla" && !e.detenido ? VOLUMEN.sirena * lejos * (e.seVa ? Math.max(0, 1 - e.seVa) : 1) : 0);
    ir(this.lazo.g, e.ladron && !e.lazo && !e.seVa && !e.detenido ? .3 * lejos * (.35 + .65 * Math.max(0, Math.sin(e.t * 9))) : 0, .02);
    if (e.ladron && v.tipo !== "ladron") [98, 104, 98, 104, 98, 147].forEach((f, i) => this.nota(VOLUMEN.musiquitas * .9, .16, f * 2, f * 2, "sawtooth", i * .17, 900)); // ¡Peligro!
    if (e.lazo && !v.lazo) this.soplo(.5, .7, 500, 2600, 2.5);                      // El lazo volando
    if (e.lazo > AMAGA && v.lazo <= AMAGA) { this.soplo(.7, .07, 3800, 1500, .8); this.nota(.35, .4, 150, 330, "sawtooth", 0, 1200); } // ¡Tas! Se templa
    if (e.seVa && !v.seVa) { for (let i = 0; i < 4; i++) this.soplo(.5, .1, 600, 150, .7, i * .19); this.campanas([659, 784, 1047], .1, .25); }
    if (e.detenido && !v.detenido) { if (e.ladron) this.trombon(); else this.silbato(); }
    if (e.noche && !v.noche) { this.campanas([262, 392, 523, 659, 784, 1047], .1); for (let i = 0; i < 9; i++) { this.soplo(.12, .4, 700, 2600, 3, i * .55); this.nota(.4, .3, 130, 45, "sine", .5 + i * .55); this.soplo(.3, .5, 1900, 350, .6, .5 + i * .55); } } // Pólvora
    const lata = !!e.vendedor?.fin, dada = lata && e.vendedor.dada; // Energizante y turbo
    if (e.vendedor && !v.vende) this.campanas([1319, 1568], .12);
    if (lata && !v.lata) { if (dada) { this.soplo(.5, .28, 5200, 2600, 1.2); this.campanas([659, 988, 1319], .08, .12); } else this.nota(.25, .35, 330, 190, "triangle"); } // ¡Tsss!
    if (e.turbos > (v.turbos ??= e.turbos)) { this.soplo(.75, 2.2, 420, 2400, .8); this.nota(.4, .5, 90, 260, "sawtooth", 0, 900); this.porrazo(.5); }
    v.vende = !!e.vendedor; v.lata = lata; v.turbos = e.turbos;
    const q = e.vieja, avisa = !!q?.avisada, salta = q?.salta > 0, golpe = q?.golpe > 0; // La viejita
    if (avisa && !v.avisa) for (const c of [0, .16, .32]) this.nota(.3, .1, 988, 988, "square", c, 3200);
    if (salta && !v.salta && !sim.caido) { this.nota(.4, .3, 260, 900, "sine"); this.campanas([659, 784, 1047], .08, .3); }
    if (golpe && !v.golpe) this.trombon();
    v.avisa = avisa; v.salta = salta; v.golpe = golpe;
    v.noche = e.noche;
    if (e.ganadas > (v.ganadas ??= e.ganadas)) { v.serie = this.ctx.currentTime - (v.ultima || 0) < 1 ? Math.min(7, (v.serie ?? -1) + 1) : 0; v.ultima = this.ctx.currentTime; const f = [784, 880, 988, 1175, 1319, 1568, 1760, 1976][v.serie]; this.nota(VOLUMEN.monedas, .07, f, f, "triangle"); this.nota(VOLUMEN.monedas, .22, f * 1.5, f * 1.5, "triangle", .06); } // ¡Tilín! Cada una más agudita.
    v.ganadas = e.ganadas;
    if (e.domi && !v.domi) { this.soplo(.35, 2.6, 260, 620, 1.2); for (const c of [.7, .95, 1.5]) for (const f of [660, 830]) this.nota(.16, .17, f, f, "square", c, 2600); } // Pasa pitando
    v.domi = !!e.domi;
    const monto = !!e.fan?.sube; if (e.fan && !v.fan) this.campanas([523, 659, 784], .11); if (monto && !v.monto) this.campanas([659, 784, 988, 1319], .08);
    v.fan = !!e.fan; v.monto = monto;
    if (e.enAire.length > (v.volando || 0)) this.soplo(.3, .5, 900, 2400, 3);                                                     // Botella volando
    v.volando = e.enAire.length;
    if (e.trancazo > (v.trancazo || 0)) { this.porrazo(.5); for (const [f, c] of [[2900, 0], [3700, .03], [4500, .06], [3300, .1]]) this.nota(.12, .14, f, f * .9, "triangle", c); this.soplo(.35, .16, 4200, 2600, .8); } // ¡Tas!
    v.trancazo = e.trancazo;
    if (e.foto > FOTO.clic && !(v.foto > FOTO.clic)) { this.soplo(.45, .035, 5200, 3800, 1.5); this.soplo(.4, .05, 3600, 2400, 1.5, .09); this.nota(.1, .35, 2600, 4200, "sine", .12); } // ¡Clic!
    v.foto = e.foto;
    if (banda && v.tipo !== "parceros") this.campanas([392, 523, 659, 784, 1047], .09);
    if (e.libera > 0 && !(v.libera > 0)) { this.campanas([523, 659, 784, 1047, 784, 1047, 1319, 1568], .13); for (let i = 0; i < 4; i++) this.soplo(.3, .4, 1900, 350, .6, .4 + i * .4); } // ¡Fanfarria!
    if (e.cambio > 0 && !(v.cambio > 0) && e.cambio < 1) e.poder?.suena(this);
    v.cambio = e.cambio;
    v.libera = e.libera;
    if (ella && v.tipo !== "beso") this.campanas([392, 494, 587, 740], .14);
    if (e.vuelo > 0 && !(v.vuelo > 0)) { this.soplo(.5, .05, 1800, 3200, 2); this.nota(.4, .09, 620, 1500, "sine", .03); } // ¡Mua!
    if (e.besado && !v.besado) this.campanas([784, 988, 1175, 1568, 1976], .07);
    v.vuelo = e.vuelo; v.besado = e.besado;
    v.tipo = tipo; v.lazo = e.lazo; v.seVa = e.seVa; v.detenido = e.detenido;
  }
}
