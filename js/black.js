/* CALLES BLACK: la pintura y la ropa legendarias del canal. No se venden: se ganan con los cinco retos de la calle (retos.js).
   Con 3 retos sale la pintura (sirve para todas las motos) y con 5, la ropa (sirve para todos los pilotos).
   Los dos puestos a la vez dan el combo: humo negro y el logo prendido en Medallo Neón. Todo es solo apariencia.
   El logo es el real (marca/logo.png), sobre una chapa blanca: no redibujarlo ni cambiarle los colores. */

EXCLUSIVAS.callesblack = { nombre: "Calles Black", gana: "retos", meta: 3, pide: "Ver los retos", muestra: "linear-gradient(135deg, #353c44 42%, #9CC634 42% 50%, #0093B5 50% 58%, #0b0d10 58%)" };

// Dónde va el logo en cada moto: metros adelante y arriba del eje trasero, ancho en metros y giro en grados.
// Van donde la pierna del piloto no los tape. Si se agrega una moto, ponerla aquí.
const LOGO_EN = {
  la450: [.41, .49, .30, 0], laGigante: [-.15, .39, .28, 0], laCien: [.38, .39, .22, 0], la175: [.34, .33, .22, 0], laAutomatica: [1.02, .42, .26, -14], la250: [.33, .43, .24, 0], la650: [.34, .37, .24, 0],
  laParcera: [.30, .32, .21, 0], laRana: [.30, .43, .23, 0], la500: [.36, .27, .22, 0], laPatrona: [.31, .30, .23, 0], laLlorona: [.12, .43, .24, 0], la200: [.38, .34, .22, 0], la125: [.21, .47, .28, 0], laSuper: [1.03, .55, .27, 6], la660: [.99, .45, .25, 0], la700: [.20, .50, .24, 0]
};

// La ropa: casco, chaqueta, guantes y botas negras. El logo va grande en la espalda y pequeño en el pecho.
PINTAS.callesblack = {
  nombre: "Calles Black", gana: "retos", meta: 5, pide: "Ver los retos", icono: "🏁", muestra: "linear-gradient(135deg, #353c44 42%, #9CC634 42% 50%, #0093B5 50% 58%, #0b0d10 58%)",
  ropa: { black: true, torso: "#262c33", brillo: "#4d5862", brazo: "#262c33", antebrazo: "#262c33", guante: "#0b0d10", puno: "#9CC634", franjas: [], busto: "#262c33", numero: null, suelta: null, pecho: null, capota: null, cinturon: "#0b0d10", pata: false,
    muslo: "#1a1f24", pierna: "#0f1215", rodilla: null, bolsillo: null, bota: true, rayasPierna: ["#0093B5"], tenis: "#0b0d10", suela: "#4a5259", cordones: "#0b0d10" },
  gorro(d) {
    // El casco: tapa la cabeza y deja los ojos afuera.
    d.curva("M330 118 Q318 -4 206 -6 Q62 2 58 180 Q58 318 142 370 Q210 402 304 398 Q372 388 382 318 L378 224 Q300 236 238 218 Q220 180 240 142 Q276 116 330 118 Z", "#1b2025");
    d.curva("M58 180 Q58 318 142 370 Q210 402 304 398 Q350 391 368 360 Q240 372 168 316 Q104 262 116 150 Q124 70 170 8 Q62 34 58 180 Z", "#0b0d10");
    d.trazoLinea("M330 118 Q276 116 240 142 Q220 180 238 218 Q300 236 378 224", "#4d5862", 10);
    d.trazoLinea("M84 236 Q82 120 128 72 Q190 24 292 48", Black.VERDE, 15); d.trazoLinea("M106 252 Q104 136 146 92 Q204 46 306 70", Black.AZUL, 15);
    d.trazoLinea("M206 18 Q256 14 286 34", "rgba(255,255,255,.5)", 9); d.linea([[306, 300], [350, 294]], "#4d5862", 10); d.linea([[308, 326], [350, 320]], "#4d5862", 10);
  },
  encima(d, q) {
    const c = d.c; c.save(); c.translate(...q.k(.6, -.035)); c.rotate(q.giro); c.scale(1, -1); Black.chapa(c, .27, d.tiempo + .5, d.comboBlack ? d.escenario.noche : 0); c.restore();
  },
  retrato: () => `<path d="M146 830 H498 L496 1400 H334 L327 1010 H317 L310 1400 H148 Z" fill="#1a1f24"/><path d="M444 830 H498 L496 1400 H446 Z" fill="#0f1215"/><path d="M146 1180 H314 L318 1488 H134 Z M330 1180 H498 L510 1488 H326 Z" fill="#0b0d10"/><path d="M146 1212 H314 M330 1212 H498" stroke="#0093B5" stroke-width="12"/><path d="M168 1290 H296 M168 1350 H296 M348 1290 H476 M348 1350 H476" stroke="#3d464f" stroke-width="14" stroke-linecap="round"/><path d="M134 1470 H318 V1494 H134 Z M326 1470 H510 V1494 H326 Z" fill="#4a5259"/>
    <path d="M190 392 Q90 410 52 540 Q0 700 24 850 L168 850 L190 640 Z M454 392 Q554 410 592 540 Q644 700 620 850 L476 850 L454 640 Z" fill="#262c33"/><path d="M592 540 Q644 700 620 850 L572 850 Q596 700 560 520 Z" fill="#161a1f"/><path d="M22 838 H172 L156 946 Q98 984 42 946 Z M472 838 H622 L602 946 Q546 984 488 946 Z" fill="#0b0d10"/><path d="M22 838 H172 M472 838 H622" stroke="#9CC634" stroke-width="14"/><path d="M70 898 V950 M100 902 V958 M130 898 V950 M514 898 V950 M544 902 V958 M574 898 V950" stroke="#3d464f" stroke-width="8" stroke-linecap="round"/>
    <path d="M176 400 Q322 360 468 400 Q506 640 484 866 L160 866 Q138 640 176 400 Z" fill="#2b3239"/><path d="M440 390 L468 400 Q506 640 484 866 H440 Q470 640 440 390 Z" fill="#161a1f"/><path d="M158 836 H486 V872 H158 Z" fill="#0b0d10"/><path d="M322 400 V836" stroke="#4d5862" stroke-width="8"/><path d="M190 760 L282 742 M454 760 L362 742" stroke="#4d5862" stroke-width="8" stroke-linecap="round"/>
    <path d="M168 470 Q160 540 160 610 M476 470 Q484 540 484 610" fill="none" stroke="#9CC634" stroke-width="9"/><path d="M182 470 Q174 540 174 610 M462 470 Q470 540 470 610" fill="none" stroke="#0093B5" stroke-width="9"/>
    <rect x="340" y="500" width="112" height="104" rx="14" fill="#fff" stroke="#0b0d10" stroke-width="4"/><image href="marca/logo.png" x="348" y="507" width="96" height="89"/>
    <path fill-rule="evenodd" d="M322 -22 Q506 -20 510 190 Q512 356 434 410 Q384 438 322 438 Q260 438 210 410 Q132 356 134 190 Q138 -20 322 -22 Z M222 136 Q322 112 422 136 Q436 152 431 232 Q418 260 322 262 Q226 260 213 232 Q208 152 222 136 Z" fill="#1b2025"/><path d="M438 22 Q508 76 510 190 Q512 356 434 410 Q410 424 382 431 Q470 340 468 190 Q468 90 438 22 Z" fill="#0b0d10"/>
    <path d="M222 136 Q322 112 422 136 Q436 152 431 232 Q418 260 322 262 Q226 260 213 232 Q208 152 222 136 Z" fill="none" stroke="#4d5862" stroke-width="11"/><path d="M306 -18 V110" stroke="#9CC634" stroke-width="18"/><path d="M338 -18 V110" stroke="#0093B5" stroke-width="18"/><path d="M186 60 Q206 28 246 12" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="13" stroke-linecap="round"/><path d="M282 330 H362 M282 358 H362 M292 386 H352" stroke="#4d5862" stroke-width="11" stroke-linecap="round"/>`
};

const Black = {
  VERDE: "#9CC634", AZUL: "#0093B5",
  logo: Object.assign(new Image(), { src: "marca/logo.png" }), // El de verdad
  // El logo ya achicado a la mitad las veces que haga falta, para que de lejos no se vea quebrado. px: lo que va a medir en la pantalla.
  copias: [],
  nitido(px) {
    let l = this.logo, i = 0; while (l.width > px * 1.7 && l.width > 40) {
      if (!this.copias[i]) { const m = document.createElement("canvas"); m.width = Math.round(l.width / 2); m.height = Math.round(l.height / 2); const c = m.getContext("2d"); c.imageSmoothingQuality = "high"; c.drawImage(l, 0, 0, m.width, m.height); this.copias[i] = m; }
      l = this.copias[i++];
    }
    return l;
  },
  // ¿La lleva esta moto? ¿Y el piloto? Los dos juntos son el combo.
  moto(nombre) { const id = Object.keys(MOTOS).find(k => MOTOS[k].nombre === nombre); return (Pintura.probando[id] ?? Pintura.puestas[id]) === "callesblack" ? id : null; },
  combo(d, m) { return !!d.personaje?.black && !!this.moto(m.nombre); },

  humo(d, m) { return Lujos.de("humo") || (this.combo(d, m) ? HUMOS.negro : null); }, // El combo bota humo negro, si no lleva otro puesto.

  /* ---------- La moto ---------- */
  // Negro mate con un reflejo que pasa despacio, y los bordes en negro brillante.
  pintura(franjas, t) {
    const b = (t * .16) % 1.9 - .4;
    return [franjas(80, 60, 1220, 420, [[0, "#2b3138"], [b - .16, "#2b3138"], [b, "#56616b"], [b + .16, "#2b3138"], [1, "#2b3138"]].sort((p, q) => p[0] - q[0])), franjas(0, 150, 60, 640, [[0, "#0a0c0e"], [.45, "#14181c"], [.55, "#3c454d"], [.62, "#101316"], [1, "#07080a"]])];
  },
  // Todo lo demás de la moto también se oscurece, menos las luces. Los números quedan en verde.
  oscuros: {},
  tinta(base) {
    return new Proxy(base, { get: (o, k) => typeof k !== "string" ? undefined : o[k] ?? (k[0] === "n" ? Black.VERDE : Black.oscuro(k)) });
  },
  oscuro(h) {
    if (h[0] !== "#") return undefined;
    return this.oscuros[h] ??= (() => {
      const [r, g, b] = Noche.rgb(h), luz = (r * .3 + g * .59 + b * .11) / 255;
      if (["#fff3cc", "#c9eef6", "#e6372e", "#ffb13d"].includes(h)) return h; // Farola, stop y direccionales
      const v = 14 + 74 * luz; return `rgb(${Math.round(v * .94)},${Math.round(v)},${Math.round(v * 1.07)})`;
    })();
  },
  ARO: "#14181b",
  // La línea del rin: verde atrás y azul adelante.
  rines(d, tr, de, r) { const c = d.c; for (const [p, color] of [[tr, this.VERDE], [de, this.AZUL]]) { c.strokeStyle = color; c.lineWidth = .018; c.beginPath(); c.arc(p.x, p.y, r * .735, 0, 7); c.stroke(); } },
  // La chapa con el logo. (0,0) es la mitad; ancho: lo que mide de lado a lado. y hacia abajo.
  chapa(c, ancho, t, prende = 0) {
    const l = this.logo, alto = ancho * .93, r = ancho * .12; if (!l.naturalWidth) return;
    c.save();
    if (prende) { c.save(); c.shadowColor = this.VERDE; c.shadowBlur = 26 * prende; c.fillStyle = "#fff"; for (let i = 0; i < 2; i++) { c.beginPath(); c.roundRect(-ancho / 2, -alto / 2, ancho, alto, r); c.fill(); c.shadowColor = "#19e3ff"; } c.restore(); }
    c.beginPath(); c.roundRect(-ancho / 2, -alto / 2, ancho, alto, r); c.fillStyle = "#fff"; c.fill(); c.save(); c.clip();
    const w = ancho * .86, h = w * l.naturalHeight / l.naturalWidth; const T = c.getTransform(); c.drawImage(this.nitido(w * Math.hypot(T.a, T.b)), -w / 2, -h / 2, w, h);
    // El brillo que pasa despacio por encima.
    const f = (t * .32) % 2.2; if (f < 1) { const x = -ancho + 2 * ancho * f, g = c.createLinearGradient(x - ancho * .3, 0, x + ancho * .3, ancho * .2); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(.5, "rgba(255,255,255,.85)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(-ancho / 2, -alto / 2, ancho, alto); }
    c.restore();
    c.lineWidth = ancho * .035; c.strokeStyle = prende ? "#d9ff7a" : "#0b0d10"; c.beginPath(); c.roundRect(-ancho / 2, -alto / 2, ancho, alto, r); c.stroke(); c.restore();
  },
  // Se llama con las medidas del dibujo de la moto, ya dibujada.
  enMoto(d, est, id, combo) {
    const [x, y, ancho, giro = 0] = LOGO_EN[id] || [.6, .6, .26], c = d.c, z = est.px;
    c.save(); c.translate(est.eje[0] + x * z, est.eje[1] - y * z); c.rotate(giro * Math.PI / 180); this.chapa(c, ancho * z, d.tiempo || performance.now() / 1000, combo ? d.escenario.noche : 0); c.restore();
  }
};
