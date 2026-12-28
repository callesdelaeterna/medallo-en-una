/* INTRO DE CALLES GAMES. Un solo archivo: el logo, la animación y el sonido van aquí adentro.
   Cómo se usa: ponerlo de PRIMERO dentro de <body>, antes que los demás scripts:

     <script src="js/intro.js" data-tono="dia" data-silencio="silencio"></script>

   data-tono      "dia" (fondo blanco, arranque de moto) o "noche" (fondo negro, luces que fallan; para el de zombies).
   data-silencio  opcional: nombre de la clave de localStorage donde el juego guarda true si está en silencio.
   data-toque     "no" para que arranque sola, sin "Toca para empezar". Ojo: sin un toque el celular no deja sonar nada.
   data-siempre   "si" para mostrarla cada vez que carga la página. Normal: una vez por visita.
   data-manual    "si" para no arrancar sola; se llama con IntroCalles({ tono: "noche" }).

   Un toque durante la intro la salta. Al terminar avisa con el evento "introlista" en window. */
const IntroCalles = (() => {
  // ---- LO QUE SE PUEDE MOVER ----
  const VOLUMEN = .7;
  const TEXTO = { toque: "Toca para empezar", final: "presenta" };
  const TONOS = {
    dia:   { fondo: "#ffffff", calles: "#635346", games: "#9CC634", torre: "#000000", cruz: "#0093B5", texto: "#1b1e23" },
    noche: { fondo: "#14171b", calles: "#ffffff", games: "#9CC634", torre: "#ffffff", cruz: "#2FB6D6", texto: "#ffffff" }
  };
  // Milisegundos desde el toque. Dibujo y sonido usan los mismos números.
  const TIEMPOS = {
    dia:   { torre: 0,   calles: 760,  games: 1230, cruz: 1950, b1: 2130, b2: 2310, final: 2650, fin: 3900 },
    noche: { torre: 950, calles: 1550, games: 2200, cruz: 450,  b1: 3000, b2: 3220, final: 3500, fin: 4900 }
  };

  // ---- EL LOGO ----
  const TORRE = "M278.6 23C281 41 285.5 52 292.8 63.5C288.2 53 284 41 280.6 23Z M268.6 64C267 91 251 111.5 224.6 124.3L226.2 127C254.5 113.5 270.4 93 270.2 64Z M220 131.6L226 128.2L215 464H210.4Z M270 85.5H279.4L285.4 464H270Z M324.6 118H331.6L347.4 464H341Z";
  const CALLES = [
    "M69.37 161.25H90.55C91.75 109.14 85 94 58.2 94C30.5 94 25.23 112.13 25.29 183.39C25.43 262.97 28.5 275 59.5 275C88 275 92.68 252.10 90.71 205.02H71.20C71.95 240.80 69.72 253.8 58.2 253.8C46 253.8 45.83 238.63 46.01 180.29C45.75 125.22 46.32 114 58.80 114C71.06 114 71.15 128.42 70.69 161.30Z",
    "M110.2 97H145.4L161.2 272H140.2L136.4 224H118L113.8 272H93L110.2 97ZM126.6 118L118.9 204H135.4L128.2 118Z",
    "M169 97H189.8V250H221.6L221 272H169Z",
    "M228 97H248.8V108C243 115 236 121 228 125Z",
    "M284 97H338.6V118H304.8V172.7H338V192.7H304.8V250H338V272H284Z",
    "M386.25 151.54H404.67C409.52 101.02 400.71 94 374.5 94C348 94 345.23 110.36 345.46 134.18C345.56 170.74 347.54 174.24 362.06 184.65C381.18 198.54 388.82 196.63 387.95 219.30C388.46 247.12 387.19 254.4 375.5 254.4C362.93 254.4 363.41 240.88 364.36 213.55H346.58C343.69 253.81 346 275 377.5 275C404.8 275 407.17 255.88 407.50 224.61C407.83 193.23 405.89 189.35 393.25 180.29C377.15 169.04 364.10 167.31 364.56 150.10C364.08 120.77 364.20 114 376 114C388.17 114 388.21 125.10 387.14 151.91Z"];
  const GAMES = [
    "M93.5 345V324C93.5 300 81 288 59.3 288C37.5 288 25 300 25 324V429C25 453 37.5 465 59.3 465C81 465 93.5 453 93.5 429V367H58.5V390.5H68.6V427C68.6 436 65.5 440.3 59.3 440.3C53 440.3 50 436 50 427V326C50 317 53 312.7 59.3 312.7C65.5 312.7 68.6 317 68.6 326V345Z",
    "M122.8 290H155.5L178.2 463H153.5L150.5 438.5H127.9L124.5 463H99.5ZM139.1 356L131.3 413.5H146.8Z",
    "M186.5 463V290H216.5L237 379L257.5 290H287.5V463H262.5V370L245.5 437H228.5L211.5 370V463Z",
    "M295.5 290H346V314.7H320V364H340.5V388.5H320V438.5H346V463H295.5Z",
    "M383 342H408.2V324C408.2 300 398 288 379.6 288C361 288 351 300 351 323C351 349 356 359 369.5 375.5C380.5 389 383.4 396 383.4 414V427C383.4 436 381.5 440.3 379.4 440.3C376.6 440.3 375.6 436 375.6 427V404H351V429C351 453 361 465 379.6 465C398.4 465 408.4 453 408.4 429V411C408.4 389 402.5 376 388.6 359C378 346 375.8 341 375.8 326C375.8 317 376.8 312.7 379.4 312.7C382 312.7 383 317 383 326Z"];
  const CRUZ = "M242.4 149.0H252.4V158.0H261.4V168.0H252.4V177.0H242.4V168.0H233.4V158.0H242.4Z", B1 = "M248.8 199a6.2 6.2 0 1 0 12.4 0a6.2 6.2 0 1 0 -12.4 0Z", B2 = "M233.8 213a6.2 6.2 0 1 0 12.4 0a6.2 6.2 0 1 0 -12.4 0Z";

  const CSS = `
#ic { position:fixed; inset:0; z-index:99; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2vmin; background:var(--f); cursor:pointer; user-select:none; -webkit-user-select:none; touch-action:none; -webkit-tap-highlight-color:transparent; }
#ic svg { display:block; height:min(74vh, 92vw); width:auto; max-width:none; overflow:visible; }
#ic svg, #ic path { stroke:none !important; filter:none; } /* Que los estilos del juego no le pongan borde. */
#ic p { position:relative; height:1.3em; width:100%; margin:0; text-align:center; font:600 clamp(16px, 5.2vmin, 34px)/1.3 Lexend, system-ui, sans-serif; color:var(--x); }
#ic p span { position:absolute; inset:0; }
#ic .l, #ic .fin { opacity:0; }
#ic .p { transform-box:fill-box; transform-origin:center; }
#ic .l.g { transform-box:fill-box; transform-origin:50% 100%; }
#ic.espera .p.cr { animation:ic-late 1.2s ease-in-out infinite; }
#ic.va .toca { opacity:0; }
#ic.va .fin { animation:ic-ve .3s var(--d) both; }
#ic.sale { pointer-events:auto; transition:opacity .35s, transform .45s cubic-bezier(.6,0,.8,.3); }
#ic.dia.sale { transform:translateY(-102%); }
#ic.noche.sale { opacity:0; }
/* Día: la torre se agacha, sube, y caen las letras. */
#ic.dia.va .t { animation:ic-sube .82s both; }
#ic.dia.va.directo .t { animation-name:ic-subeya; }
#ic.dia.va .l { opacity:1; animation:ic-letra .36s cubic-bezier(.2,.8,.2,1) var(--d) both; }
#ic.dia.va .l.g { animation:ic-brota .4s cubic-bezier(.3,1.5,.5,1) var(--d) both; }
#ic.dia.va .p { animation:ic-sevan .16s both, ic-salta .26s cubic-bezier(.3,1.7,.5,1) var(--d) forwards; }
#ic.dia.va.directo .p { animation:ic-salta .26s cubic-bezier(.3,1.7,.5,1) var(--d) both; }
/* Noche: todo se apaga y la luz vuelve fallando. */
#ic.noche.va .t { animation:ic-falla .6s linear var(--d) both; }
#ic.noche.va .l { animation:ic-falla .6s linear var(--d) both; }
#ic.noche.va .p { animation:ic-falla .45s linear var(--d) both; }
#ic.noche.va .mala { animation:ic-falla .6s linear var(--d) both, ic-parpadea 1.9s linear 2.95s forwards; }
@keyframes ic-late { 50% { transform:scale(.78); } }
@keyframes ic-sube { 0% { transform:none; animation-timing-function:ease-in; } 27% { transform:translateY(460px); animation-timing-function:cubic-bezier(.2,.8,.2,1); } 100% { transform:none; } }
@keyframes ic-subeya { 0%, 27% { transform:translateY(460px); animation-timing-function:cubic-bezier(.2,.8,.2,1); } 100% { transform:none; } }
@keyframes ic-letra { from { transform:translateY(190px); } }
@keyframes ic-brota { from { transform:scaleY(0); } }
@keyframes ic-sevan { to { transform:scale(0); } }
@keyframes ic-salta { from { transform:scale(0); } to { transform:scale(1); } }
@keyframes ic-falla { 0% { opacity:0; } 12% { opacity:.75; } 26% { opacity:.08; } 62% { opacity:.15; } 74%, 100% { opacity:1; } }
@keyframes ic-parpadea { 0%, 22% { opacity:1; } 25% { opacity:.12; } 40% { opacity:.2; } 44%, 76% { opacity:1; } 79% { opacity:.12; } 88%, 100% { opacity:1; } }
@keyframes ic-ve { from { opacity:0; } to { opacity:1; } }
@media (prefers-reduced-motion: reduce) {
  #ic *, #ic.va * { animation:none !important; }
  #ic.va .l, #ic.va .fin { opacity:1; }
  #ic.sale { transform:none !important; opacity:0; }
}`;

  function dibujar(tono, T) {
    const c = TONOS[tono], s = ms => `--d:${(ms / 1000).toFixed(2)}s`;
    const paso = tono === "dia" ? 60 : 85;
    const letra = (d, i, clase, color, desde) => `<path class="l ${clase}" style="${s(desde + i * paso)}" fill="${color}" fill-rule="evenodd" d="${d}"/>`;
    return `<svg viewBox="0 0 434 480" role="img" aria-label="Calles Games">
<defs><clipPath id="ic-piso"><rect width="434" height="464.5"/></clipPath><clipPath id="ic-renglon"><rect width="434" height="276"/></clipPath></defs>
<g clip-path="url(#ic-piso)"><path class="t" style="${s(T.torre)}" fill="${c.torre}" d="${TORRE}"/></g>
<g clip-path="url(#ic-renglon)">${CALLES.map((d, i) => letra(d, i, "", c.calles, T.calles)).join("")}</g>
${GAMES.map((d, i) => letra(d, i, i === 3 ? "g mala" : "g", c.games, T.games)).join("")}
<path class="p cr" style="${s(T.cruz)}" fill="${c.cruz}" d="${CRUZ}"/><path class="p" style="${s(T.b1)}" fill="${c.torre}" d="${B1}"/><path class="p" style="${s(T.b2)}" fill="${c.torre}" d="${B2}"/>
</svg><p style="${s(T.final)}"><span class="toca">${TEXTO.toque}</span><span class="fin">${TEXTO.final}</span></p>`;
  }

  // ---- EL SONIDO: lo crea el navegador, no hay archivos de audio ----
  function sonar(ctx, tono, T, cero) {
    const sale = ctx.createGain(), tope = ctx.createDynamicsCompressor();
    sale.gain.value = VOLUMEN; sale.connect(tope); tope.connect(ctx.destination);
    const a = ms => cero + ms / 1000;
    const soplo = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), datos = soplo.getChannelData(0);
    for (let i = 0; i < datos.length; i++) datos[i] = Math.random() * 2 - 1;
    // Nota: de una frecuencia a otra, con subida y caída suaves.
    const nota = (ms, dura, f1, f2, nivel, forma = "square", filtro = 9000, ataque = .005) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(), t = a(ms), d = dura / 1000;
      o.type = forma; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + d);
      f.type = "lowpass"; f.frequency.value = filtro;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(nivel, t + ataque); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(f); f.connect(g); g.connect(sale); o.start(t); o.stop(t + d + .02);
    };
    const ruido = (ms, dura, centro, nivel, q = 1) => {
      const b = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = a(ms), d = dura / 1000;
      b.buffer = soplo; b.loop = true; f.type = "bandpass"; f.frequency.value = centro; f.Q.value = q;
      g.gain.setValueAtTime(nivel, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      b.connect(f); f.connect(g); g.connect(sale); b.start(t, Math.random() * .4); b.stop(t + d + .02);
    };
    if (tono === "dia") {
      // El arranque: un motor que se agacha y acelera mientras sube la torre.
      nota(0, 230, 95, 48, .3, "sawtooth", 700);
      const o = ctx.createOscillator(), corte = ctx.createOscillator(), hondo = ctx.createGain(), g = ctx.createGain(), f = ctx.createBiquadFilter();
      o.type = "sawtooth"; o.frequency.setValueAtTime(46, a(200)); o.frequency.exponentialRampToValueAtTime(185, a(720)); o.frequency.exponentialRampToValueAtTime(90, a(1050));
      corte.type = "square"; corte.frequency.setValueAtTime(23, a(200)); corte.frequency.exponentialRampToValueAtTime(92, a(720)); corte.frequency.exponentialRampToValueAtTime(45, a(1050));
      f.type = "lowpass"; f.frequency.setValueAtTime(400, a(200)); f.frequency.exponentialRampToValueAtTime(2600, a(720)); f.frequency.exponentialRampToValueAtTime(500, a(1050));
      g.gain.setValueAtTime(.0001, a(200)); g.gain.exponentialRampToValueAtTime(.42, a(420)); g.gain.setValueAtTime(.42, a(720)); g.gain.exponentialRampToValueAtTime(.0001, a(1100));
      hondo.gain.value = .22; corte.connect(hondo); hondo.connect(g.gain);
      o.connect(f); f.connect(g); g.connect(sale); o.start(a(200)); o.stop(a(1120)); corte.start(a(200)); corte.stop(a(1080));
      CALLES.forEach((_, i) => { nota(T.calles + i * 60 + 90, 110, 150, 60, .34, "sine"); ruido(T.calles + i * 60 + 90, 45, 1800, .14); });
      GAMES.forEach((_, i) => nota(T.games + i * 60 + 60, 130, [262, 330, 392, 523, 659][i], [262, 330, 392, 523, 659][i] * 1.02, .15, "square", 3200));
    } else {
      // La noche: un zumbido de cable viejo y chispazos.
      nota(60, 4700, 55, 52, .2, "sawtooth", 260, 1.2); nota(60, 4700, 58.5, 51, .16, "sawtooth", 200, 1.8);
      const chispa = (ms, n = .3) => { ruido(ms, 55, 3400, n, .8); ruido(ms + 95, 40, 5200, n * .7, .8); nota(ms, 90, 120, 100, n * .5, "sawtooth", 1500); };
      chispa(T.torre + 60, .35);
      CALLES.forEach((_, i) => i % 2 || chispa(T.calles + i * 85 + 60, .22));
      GAMES.forEach((_, i) => i % 2 || chispa(T.games + i * 85 + 60, .24));
      nota(T.games + 560, 900, 70, 34, .5, "sine");
      chispa(3600, .16); chispa(4440, .16);
    }
    // La firma sonora: cruceta, botón, botón. Las mismas tres notas en todos los juegos; de noche van más graves.
    const bajo = tono === "noche" ? .5 : 1, nivel = tono === "noche" ? .26 : .32;
    const [n1, n2, n3] = [784, 1047, 1568].map(f => f * bajo);
    nota(T.cruz, 170, n1, n1, nivel, "square", 4200); nota(T.b1, 170, n2, n2, nivel, "square", 4200); nota(T.b2, 700, n3, n3, nivel, "square", 4200);
    nota(T.b2, 900, n1 / 2, n1 / 2, nivel * .7, "triangle"); nota(T.b2, 900, n2 / 2, n2 / 2, nivel * .7, "triangle");
    return sale;
  }

  let puesta = false;
  function mostrar(op = {}) {
    if (puesta) return Promise.resolve(false);
    puesta = true;
    const tono = op.tono === "noche" ? "noche" : "dia", T = TIEMPOS[tono], c = TONOS[tono], conToque = op.toque !== false;
    let estilo = document.getElementById("ic-css");
    if (!estilo) { estilo = document.createElement("style"); estilo.id = "ic-css"; estilo.textContent = CSS; document.head.append(estilo); }
    const caja = document.createElement("div");
    caja.id = "ic"; caja.className = tono + " espera"; caja.style.setProperty("--f", c.fondo); caja.style.setProperty("--x", c.texto);
    caja.setAttribute("role", "button"); caja.setAttribute("aria-label", "Calles Games. " + TEXTO.toque); caja.tabIndex = 0;
    caja.innerHTML = dibujar(tono, T);
    document.body.prepend(caja);
    caja.focus({ preventScroll: true });

    return new Promise(listo => {
      let estado = "espera", ctx = null, volumen = null, reloj = 0;
      function arrancar(directo) {
        estado = "va"; caja.classList.remove("espera"); caja.classList.add("va"); if (directo) caja.classList.add("directo");
        if (!op.silencio) try {
          ctx = new (window.AudioContext || window.webkitAudioContext)();
          ctx.resume?.()?.catch?.(() => {});
          if (!directo || ctx.state === "running") volumen = sonar(ctx, tono, T, ctx.currentTime + .03);
        } catch { ctx = null; } // Sin sonido la intro sigue igual.
        reloj = setTimeout(salir, T.fin);
      }
      function salir() {
        if (estado === "sale") return;
        estado = "sale"; clearTimeout(reloj); caja.classList.add("sale");
        try { volumen?.gain.setTargetAtTime(0, ctx.currentTime, .08); } catch {}
        setTimeout(() => {
          for (const e of EVENTOS) removeEventListener(e, oir, OPCIONES);
          caja.remove(); puesta = false; try { ctx?.close()?.catch?.(() => {}); } catch {}
          listo(true); dispatchEvent(new CustomEvent("introlista"));
        }, 480);
      }
      // Mientras está la intro, ningún toque ni tecla le llega al juego.
      const EVENTOS = ["pointerdown", "pointerup", "touchstart", "touchend", "mousedown", "mouseup", "click", "keydown", "keyup"], OPCIONES = { capture: true, passive: false };
      function oir(e) {
        if (e.metaKey || e.ctrlKey || e.altKey || e.key === "Tab") return;
        e.stopImmediatePropagation();
        // "click" y las teclas son los que sí dan permiso para sonar en todos los celulares.
        if (e.type !== "click" && !(e.type === "keydown" && !e.repeat)) return;
        e.preventDefault();
        if (estado === "espera") arrancar(false); else if (estado === "va") salir();
      }
      for (const e of EVENTOS) addEventListener(e, oir, OPCIONES);
      if (!conToque) arrancar(true);
    });
  }
  mostrar.sonar = sonar; mostrar.TIEMPOS = TIEMPOS;

  // Arranque automático según lo que diga la etiqueta <script>.
  const d = document.currentScript?.dataset;
  if (d && d.manual !== "si") {
    let vista = false, silencio = false;
    try { vista = d.siempre !== "si" && sessionStorage.getItem("introCalles") === "1"; sessionStorage.setItem("introCalles", "1"); } catch {}
    try { silencio = !!d.silencio && JSON.parse(localStorage.getItem(d.silencio)) === true; } catch {}
    if (!vista) mostrar({ tono: d.tono, toque: d.toque !== "no", silencio });
  }
  return mostrar;
})();
