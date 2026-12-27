/* CHILL BIKELIFE: el segundo mapa. Una carretera por las montañas pa' ensayar las motos que uno ya tiene.
   Sin enemigos, sin policías acostados y sin nadie en la calle. Aquí nada cuenta: ni récords, ni monedas, ni premios.
   Si se cae, se para ahí mismo y sigue. Los mapas se escogen en la pantalla "mapas" (juego.js). */

// La carretera, por pedazos: [metros de largo, metros que sube (o baja, con menos)]. Se repite, y lo que sube debe ser igual a lo que baja.
// Subidas: no pasar de 0,115 metros por cada metro de largo, porque las motos chiquitas se quedan. Las bajadas aguantan hasta 0,155.
const CHILL_VIA = [[50, 0], [130, 12], [40, 0], [170, -26], [70, 0], [210, 24], [50, 0], [100, 7], [100, -7], [80, 0], [245, 28], [60, 0], [220, -34], [110, 0], [80, -4], [60, 0]];
const CHILL_LARGO = CHILL_VIA.reduce((s, [l]) => s + l, 0), CHILL_DESDE = 60;
function alturaChill(x) {
  if (x <= CHILL_DESDE) return 0;
  let p = (x - CHILL_DESDE) % CHILL_LARGO, y = 0;
  for (const [largo, sube] of CHILL_VIA) { if (p < largo) return y + sube * (1 - Math.cos(Math.PI * p / largo)) / 2; p -= largo; y += sube; }
  return y;
}

const Chill = {
  // Los ajustes del barrio con otra pista. Lo que no está aquí sigue igual, hasta los sliders.
  pista: a => Object.assign(Object.create(a), { lomasDesde: CHILL_DESDE, reductorAlto: 0, pista: alturaChill }),
  // Sin eventos, sin monedas y sin premios.
  calma: a => Object.assign(Object.create(a), { enemigos: 0, viejita: 0, domiciliario: 0, monedas: 0, energiaMax: 0, premioBeso: Infinity, premioFan: Infinity, premioNoche: Infinity, premioPoder: Infinity, premioParceros: Infinity }),

  // Después de una caída: la moto queda parada en el mismo punto, lista para seguir.
  levantar(sim) {
    const x = Math.max(0, sim.chasis.getPosition().x), { entreEjes: L, radioLlanta: r } = sim.m, V = (x, y) => new sim.pl.Vec2(x, y);
    sim.reiniciar(); delete sim.sentadoX; delete sim.haciaAdelante;
    const giro = Math.atan2(sim.loma(x + L) - sim.loma(x), L), alto = r / Math.cos(giro) + .02;
    sim.siguienteTramo = Math.max(0, Math.floor((x - sim.a.lomasDesde) / TRAMO) - 1);
    sim.chasis.setTransform(V(x, sim.loma(x) + alto), giro); sim.trasera.setTransform(V(x, sim.loma(x) + alto), 0); sim.delantera.setTransform(V(x + L * Math.cos(giro), sim.loma(x) + alto + L * Math.sin(giro)), 0);
    sim.ponerPista(); sim.guardarAnterior();
  },

  /* ---------- Dibujo: atardecer en la montaña, con Medellín abajo ---------- */
  hojas: {}, medida: "",
  // Cada cosa se dibuja una sola vez en su hoja y después solo se pega. (0,0) es el pie, y va en las medidas de 1080 de alto.
  hoja(E, nombre, ancho, alto, dibujar) {
    const z = E.u * E.dpr, medida = z + "|" + E.alto; if (medida !== this.medida) { this.hojas = {}; this.medida = medida; }
    return this.hojas[nombre] ??= (() => { const l = document.createElement("canvas"); l.width = Math.ceil(ancho * z); l.height = Math.ceil(alto * z); const c = l.getContext("2d"); c.scale(z, z); c.translate(ancho / 2, alto); c.lineCap = c.lineJoin = "round"; dibujar(c); return { l, ancho, alto }; })();
  },
  COSAS: {
    guayacan: [300, 330, c => {
      const p = (x, y, r, k) => { c.fillStyle = k; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
      c.strokeStyle = "#5a4032"; c.lineWidth = 17; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-7, -70, 2, -140); c.moveTo(-2, -90); c.lineTo(-52, -160); c.moveTo(0, -100); c.lineTo(50, -170); c.stroke();
      for (const [x, y, r] of [[-70, -180, 52], [66, -186, 54], [0, -230, 66], [-34, -160, 44], [40, -150, 42]]) p(x, y + 8, r, "#d99a12"); for (const [x, y, r] of [[-74, -190, 46], [62, -198, 47], [-4, -242, 58], [-30, -172, 36], [36, -166, 34]]) p(x, y, r, "#f7c52b"); for (const [x, y] of [[-90, -210], [-20, -272], [60, -224], [20, -200], [-46, -176]]) p(x, y, 13, "#ffe06e");
      for (const x of [-80, -44, -10, 26, 62, 92]) p(x, -4, 5, "#f7c52b");
    }],
    pino: [170, 360, c => {
      c.fillStyle = "#5a4032"; c.fillRect(-8, -60, 16, 60); [[-50, 76], [-116, 66], [-182, 54], [-244, 40]].forEach(([y, w]) => { c.fillStyle = "#2f6b45"; c.beginPath(); c.moveTo(-w, y); c.lineTo(0, y - 108); c.lineTo(w, y); c.fill(); c.fillStyle = "#3f8455"; c.beginPath(); c.moveTo(-w, y); c.lineTo(0, y - 108); c.lineTo(-6, y); c.fill(); });
    }],
    finca: [560, 300, c => {
      // Casa de corredor, con chambrana roja y materas.
      c.fillStyle = "#fbf6ea"; c.fillRect(-200, -150, 400, 150); c.fillStyle = "#c9372c"; c.fillRect(-200, -42, 400, 42); c.fillStyle = "#a4502f"; c.beginPath(); c.moveTo(-250, -140); c.lineTo(-176, -228); c.lineTo(176, -228); c.lineTo(250, -140); c.fill(); c.strokeStyle = "#8a3f23"; c.lineWidth = 4; for (let x = -150; x <= 150; x += 30) { c.beginPath(); c.moveTo(x, -226); c.lineTo(x * 1.42, -142); c.stroke(); }
      for (const x of [-140, 90]) { c.fillStyle = "#1f7a4d"; c.fillRect(x, -112, 54, 62); c.fillStyle = "#17603c"; c.fillRect(x + 25, -112, 4, 62); } c.fillStyle = "#c9372c"; c.fillRect(-28, -116, 56, 116); c.fillStyle = "#9d281f"; c.fillRect(-2, -116, 4, 116);
      c.strokeStyle = "#1f7a4d"; c.lineWidth = 9; for (const x of [-196, -70, 58, 196]) { c.beginPath(); c.moveTo(x, -142); c.lineTo(x, 0); c.stroke(); } c.lineWidth = 6; for (const [a, b] of [[-196, -70], [58, 196]]) { c.beginPath(); c.moveTo(a, -46); c.lineTo(b, -46); c.stroke(); for (let x = a + 12; x < b; x += 14) { c.lineWidth = 3; c.beginPath(); c.moveTo(x, -46); c.lineTo(x, -4); c.stroke(); } c.lineWidth = 6; }
      for (const [x, k] of [[-166, "#ff5c8a"], [-104, "#ffcf2e"], [92, "#ff5c8a"], [160, "#b06be0"]]) { c.fillStyle = "#3f8455"; c.beginPath(); c.arc(x, -124, 13, 0, 7); c.fill(); c.fillStyle = k; for (const s of [-8, 0, 8]) { c.beginPath(); c.arc(x + s, -128 + Math.abs(s) * .6, 5, 0, 7); c.fill(); } }
    }],
    vaca: [180, 130, c => {
      c.strokeStyle = "#f4f1ea"; c.lineWidth = 12; for (const x of [-42, -26, 26, 42]) { c.beginPath(); c.moveTo(x, -40); c.lineTo(x, -6); c.stroke(); } c.fillStyle = "#1b1e23"; for (const x of [-42, -26, 26, 42]) c.fillRect(x - 6, -8, 12, 8);
      c.fillStyle = "#f4f1ea"; c.beginPath(); c.roundRect(-56, -88, 112, 52, 20); c.fill(); c.fillStyle = "#23272c"; for (const [x, y, a, b] of [[-28, -72, 18, 13], [16, -58, 20, 12], [38, -80, 10, 7]]) { c.beginPath(); c.ellipse(x, y, a, b, .2, 0, 7); c.fill(); }
      c.strokeStyle = "#f4f1ea"; c.lineWidth = 5; c.beginPath(); c.moveTo(-54, -76); c.quadraticCurveTo(-70, -60, -64, -34); c.stroke(); c.fillStyle = "#f4f1ea"; c.beginPath(); c.roundRect(50, -104, 34, 40, 13); c.fill(); c.fillStyle = "#e9a9a2"; c.beginPath(); c.roundRect(54, -76, 32, 16, 8); c.fill(); c.fillStyle = "#23272c"; c.beginPath(); c.arc(72, -90, 3.6, 0, 7); c.fill(); c.beginPath(); c.ellipse(50, -98, 11, 6, -.5, 0, 7); c.fill();
    }],
    flores: [260, 90, c => {
      c.fillStyle = "#3f8455"; for (const x of [-90, -48, 0, 46, 92]) { c.beginPath(); c.arc(x, -14, 30, Math.PI, 0); c.fill(); } const k = ["#ff5c8a", "#ffcf2e", "#fff", "#b06be0", "#ff7a3c"]; for (let i = 0; i < 26; i++) { c.fillStyle = k[i % 5]; c.beginPath(); c.arc(-112 + i * 9, -16 - 22 * Math.abs(Math.sin(i * 2.3)), 7.5, 0, 7); c.fill(); }
    }],
    letrero: [520, 300, c => {
      c.fillStyle = "#6b4a33"; c.fillRect(-190, -120, 16, 120); c.fillRect(174, -120, 16, 120); c.fillStyle = "#8a6244"; c.beginPath(); c.roundRect(-240, -260, 480, 160, 14); c.fill(); c.fillStyle = "#1b1e23"; c.beginPath(); c.roundRect(-228, -248, 456, 136, 9); c.fill();
      c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#9CC634"; c.font = "900 66px Lexend, sans-serif"; c.fillText("CHILL", 0, -208); c.fillStyle = "#fff"; c.font = "800 44px Lexend, sans-serif"; c.fillText("BIKELIFE", 0, -148);
    }],
    // La ciudad en el fondo del valle, con la aguja del centro.
    ciudad: [1500, 130, c => {
      let s = 11; const azar = () => (s = s * 16807 % 2147483647) / 2147483647, k = ["#c98a6c", "#b87358", "#e3c6a4", "#a9604a", "#d9a98a"];
      for (let i = 0; i < 230; i++) { const x = -740 + azar() * 1470, h = 12 + azar() * 26, y = -azar() * 46 * (1 - Math.abs(x) / 900); c.fillStyle = k[i % 5]; c.fillRect(x, y - h, 9 + azar() * 13, h); c.fillStyle = "#ffe6a6"; if (i % 2) c.fillRect(x + 3, y - h + 5, 3, 4); }
      for (let i = 0; i < 16; i++) { const x = -260 + i * 34 + azar() * 12, h = 50 + azar() * 38; c.fillStyle = i % 2 ? "#d8c9bb" : "#b7a79c"; c.fillRect(x, -h, 17, h); c.fillStyle = "#ffe6a6"; for (let y = 8; y < h - 8; y += 10) c.fillRect(x + 4 + (y % 4), -h + y, 4, 4); }
      c.fillStyle = "#fbf3e6"; c.beginPath(); c.moveTo(20, 0); c.lineTo(20, -98); c.quadraticCurveTo(29, -104, 32, -126); c.quadraticCurveTo(35, -104, 44, -98); c.lineTo(44, 0); c.fill();
    }]
  },
  pegar(E, c, cual, x, y, z = 1) { const [ancho, alto, f] = this.COSAS[cual], h = this.hoja(E, cual, ancho, alto, f), u = E.u * z; if (x + ancho * u / 2 < 0 || x - ancho * u / 2 > E.ancho) return; c.drawImage(h.l, x - ancho * u / 2, y - alto * u, ancho * u, alto * u); },

  // Mismos datos que Escenario.fondo.
  fondo(E, c, x, e, piso, tiempo, altura, camara) {
    const { ancho, alto, u } = E, corrido = x * e, sube = Math.max(-1, Math.min(1, camara / 40)) * 40 * u; // Al subir la montaña, lo lejano baja un poquito.
    const cielo = c.createLinearGradient(0, 0, 0, alto * .56); for (const [p, k] of [[0, "#2f8fb0"], [.45, "#8fc3c4"], [.75, "#f8d79a"], [1, "#fbb877"]]) cielo.addColorStop(p, k); c.fillStyle = cielo; c.fillRect(0, 0, ancho, alto);
    const sx = ancho * .72, sy = 330 * u + sube * .3; for (const [r, k] of [[190, "rgba(255,240,190,.22)"], [120, "rgba(255,240,190,.35)"], [66, "#fff6d8"]]) { c.fillStyle = k; c.beginPath(); c.arc(sx, sy, r * u, 0, 7); c.fill(); }
    c.globalAlpha = .75; E.nubes(c, corrido * .02 + tiempo * 4 * u); c.globalAlpha = 1;
    const monte = (color, base, v, ondas) => { c.fillStyle = color; c.beginPath(); c.moveTo(0, alto); for (let p = 0; p <= ancho + 10; p += 10) { const q = (p + corrido * v) / u; c.lineTo(p, base * u + sube * v * 4 + ondas.reduce((s, [a, l, f]) => s + a * Math.sin(q / l + f), 0) * u); } c.lineTo(ancho + 10, alto); c.fill(); };
    monte("#8aa7a2", 400, .02, [[52, 260, 0], [26, 97, 1]]); monte("#6d9a80", 470, .045, [[44, 210, 2], [20, 71, 0]]);
    const vuelta = 1500 * u; for (let p = -((corrido * .07 % vuelta) + vuelta) % vuelta; p < ancho + vuelta; p += vuelta) this.pegar(E, c, "ciudad", p + vuelta / 2, 596 * u + sube * .3);
    monte("#4f8a55", 610, .12, [[34, 300, 1], [16, 90, 0]]); monte("#427c47", 672, .26, [[30, 230, 0], [12, 64, 2]]);

    const base = piso - 58 * u, baja = p => (camara - altura(x + p / e)) * e, calle = []; for (let p = 0; p < ancho + 12; p += 12) calle.push([p, baja(p)]);
    const franja = (color, desde, hasta, onda) => { c.fillStyle = color; c.beginPath(); for (const [p, y] of calle) c.lineTo(p, desde + y + (onda ? onda((p + corrido) / u) * u : 0)); if (hasta === alto) { c.lineTo(ancho + 12, alto + 400 * u); c.lineTo(0, alto + 400 * u); } else for (let i = calle.length - 1; i >= 0; i--) c.lineTo(calle[i][0], hasta + calle[i][1]); c.fill(); };
    franja("#5fa04a", base - 34 * u, alto, q => 16 * Math.sin(q / 170) + 7 * Math.sin(q / 53));
    // Los árboles, las fincas y las vacas: cada 7 metros puede ir algo, siempre en el mismo sitio.
    const donde = m => (m - x) * e, pie = m => base + (camara - altura(m)) * e;
    for (let k = Math.floor((x - 5) / 7); k * 7 < x + ancho / e + 5; k++) {
      const m = k * 7, r = Math.abs(Math.sin(k * 12.9898) * 43758.5) % 1; if (k === 2 || (k > 0 && k % 60 === 0)) { this.pegar(E, c, "letrero", donde(m), pie(m) - 4 * u); continue; } if (Math.abs(k - 2) === 1 || (k > 1 && [1, 59].includes(k % 60))) continue;
      if (k % 13 === 6) { this.pegar(E, c, "finca", donde(m), pie(m) - 16 * u); continue; } if ([5, 7].includes((k % 13 + 13) % 13)) continue;
      const cual = r < .26 ? "guayacan" : r < .56 ? "pino" : r < .7 ? "vaca" : r < .86 ? "flores" : ""; if (cual) this.pegar(E, c, cual, donde(m) + (r - .5) * 60 * u, pie(m + (r - .5) * 60 * u / e) - (cual === "vaca" ? 14 : 6) * u, cual === "pino" ? .8 + (r - .26) : 1);
    }
    // Cerca de madera con alambre
    c.strokeStyle = "rgba(60,48,40,.7)"; c.lineWidth = 2 * u; for (const h of [26, 44]) { c.beginPath(); for (const [p, y] of calle) c.lineTo(p, base + 2 * u - h * u + y); c.stroke(); }
    c.fillStyle = "#7a5a41"; for (let m = Math.floor(x / 2.6) * 2.6; m < x + ancho / e + 1; m += 2.6) c.fillRect(donde(m) - 4 * u, pie(m) - 54 * u, 8 * u, 58 * u);

    franja("#a99a7c", base, base + 27 * u); franja("#3d4246", base + 24 * u, piso + 72 * u); franja("#e9e6da", base + 30 * u, base + 34 * u); franja("#e9e6da", piso + 62 * u, piso + 66 * u);
    franja("#8f8064", piso + 72 * u, piso + 88 * u); franja("#4f8f40", piso + 86 * u, alto, q => 5 * Math.sin(q / 23)); franja("#417a36", piso + 150 * u, alto, q => 9 * Math.sin(q / 61));
    c.fillStyle = "#f2c230"; const paso = 145 * u;
    for (let p = -(((corrido % paso) + paso) % paso); p < ancho; p += paso) { const s = p + 90 * u, a = piso + 18 * u + baja(p), b = piso + 18 * u + baja(s); c.beginPath(); c.moveTo(p, a); c.lineTo(s, b); c.lineTo(s, b + 8 * u); c.lineTo(p, a + 8 * u); c.fill(); }
  }
};
