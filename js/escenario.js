/* ESCENARIO: el barrio. Medidas calcadas de referencias/juego-3-partida.png,
   en una pantalla de 1080 de alto. Las casas y las tiendas se dibujan una sola vez
   en una tira larga que se repite, para que corra fluido en el celular. */

const TIRA_CASAS = 2400, TIRA_TIENDAS = 3000;
// Por dónde se puede partir la tira de tiendas, para que cada una suba y baje con la loma.
const CORTES = [0, 313, 509, 765, 970, 1179, 1254, 1687, 1943, 2159, 2386, 2463, 2703, 2939, 3000];

const AVISO = 24; // Metros antes del reductor donde va la señal.

class Escenario {
  constructor() {
    this.noche = 0; this.desdeNoche = 0; // noche: 0 = de día, 1 = Medallo Neón. desdeNoche: segundos desde que anocheció.
    this.logo = new Image(); this.logo.onload = () => this.rehacer(); this.logo.src = "marca/logo.png";
    Vending.cargar(() => this.rehacer());
    document.fonts?.load("800 26px Lexend").then(() => this.rehacer());
  }

  medir(ancho, alto, dpr) { this.ancho = ancho; this.alto = alto; this.dpr = dpr; this.u = alto / 1080; this.rehacer(); }
  rehacer() { if (this.alto) { this.casas = [false, true].map(n => this.tira(TIRA_CASAS, 480, c => this.dibujarCasas(c, n))); 
    // Las cuadras que se van turnando: la de las tiendas y la de barrio.js. Para sumar otra, agregarla aquí.
    this.cuadras = [
      { tiras: [false, true].map(n => this.tira(TIRA_TIENDAS, 360, c => this.dibujarTiendas(c, n))), ancho: TIRA_TIENDAS, cortes: CORTES, locales: this.locales },
      { tiras: [false, true].map(n => this.tira(Barrio.ancho, Barrio.alto, c => Barrio.tira(c, n))), ancho: Barrio.ancho, cortes: Barrio.cortes, locales: Barrio.locales, gente: Barrio },
      { tiras: [false, true].map(n => this.tira(Sancocho.ancho, Sancocho.alto, c => Sancocho.tira(c, n))), ancho: Sancocho.ancho, cortes: Sancocho.cortes, locales: Sancocho.locales, gente: Sancocho },
    ];
  } }

  tira(ancho, alto, dibujar) {
    const z = Math.min(this.u * this.dpr, 4096 / ancho), lienzo = document.createElement("canvas");
    lienzo.width = Math.round(ancho * z); lienzo.height = Math.ceil(alto * z);
    const c = lienzo.getContext("2d"); c.scale(lienzo.width / ancho, z); dibujar(c);
    return { lienzo, ancho, alto };
  }

  // Pinta la tira de día, la de noche, o las dos mezcladas mientras anochece.
  mezclar(c, tiras, pintar) {
    const n = this.noche; if (n < 1) pintar(tiras[0]);
    if (n > 0) { c.globalAlpha = n; pintar(tiras[1]); c.globalAlpha = 1; }
  }

  // Repite una tira a lo ancho. x: cuánto se ha corrido. y: dónde va su borde de abajo.
  repetir(c, tira, x, y) {
    const w = tira.ancho * this.u, h = tira.alto * this.u;
    for (let p = -(((x % w) + w) % w); p < this.ancho; p += w) c.drawImage(tira.lienzo, p, y - h, w + .5, h);
  }

  // Llama a hacer(cuadra, p) con cada cuadra que se ve. p: dónde empieza en la pantalla.
  cadaCuadra(x, hacer) {
    const vuelta = this.cuadras.reduce((s, q) => s + q.ancho, 0) * this.u;
    let p = -(((x % vuelta) + vuelta) % vuelta);
    for (let i = 0; p < this.ancho; i++) { const q = this.cuadras[i % this.cuadras.length], w = q.ancho * this.u; if (p + w > 0) hacer(q, p); p += w; }
  }

  // Metros donde queda la próxima puerta de la tienda De Una (barrio.js), de desde en adelante. e: pixeles por metro.
  puerta(desde, e) {
    const vuelta = this.cuadras.reduce((s, q) => s + q.ancho, 0) * this.u / e, primera = (this.cuadras[0].ancho + Barrio.puerta) * this.u / e;
    return primera + Math.ceil((desde - primera) / vuelta) * vuelta;
  }

  // Las tiendas siguen la calle, escalonadas como en una loma de verdad.
  // baja(p): cuántos pixeles baja (o sube, si es negativo) la calle en el punto p de la pantalla.
  tiendasEnLoma(c, tira, cortes, p, y, baja) {
    const { lienzo, ancho, alto } = tira, u = this.u, w = ancho * u, h = alto * u, z = lienzo.width / ancho;
    if ([0, .25, .5, .75, 1].every(f => Math.abs(baja(p + w * f)) < .01)) return c.drawImage(lienzo, p, y - h, w + .5, h);
    for (let i = 1; i < cortes.length; i++) {
      const a = p + cortes[i - 1] * u, b = p + cortes[i] * u;
      if (b < 0 || a > this.ancho) continue;
      c.drawImage(lienzo, cortes[i - 1] * z, 0, (cortes[i] - cortes[i - 1]) * z, lienzo.height, a, y - h + Math.max(baja(a), baja(b)), b - a + .5, h);
    }
  }

  // c ya está en pixeles de pantalla. x: metros recorridos por el borde izquierdo. e: pixeles por metro.
  // altura(x): altura de la calle en metros. camara: altura a la que mira la cámara.
  fondo(c, x, e, piso, tiempo, altura, camara, sim) {
    if (this.mapa === "chill") return Chill.fondo(this, c, x, e, piso, tiempo, altura, camara);
    if (this.mapa === "sinbajar") return SinBajar.fondo(this, c, x, e, piso, tiempo, altura, camara, sim);
    const { ancho, alto, u } = this, corrido = x * e;
    const cielo = c.createLinearGradient(0, 0, 0, alto * .42);
    cielo.addColorStop(0, "#0093B5"); cielo.addColorStop(1, "#4db5d0");
    c.fillStyle = cielo; c.fillRect(0, 0, ancho, alto);

    const n = this.noche, q = color => Noche.tinte(color, n);
    if (n) Noche.cielo(c, this, n, tiempo, this.desdeNoche);
    c.globalAlpha = 1 - n * .8; this.nubes(c, corrido * .03 + tiempo * 4 * u); c.globalAlpha = 1;
    // Montañas lejanas
    c.fillStyle = q("#5ba58d"); c.beginPath(); c.moveTo(0, piso);
    for (let p = 0; p <= ancho + 10; p += 10) { const v = (p + corrido * .05) / u; c.lineTo(p, (345 + 48 * Math.sin(v / 190) + 28 * Math.sin(v / 83 + 1)) * u); }
    c.lineTo(ancho + 10, piso); c.fill();
    this.coltejer(c, corrido * .1);
    this.metrocable(c, corrido * .12, tiempo);

    const base = piso - 58 * u; // Donde la acera toca las tiendas.
    const baja = p => (camara - altura(x + p / e)) * e, lejos = camara * e * .15; // Lo lejano se mueve menos.
    c.fillStyle = q("#4c8b3c"); c.fillRect(0, base - 40 * u, ancho, alto - base + 40 * u);
    this.mezclar(c, this.casas, tira => this.repetir(c, tira, corrido * .2, base + 6 * u + lejos));
    this.cadaCuadra(corrido, (q, p) => this.mezclar(c, q.tiras, tira => this.tiendasEnLoma(c, tira, q.cortes, p, base + 1, baja)));

    // Acera, calle y tierra
    const calle = []; for (let p = 0; p < ancho + 12; p += 12) calle.push([p, baja(p)]);
    const franja = (color, desde, hasta) => {
      c.fillStyle = q(color); c.beginPath();
      for (const [p, y] of calle) c.lineTo(p, desde + y);
      if (hasta === alto) { c.lineTo(ancho + 12, alto); c.lineTo(0, alto); } else for (let i = calle.length - 1; i >= 0; i--) c.lineTo(calle[i][0], hasta + calle[i][1]);
      c.fill();
    };
    franja("#b9b3a8", base, base + 27 * u);
    franja("#3d4246", base + 26 * u, piso + 72 * u);
    franja("#4b3a33", piso + 72 * u, piso + 92 * u);
    franja("#635346", piso + 91 * u, alto);
    if (n) Noche.reflejos(c, this, n, corrido, base, baja);
    c.fillStyle = Noche.tinte("#e6e6e4", n, .25);
    const paso = 145 * u;
    for (let p = -(((corrido % paso) + paso) % paso); p < ancho; p += paso) {
      const s = p + 76 * u, a = piso + 22 * u + baja(p), b = piso + 22 * u + baja(s);
      c.beginPath(); c.moveTo(p, a); c.lineTo(s, b); c.lineTo(s, b + 8 * u); c.lineTo(p, a + 8 * u); c.fill();
    }
    this.cadaCuadra(corrido, (q, p) => { if (q.gente) q.gente.gente(c, this, p, base, baja, n, tiempo); });
    const donde = m => (m - x) * e, suelo = m => piso + (camara - sim.altura(m)) * e;
    for (const r of sim.reductores(x - 3, x + ancho / e + AVISO + 1)) {
      this.senal(c, donde(r - AVISO), base + 14 * u + baja(donde(r - AVISO)));
      // Franjas amarillas y negras que cruzan la calle, abombadas.
      const medio = sim.a.reductorLargo / 2;
      for (let k = 0; k < 6; k++) {
        c.fillStyle = k % 2 ? "#23272c" : "#f5b91f"; c.beginPath();
        for (let i = 0; i <= 12; i++) { const m = r - medio + i * medio / 6; c.lineTo(donde(m), suelo(m) + (-30 + k * 17) * u); }
        for (let i = 12; i >= 0; i--) { const m = r - medio + i * medio / 6; c.lineTo(donde(m), suelo(m) + (-30 + k * 17 + 17.5) * u); }
        c.fill();
      }
    }
  }

  nubes(c, x) {
    const { u, ancho } = this, vuelta = 1300 * u;
    c.fillStyle = "#e8f5f9";
    for (let p = -(x % vuelta) - vuelta; p < ancho + vuelta; p += vuelta) for (const [dx, y, z] of [[420, 258, 1], [1130, 205, .8]]) {
      c.save(); c.translate(p + dx * u, y * u); c.scale(u * z, u * z);
      c.beginPath(); c.arc(-34, 8, 37, 0, 7); c.arc(0, -4, 43, 0, 7); c.arc(38, 10, 33, 0, 7); c.fill();
      c.beginPath(); c.roundRect(-71, 6, 142, 36, 14); c.fill(); c.restore();
    }
  }

  // Señal amarilla de reductor, en la acera.
  senal(c, x, y) {
    if (x < -80 * this.u || x > this.ancho + 80 * this.u) return;
    c.save(); c.translate(x, y); c.scale(this.u, this.u);
    c.fillStyle = "#6b757b"; c.fillRect(-4, -210, 8, 210);
    c.translate(0, -238); c.rotate(Math.PI / 4);
    c.fillStyle = "#1b1e23"; c.beginPath(); c.roundRect(-45, -45, 90, 90, 9); c.fill();
    c.fillStyle = "#f5b91f"; c.beginPath(); c.roundRect(-40, -40, 80, 80, 6); c.fill();
    c.rotate(-Math.PI / 4); c.fillStyle = "#1b1e23";
    c.beginPath(); c.moveTo(-36, 14); c.lineTo(-30, 14); c.quadraticCurveTo(-16, -22, -2, 8); c.lineTo(2, 8); c.quadraticCurveTo(16, -22, 30, 14); c.lineTo(36, 14); c.lineTo(36, 20); c.lineTo(-36, 20); c.fill();
    c.restore();
  }

  // El edificio Coltejer, la "aguja" del centro, visto de tres cuartos como en las fotos:
  // frente blanco liso con una franja de ventanitas, el ojo de la aguja arriba, dos curvas
  // que suben hasta la punta y el costado oscuro de columnas. Sin letreros.
  coltejer(c, x) {
    const { u, ancho } = this, cada = 6500 * u; // Más alto = sale menos seguido.
    let p = (1500 * u - x) % cada; if (p < -150 * u) p += cada;
    if (p > ancho + 150 * u) return;
    const n = this.noche, q = color => Noche.tinte(color, n, .55), pinta = (trazo, color) => { c.fillStyle = q(color); c.fill(new Path2D(trazo)); };
    c.save(); c.translate(p, 0); c.scale(u, u);
    // Banderas
    c.fillStyle = q("#4a5259"); c.fillRect(20, 92, 2.5, 40); c.fillRect(-46, 158, 2.5, 54);
    c.fillStyle = q("#fff"); c.fillRect(22, 93, 19, 6); c.fillStyle = q("#3f8f3a"); c.fillRect(22, 99, 19, 6);
    c.fillStyle = q("#f5c928"); c.fillRect(-44, 159, 19, 6); c.fillStyle = q("#24479a"); c.fillRect(-44, 165, 19, 3); c.fillStyle = q("#d8322b"); c.fillRect(-44, 168, 19, 3);
    // Techo curvo que va hacia atrás y costado de columnas
    pinta("M20 126 Q2 192 -62 220 L-18 214 L20 214 Z", "#77766f");
    pinta("M-62 220 L-18 211 L-18 640 L-62 640 Z", "#42484b");
    for (let i = 0; i < 6; i++) { const v = -61 + i * 7.6; pinta("M" + v + " " + (220 - i * 1.55) + " h2.8 V640 h-2.8 Z", "#87857c"); }
    // Frente: dos muros blancos que terminan en punta, y entre ellos la franja de ventanitas
    pinta("M17 160 H27 V640 H17 Z", "#8d887c");
    for (let y = 184; y < 640; y += 14) { c.fillStyle = q("#262d31"); c.fillRect(18.5, y, 7, 8); }
    pinta("M-18 212 Q12 194 19 126 L19 640 L-18 640 Z", "#fbf8f1");
    pinta("M25 116 Q32 192 64 212 L64 640 L25 640 Z", "#e9e4d8");
    pinta("M59 209 L64 212 L64 640 L59 640 Z", "#c4bdae");
    if (n) { // De noche: bordes de neón y ventanitas prendidas.
      c.globalAlpha = n; c.fillStyle = "#ffd36b"; for (let y = 184; y < 640; y += 14) if (y % 5) c.fillRect(18.5, y, 7, 8);
      c.lineCap = "round"; for (const [t, luz] of [["M-18 640 L-18 212 Q12 194 19 126", NEON.azul], ["M25 116 Q32 192 64 212 L64 640", NEON.rosa]]) for (const [g, a] of [[13, .25], [4, 1]]) { c.strokeStyle = Noche.alfa(luz, a); c.lineWidth = g; c.stroke(new Path2D(t)); }
      c.globalAlpha = 1;
    }
    // El ojo de la aguja
    c.fillStyle = q("#1b1e23"); c.beginPath(); c.roundRect(-11, 222, 20, 10, 3.5); c.fill();
    c.restore();
  }

  metrocable(c, x, tiempo) {
    const n = this.noche, q = color => Noche.tinte(color, n);
    const { u, ancho } = this, vano = 1150 * u, alturaTorre = 212, baja = 30;
    const cable = f => (alturaTorre + baja * 4 * f * (1 - f)) * u; // f: de 0 a 1 entre dos torres.
    for (let p = -(x % vano) - vano; p < ancho + vano; p += vano) {
      c.fillStyle = q("#36424a");
      c.beginPath(); c.moveTo(p - 13 * u, 212 * u); c.lineTo(p + 13 * u, 212 * u); c.lineTo(p + 24 * u, 560 * u); c.lineTo(p - 24 * u, 560 * u); c.fill();
      c.beginPath(); c.roundRect(p - 36 * u, 204 * u, 72 * u, 12 * u, 4 * u); c.fill();
      c.strokeStyle = q("#36424a"); c.lineWidth = 3.5 * u; c.beginPath();
      for (let i = 0; i <= 20; i++) c.lineTo(p + vano * i / 20, cable(i / 20)); c.stroke();
      for (const inicio of [.1, .62]) {
        const f = (inicio + tiempo * .012) % 1, y = cable(f);
        c.save(); c.translate(p + vano * f, y); c.scale(u, u);
        c.fillStyle = q("#36424a"); c.fillRect(-2.5, -5, 5, 32);
        c.fillStyle = q("#9CC634"); c.beginPath(); c.roundRect(-35, 25, 70, 57, 13); c.fill();
        c.fillStyle = q("#d9f0f5"); c.beginPath(); c.roundRect(-27, 34, 24, 24, 4); c.roundRect(4, 34, 24, 24, 4); c.fill();
        if (n) { c.globalAlpha = n; c.fillStyle = "#ffe08a"; c.fill(); c.globalAlpha = 1; }
        c.restore();
      }
    }
  }

  dibujarCasas(c, noche) {
    const q = color => Noche.tinte(color, noche ? 1 : 0);
    // Azar siempre igual, para que el barrio no cambie al girar la pantalla.
    let semilla = 27; const azar = () => (semilla = semilla * 16807 % 2147483647) / 2147483647, W = TIRA_CASAS;
    const loma = x => { const v = x / W * Math.PI * 2; return 72 + 46 * Math.sin(v * 2 + .6) + 26 * Math.sin(v * 5) + 10 * Math.sin(v * 9); };
    c.fillStyle = q("#4c8b3c"); c.beginPath(); c.moveTo(0, 480);
    for (let x = 0; x <= W; x += 8) c.lineTo(x, loma(x)); c.lineTo(W, 480); c.fill();
    const colores = ["#c4714a", "#a35134", "#8a4731", "#c9a17c", "#d18a5c", "#b5603c", "#c4714a", "#a35134", "#c9a17c", "#d18a5c"];
    const envolver = (x, w, f) => { f(x); if (x + w > W) f(x - W); };
    for (let y = 62; y < 440; y += 33) {
      for (let x = azar() * 30; x < W - 10;) {
        const w = 50 + azar() * 24, alto = y + azar() * 24 - 10;
        if (alto > loma(x + w / 2) + 26) {
          const suerte = azar();
          if (suerte < .09) envolver(x, 80, p => { c.fillStyle = q("#3f7f38"); c.beginPath(); c.arc(p + 30, alto + 22, 27, 0, 7); c.fill(); });
          else {
            const color = suerte > .95 ? "#0093B5" : suerte > .87 ? "#9CC634" : colores[Math.floor(azar() * colores.length)], par = azar() > .25;
            envolver(x, w + 6, p => {
              c.fillStyle = q(color); c.fillRect(p, alto, w, 110);
              c.fillStyle = "rgba(40,15,5,.18)"; c.fillRect(p + w * .7, alto, w * .3, 110);
              c.fillStyle = q("#dcd5cb"); c.fillRect(p - 4, alto - 5, w + 8, 6);
              c.fillStyle = q("#3b2b28");
              if (noche) { // Unas ventanas prendidas y, de vez en cuando, un techo de neón.
                const suerte = Math.abs(Math.sin(x * 12.9 + y * 78.2) * 437) % 1;
                if (suerte < .62) c.fillStyle = BOMBILLOS[Math.floor(suerte * 97) % BOMBILLOS.length];
                if (suerte > .92) { const ventana = c.fillStyle; Noche.tubo(c, new Path2D(`M${p} ${alto - 2} H${p + w}`), LUCES[Math.floor(suerte * 997) % LUCES.length], 3); c.fillStyle = ventana; }
              }
              if (par) { c.fillRect(p + w * .14, alto + 14, 12, 14); c.fillRect(p + w * .42, alto + 14, 12, 14); } else c.fillRect(p + w * .16, alto + 14, 25, 14);
            });
          }
        }
        x += w + (azar() < .12 ? 18 : -2);
      }
    }
  }

  dibujarTiendas(c, noche) {
    const H = 360, LADRILLO = "#a35134", NARANJA = "#c4714a", CLARO = "#d18a5c", CREMA = "#e8dfd0", AZUL = "#0093B5", VERDE = "#9CC634", NEGRO = "#1b1e23", CAFE = "#635346";
    // [x, ancho, alto, color, letrero, color del letrero]
    const locales = [
      [20, 290, 205, NARANJA, "Arepas", VERDE], [316, 190, 212, CREMA, "Tienda", AZUL], [512, 250, 262, LADRILLO, "", ""],
      [768, 200, 215, CLARO, "Tinto", CAFE], [972, 200, 250, AZUL, "Taller", NEGRO],
      [1690, 250, 214, CREMA, "Empanadas", VERDE], [1946, 210, 258, NARANJA, "Panadería", CAFE], [2162, 220, 222, VERDE, "Fritanga", NEGRO],
      [2470, 230, 246, CLARO, "Jugos", AZUL], [2706, 230, 208, LADRILLO, "Repuestos", VERDE],
    ];
    this.locales = locales;
    const pared = (x, w, h, color) => {
      const y = H - h;
      c.fillStyle = color; c.fillRect(x, y, w, h);
      if (![CREMA, AZUL, VERDE].includes(color)) { c.fillStyle = "rgba(60,20,5,.13)"; for (let f = y + 26; f < H; f += 20) c.fillRect(x, f, w, 2.5); }
      c.fillStyle = "rgba(40,15,5,.15)"; c.fillRect(x + w * .87, y, w * .13, h);
      c.fillStyle = "#efe8dc"; c.fillRect(x - 5, y - 1, w + 10, 13);
    };
    for (const [x, w, h, color, texto, fondo] of locales) {
      const y = H - h, util = w * .87;
      pared(x, w, h, color);
      for (const v of [x + util * .1, x + util * .9 - 40]) { c.fillStyle = "#fff"; c.fillRect(v, y + 32, 40, 42); c.fillStyle = "#2f3e45"; c.fillRect(v + 5, y + 37, 30, 32); }
      c.fillStyle = "#4b3a33"; c.fillRect(x + util * .17, H - 84, util * .66, 84);
      if (!texto) continue;
      c.fillStyle = fondo; c.beginPath(); c.roundRect(x + util * .06, H - 120, util * .88, 37, 6); c.fill();
      c.fillStyle = fondo === VERDE ? NEGRO : "#fff"; c.font = "800 24px Lexend, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText(texto, x + util * .5, H - 100, util * .8);
    }
    // Grafiti en la pared de ladrillo
    c.save(); c.translate(620, H - 152); c.rotate(-.06); c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.font = "900 50px Lexend, sans-serif";
    for (const [texto, y, color] of [["BIKE", -24, VERDE], ["LIFE", 24, "#fff"]]) { c.strokeStyle = NEGRO; c.lineWidth = 13; c.strokeText(texto, 0, y); c.fillStyle = color; c.fillText(texto, 0, y); }
    c.restore();
    // Mural con el logo real, sobre fondo claro y sin deformarlo.
    pared(1260, 420, 262, LADRILLO);
    const mural = () => {
    c.fillStyle = "#fff"; c.beginPath(); c.roundRect(1340, H - 236, 236, 216, 10); c.fill();
    if (this.logo.naturalWidth) { const alto = 192, ancho = alto * this.logo.naturalWidth / this.logo.naturalHeight; c.drawImage(this.logo, 1458 - ancho / 2, H - 224, ancho, alto); }
    }; mural();
    // Árboles en los espacios libres
    for (const [x, r] of [[1216, 34], [2424, 38], [2968, 30]]) { c.fillStyle = "#5a4032"; c.fillRect(x - 5, H - 60, 10, 60); c.fillStyle = "#3f7f38"; c.beginPath(); c.arc(x, H - 84, r, 0, 7); c.fill(); }
    if (noche) Noche.tiendas(c, locales, H, mural);
    Vending.maquina(c, 1587, H, true, noche); // La del café, al lado del mural
  }
}
