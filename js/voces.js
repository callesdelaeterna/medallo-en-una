/* VOCES: grabadas para el juego. Los audios están en la carpeta voces/.
   Para cambiar una voz: reemplazar el archivo y dejarle el mismo nombre.
   Suena una a la vez, y mientras habla se le baja al motor y a la música. */

const VOZ = { volumen: 1, baja: .4, caidas: .5 }; // baja: a cuánto queda el resto mientras hablan. caidas: en qué parte de las caídas hablan (.5 = la mitad).
const VOCES = {
  energia: "voces/energia.m4a",         // "Mera chimba, energía": a los 10 segundos en una rueda.
  amamar: "voces/amamar.m4a",           // "A mamar, pirobo": al volarse de los tombos.
  eyamamar: "voces/eyamamar.m4a",       // "Ey, a mamar, pirobo": al salvarse de El Uñas.
  oye: "voces/oye.m4a",                 // "Oye, oye, fuck you...": la viejita, cuando alcanza a saltar.
  metalla: "voces/metalla.m4a",         // "Mor, me talla...": la copiloto, a los 6 segundos de montada.
  mamahuevo: "voces/mamahuevo.m4a",     // "Chamo, eres un mamahuevo": el domiciliario.
  quitate: "voces/quitate.m4a",         // "Vergación, quítate, mamahuevo": el domiciliario.
  quegonorrea: "voces/quegonorrea.m4a", // "No, qué gonorrea": al caerse y cuando roban la moto.
  bebe: "voces/bebe.m4a",               // "Pero mi vida, ¿quién le pegó a mi bebé?": al caerse.
  // El Sr. Bosch ladra en vez de hablar. Perro grande de Craig Smith (freesound.org/s/479629), dominio público.
  ladrido: "voces/ladrido.wav",         // Dos ladridos.
  aguila: "voces/aguila.wav",           // El chillido de El Águila. Gavilán de 1888software (freesound.org/s/575524), dominio público.
  ladridos: "voces/ladridos.wav"        // Cuatro seguidos: al volarse.
};
const VOCES_DOMI = ["mamahuevo", "quitate"]; // Una cada vez que pasa. En el mismo orden que GRITOS_DOMI, en enemigos.js.
const COPILOTO_HABLA = 6;               // Segundos desde que se monta la copiloto.

const Voces = {
  // Se cargan una sola vez. Si alguna no carga, el juego sigue sin ella.
  cargar(s) {
    s.voces = {}; s.hastaVoz = 0;
    for (const [id, ruta] of Object.entries(VOCES)) fetch(ruta).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); })
      .then(datos => new Promise((si, no) => s.ctx.decodeAudioData(datos, si, no))).then(audio => { s.voces[id] = audio; }).catch(() => {});
  },

  // tarde: segundos de espera antes de hablar.
  decir(s, id, tarde = 0) {
    if (mapa === "sinbajar") return; // En Sin Bajarla no habla nadie.
    const { ctx } = s, audio = s.voces[id], t = ctx.currentTime + tarde; if (!audio || t < s.hastaVoz) return;
    const fin = s.hastaVoz = t + audio.duration, voz = ctx.createBufferSource(), vol = ctx.createGain();
    voz.buffer = audio; vol.gain.value = VOZ.volumen; voz.connect(vol).connect(ctx.destination); voz.start(t);
    for (const [g, normal] of [[s.todo.gain, VOLUMEN.todo], [s.musicaVol.gain, s.conMusica ? VOLUMEN.musica : 0]]) { g.setTargetAtTime(normal * VOZ.baja, t, .05); g.setTargetAtTime(normal, fin, .15); }
  },

  // Se llama en cada imagen, antes de que Sonido anote cómo estaba todo. v: cómo estaba en la imagen anterior.
  cuadro(s, sim, e) {
    // Si el piloto tiene su propia voz (voz, en personajes.js), se cambia ahí.
    const di = (id, tarde) => this.decir(s, (e.cambio > 0 && quien.vozPoder || quien.voz)?.[id] || id, tarde);
    if (e.cambio > 0 && s.v.vozCambio === 0 && e.poder?.chilla) { s.hastaVoz = 0; this.decir(s, e.poder.chilla, .05); } // El chillido no espera a nadie.
    s.v.vozCambio = e.cambio;
    const { v } = s, seg = sim.tiempoRueda, monta = e.fan?.sube || 0, libre = !e.tipo && !e.domi && !e.vieja && !(e.fan && monta < 8);
    if (!v.energia && seg >= 10 && seg < 10.5) { v.energia = true; if (libre) di("energia"); }
    if (e.seVa && !v.seVa && !sim.caido) di(e.ladron ? "eyamamar" : "amamar", .1);
    if (e.vieja?.salta > 0 && !v.salta && !sim.caido) this.decir(s, "oye", .75);
    if (monta >= COPILOTO_HABLA && v.monta < COPILOTO_HABLA && !sim.caido) this.decir(s, "metalla");
    v.monta = monta;
    const pasa = e.domi?.t || 0; if (pasa >= 1 && v.pasa < 1 && !sim.caido) this.decir(s, VOCES_DOMI[e.domi.frase % VOCES_DOMI.length]); // Después del pito.
    v.pasa = pasa;
    if (e.detenido && !v.detenido && e.ladron) di("quegonorrea", 1.1);
    // En las caídas se turnan y no hablan siempre, para que no canse.
    if (sim.caido && !v.yaCayo && !e.detenido && !e.atropello && Math.random() < VOZ.caidas) di((s.turnoCaida = !s.turnoCaida) ? "quegonorrea" : "bebe", .4);
    v.yaCayo = sim.caido;
  }
};
