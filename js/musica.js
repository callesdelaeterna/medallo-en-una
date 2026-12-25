/* MÚSICA: un beat tranquilo, original. Lo compone el juego, no hay archivos de audio.
   Se graba una sola vez en la memoria (24 compases, más o menos minuto y cuarto) y se repite sin corte.
   El volumen está en VOLUMEN.musica, en sonido.js. */

const BEAT = {
  pulso: 74,     // Velocidad. Más bajo = más dormido.
  columpio: .16, // Qué tan "caído" va el ritmo. 0 = derechito.
  brillo: 3400,  // Más bajo = más opaco, como oído desde la otra pieza.
};
// Un acorde por compás: [bajo, notas del piano]. Los números son teclas: 60 es el do de la mitad.
const ACORDES = {
  re: [38, [53, 57, 60, 64]], sol: [43, [53, 57, 59, 64]], doo: [36, [52, 55, 59, 62]], la: [45, [52, 55, 60, 59]],
  fa: [41, [52, 57, 60, 55]], mi: [40, [50, 55, 59, 62]], mi7: [40, [50, 56, 59, 65]]
};
const VUELTA = ["re", "sol", "doo", "la", "re", "sol", "doo", "la",  "fa", "mi", "re", "doo", "fa", "mi", "re", "sol",  "la", "re", "fa", "mi7", "la", "re", "fa", "sol"];
// La melodía: [compás, tiempo (0 a 4), tecla, cuánto dura en tiempos].
const MELODIA = [
  [2, .5, 76, .5], [2, 1, 79, 1], [2, 2.5, 74, 1.2], [3, 1, 72, .5], [3, 1.5, 74, .5], [3, 2, 69, 1.8],
  [6, .5, 76, .5], [6, 1, 74, .5], [6, 1.5, 71, 1], [6, 3, 67, 1], [7, 1, 69, 2],
  [8, 0, 72, .75], [8, 1, 76, .5], [8, 1.5, 79, 1.5], [9, .5, 74, .5], [9, 1, 71, 1.5], [10, .5, 69, .5], [10, 1, 72, .5], [10, 1.5, 77, 1.5], [11, 1, 76, 1], [11, 2.5, 74, 1.3],
  [12, 0, 72, .75], [12, 1, 76, .5], [12, 1.5, 81, 1.5], [13, .5, 79, .5], [13, 1, 74, 1.5], [14, .5, 77, .5], [14, 1, 76, .5], [14, 1.5, 72, 1], [15, 1, 71, .5], [15, 1.5, 74, 2],
  [18, 1, 69, .5], [18, 1.5, 72, 1.5], [19, 1, 71, 2], [21, .5, 74, .5], [21, 1, 77, 1], [21, 2.5, 76, 1], [22, 1, 72, 2]
];

const Musica = {
  // Devuelve la canción grabada, lista para repetir. Se graba de a dos compases: así es mucho más liviano para el celular.
  async grabar(salida) {
    const Lento = window.OfflineAudioContext || window.webkitOfflineAudioContext, negra = 60 / BEAT.pulso, trozo = 2 * 4 * negra, cola = 3;
    const nuevo = sr => new Lento(2, Math.ceil((trozo + cola) * sr), sr);
    let sr = 24000; try { nuevo(sr); } catch { sr = 44100; } // Los celulares viejos solo aceptan 44100.
    const n = Math.round(VUELTA.length * 4 * negra * sr), b = salida.createBuffer(2, n, sr), lados = [b.getChannelData(0), b.getChannelData(1)];
    for (let k = 0; k < VUELTA.length; k += 2) {
      const c = nuevo(sr); this.componer(c, negra, k, k + 2);
      const hecho = await new Promise((bien, mal) => { c.oncomplete = e => bien(e.renderedBuffer); c.startRendering()?.catch?.(mal); });
      // Lo que queda sonando se suma a lo que sigue, y al final de todo, al comienzo: así no se nota dónde se repite.
      const ini = Math.round(k * 4 * negra * sr);
      lados.forEach((a, l) => { const de = hecho.getChannelData(l); for (let i = 0; i < de.length; i++) a[(ini + i) % n] += de[i]; });
    }
    let max = 0; for (const a of lados) for (const v of a) max = Math.max(max, Math.abs(v));
    for (const a of lados) for (let i = 0; i < n; i++) a[i] *= .8 / max;
    return b;
  },

  // Escribe los compases de "desde" a "hasta".
  componer(c, negra, desde, hasta) {
    let semilla = 7 + desde; const azar = () => (semilla = semilla * 16807 % 2147483647) / 2147483647; // Siempre sale la misma canción.
    const hz = n => 440 * 2 ** ((n - 69) / 12), gana = (v, a) => { const g = c.createGain(); g.gain.value = v; g.connect(a); return g; };
    const pasa = (tipo, f, a, q = .6) => { const n = c.createBiquadFilter(); n.type = tipo; n.frequency.value = f; n.Q.value = q; n.connect(a); return n; };
    const cinta = pasa("lowpass", BEAT.brillo, c.destination);
    // Eco de sala pequeña.
    const eco = c.createConvolver(), sala = c.createBuffer(2, c.sampleRate * 1.4, c.sampleRate);
    for (let k = 0; k < 2; k++) { const d = sala.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (azar() * 2 - 1) * Math.exp(-i / c.sampleRate * 4.5); }
    eco.buffer = sala; eco.connect(gana(.22, cinta));
    const ruido = c.createBuffer(1, c.sampleRate, c.sampleRate); { const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = azar() * 2 - 1; }
    const tiempo = (compas, t) => { const medio = Math.floor(t * 2 + .001); return ((compas - desde) * 4 + t + (medio % 2 ? BEAT.columpio : 0)) * negra + azar() * .008; };

    const piano = gana(1, cinta); piano.connect(eco); const canta = gana(1, cinta); canta.connect(eco); const bateria = gana(1, cinta);
    const tono = (a, t, f, vol, dura, sube, tipo = "sine") => {
      const o = c.createOscillator(), g = c.createGain(); o.type = tipo; o.frequency.value = f; o.detune.value = (azar() - .5) * 9;
      g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + sube); g.gain.exponentialRampToValueAtTime(.0001, t + dura);
      o.connect(g).connect(a); o.start(t); o.stop(t + dura + .02); return o;
    };
    const golpe = (a, t, vol, dura) => { const s = c.createBufferSource(), g = c.createGain(); s.buffer = ruido; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dura); s.connect(g).connect(a); s.start(t, azar() * .8, dura + .02); };
    const platillo = pasa("highpass", 5200, bateria), caja = pasa("bandpass", 1700, bateria, .7);

    for (let k = desde; k < hasta; k++) {
      const nombre = VUELTA[k], [bajo, notas] = ACORDES[nombre], calma = k >= 16 && k < 20; // En la mitad la batería descansa.
      // Piano eléctrico: el acorde regado y un toquecito después.
      for (const [t0, vol, dura] of [[0, .075, 3.6], [k % 2 ? 2.5 : 1.5, .042, 1.8]]) notas.forEach((n, i) => {
        const t = tiempo(k, t0) + i * .022; tono(piano, t, hz(n), vol, dura * negra, .012); tono(piano, t, hz(n) * 2, vol * .28, dura * negra * .5, .006); tono(piano, t, hz(n) * 4, vol * .07, .25, .003);
      });
      // Bajo.
      for (const [t0, n, dura] of [[0, bajo, 1.7], [1.5, bajo, .7], [2.5, k % 4 === 3 ? bajo + 7 : bajo + 12, 1.1]]) { const t = tiempo(k, t0); tono(cinta, t, hz(n), .2, dura * negra, .02); tono(cinta, t, hz(n) * 2, .05, dura * negra * .7, .02, "triangle"); }
      if (!calma) {
        for (const t0 of k % 2 ? [0, 1.5, 2.5] : [0, 2.5]) { const t = tiempo(k, t0), o = tono(bateria, t, 50, .34, .26, .004); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(46, t + .09); } // Bombo
        for (const t0 of [1, 3]) { const t = tiempo(k, t0) + .012; golpe(caja, t, .3, .16); tono(bateria, t, 190, .05, .09, .003); } // Caja, un pelo tarde
      }
      for (let i = 0; i < 8; i++) golpe(platillo, tiempo(k, i / 2), (i % 2 ? .035 : .06) * (calma ? .6 : 1) * (.8 + azar() * .4), .05); // Platillito
    }
    // La melodía, como una marimbita suave.
    for (const [k, t0, n, dura] of MELODIA) if (k >= desde && k < hasta) { const t = tiempo(k, t0); tono(canta, t, hz(n), .085, dura * negra + .5, .008); tono(canta, t, hz(n) * 3, .012, .18, .003); }
    // Chispitas de disco viejo.
    const aguja = pasa("bandpass", 2600, cinta, .8); for (let t = 0; t < (hasta - desde) * 4 * negra; t += .08 + azar() * .5) golpe(aguja, t, .015 + azar() * .04, .006);
  }
};
