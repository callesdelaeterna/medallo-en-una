/* ESCENARIO: el barrio. Medidas calcadas de referencias/juego-3-partida.png,
   en una pantalla de 1080 de alto. Las casas y las tiendas se dibujan una sola vez
   en una tira larga que se repite, para que corra fluido en el celular. */

const TIRA_CASAS = 2400, TIRA_TIENDAS = 3000;

class Escenario {
  constructor() {
    this.logo = new Image(); this.logo.onload = () => this.rehacer(); this.logo.src = "marca/logo.png";
    document.fonts?.load("800 26px Lexend").then(() => this.rehacer());
  }

  medir(ancho, alto, dpr) { this.ancho = ancho; this.alto = alto; this.dpr = dpr; this.u = alto / 1080; this.rehacer(); }
  rehacer() { if (this.alto) { this.casas = this.tira(TIRA_CASAS, 480, c => this.dibujarCasas(c)); this.tiendas = this.tira(TIRA_TIENDAS, 360, c => this.dibujarTiendas(c)); } }

  tira(ancho, alto, dibujar) {
    const z = Math.min(this.u * this.dpr, 4096 / ancho), lienzo = document.createElement("canvas");
    lienzo.width = Math.round(ancho * z); lienzo.height = Math.ceil(alto * z);
    const c = lienzo.getContext("2d"); c.scale(lienzo.width / ancho, z); dibujar(c);
    return { lienzo, ancho, alto };
  }

  // Repite una tira a lo ancho. x: cuánto se ha corrido. y: dónde va su borde de abajo.
  repetir(c, tira, x, y) {
    const w = tira.ancho * this.u, h = tira.alto * this.u;
    for (let p = -(((x % w) + w) % w); p < this.ancho; p += w) c.drawImage(tira.lienzo, p, y - h, w + .5, h);
  }

  // c ya está en pixeles de pantalla. x: metros recorridos por el borde izquierdo. e: pixeles por metro.
  fondo(c, x, e, piso, tiempo) {
    const { ancho, alto, u } = this, corrido = x * e;
    const cielo = c.createLinearGradient(0, 0, 0, alto * .42);
    cielo.addColorStop(0, "#0093B5"); cielo.addColorStop(1, "#4db5d0");
    c.fillStyle = cielo; c.fillRect(0, 0, ancho, alto);

    this.nubes(c, corrido * .03 + tiempo * 4 * u);
    // Montañas lejanas
    c.fillStyle = "#5ba58d"; c.beginPath(); c.moveTo(0, piso);
    for (let p = 0; p <= ancho + 10; p += 10) { const q = (p + corrido * .05) / u; c.lineTo(p, (345 + 48 * Math.sin(q / 190) + 28 * Math.sin(q / 83 + 1)) * u); }
    c.lineTo(ancho + 10, piso); c.fill();
    this.metrocable(c, corrido * .12, tiempo);

    const base = piso - 58 * u; // Donde la acera toca las tiendas.
    this.repetir(c, this.casas, corrido * .2, base + 6 * u);
    this.repetir(c, this.tiendas, corrido, base + 1);

    // Acera, calle y tierra
    const franja = (color, desde, hasta) => { c.fillStyle = color; c.fillRect(0, desde, ancho, hasta - desde); };
    franja("#b9b3a8", base, base + 27 * u);
    franja("#3d4246", base + 26 * u, piso + 72 * u);
    franja("#4b3a33", piso + 72 * u, piso + 92 * u);
    franja("#635346", piso + 91 * u, alto);
    c.fillStyle = "#e6e6e4";
    const paso = 145 * u;
    for (let p = -(((corrido % paso) + paso) % paso); p < ancho; p += paso) c.fillRect(p, piso + 22 * u, 76 * u, 8 * u);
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

  metrocable(c, x, tiempo) {
    const { u, ancho } = this, vano = 1150 * u, alturaTorre = 212, baja = 30;
    const cable = f => (alturaTorre + baja * 4 * f * (1 - f)) * u; // f: de 0 a 1 entre dos torres.
    for (let p = -(x % vano) - vano; p < ancho + vano; p += vano) {
      c.fillStyle = "#36424a";
      c.beginPath(); c.moveTo(p - 13 * u, 212 * u); c.lineTo(p + 13 * u, 212 * u); c.lineTo(p + 24 * u, 560 * u); c.lineTo(p - 24 * u, 560 * u); c.fill();
      c.beginPath(); c.roundRect(p - 36 * u, 204 * u, 72 * u, 12 * u, 4 * u); c.fill();
      c.strokeStyle = "#36424a"; c.lineWidth = 3.5 * u; c.beginPath();
      for (let i = 0; i <= 20; i++) c.lineTo(p + vano * i / 20, cable(i / 20)); c.stroke();
      for (const inicio of [.1, .62]) {
        const f = (inicio + tiempo * .012) % 1, y = cable(f);
        c.save(); c.translate(p + vano * f, y); c.scale(u, u);
        c.fillStyle = "#36424a"; c.fillRect(-2.5, -5, 5, 32);
        c.fillStyle = "#9CC634"; c.beginPath(); c.roundRect(-35, 25, 70, 57, 13); c.fill();
        c.fillStyle = "#d9f0f5"; c.beginPath(); c.roundRect(-27, 34, 24, 24, 4); c.roundRect(4, 34, 24, 24, 4); c.fill();
        c.restore();
      }
    }
  }

  dibujarCasas(c) {
    // Azar siempre igual, para que el barrio no cambie al girar la pantalla.
    let semilla = 27; const azar = () => (semilla = semilla * 16807 % 2147483647) / 2147483647, W = TIRA_CASAS;
    const loma = x => { const q = x / W * Math.PI * 2; return 72 + 46 * Math.sin(q * 2 + .6) + 26 * Math.sin(q * 5) + 10 * Math.sin(q * 9); };
    c.fillStyle = "#4c8b3c"; c.beginPath(); c.moveTo(0, 480);
    for (let x = 0; x <= W; x += 8) c.lineTo(x, loma(x)); c.lineTo(W, 480); c.fill();
    const colores = ["#c4714a", "#a35134", "#8a4731", "#c9a17c", "#d18a5c", "#b5603c", "#c4714a", "#a35134", "#c9a17c", "#d18a5c"];
    const envolver = (x, w, f) => { f(x); if (x + w > W) f(x - W); };
    for (let y = 62; y < 440; y += 33) {
      for (let x = azar() * 30; x < W - 10;) {
        const w = 50 + azar() * 24, alto = y + azar() * 24 - 10;
        if (alto > loma(x + w / 2) + 26) {
          const suerte = azar();
          if (suerte < .09) envolver(x, 80, p => { c.fillStyle = "#3f7f38"; c.beginPath(); c.arc(p + 30, alto + 22, 27, 0, 7); c.fill(); });
          else {
            const color = suerte > .95 ? "#0093B5" : suerte > .87 ? "#9CC634" : colores[Math.floor(azar() * colores.length)], par = azar() > .25;
            envolver(x, w + 6, p => {
              c.fillStyle = color; c.fillRect(p, alto, w, 110);
              c.fillStyle = "rgba(40,15,5,.18)"; c.fillRect(p + w * .7, alto, w * .3, 110);
              c.fillStyle = "#dcd5cb"; c.fillRect(p - 4, alto - 5, w + 8, 6);
              c.fillStyle = "#3b2b28";
              if (par) { c.fillRect(p + w * .14, alto + 14, 12, 14); c.fillRect(p + w * .42, alto + 14, 12, 14); } else c.fillRect(p + w * .16, alto + 14, 25, 14);
            });
          }
        }
        x += w + (azar() < .12 ? 18 : -2);
      }
    }
  }

  dibujarTiendas(c) {
    const H = 360, LADRILLO = "#a35134", NARANJA = "#c4714a", CLARO = "#d18a5c", CREMA = "#e8dfd0", AZUL = "#0093B5", VERDE = "#9CC634", NEGRO = "#1b1e23", CAFE = "#635346";
    // [x, ancho, alto, color, letrero, color del letrero]
    const locales = [
      [20, 290, 205, NARANJA, "Arepas", VERDE], [316, 190, 212, CREMA, "Tienda", AZUL], [512, 250, 262, LADRILLO, "", ""],
      [768, 200, 215, CLARO, "Tinto", CAFE], [972, 200, 250, AZUL, "Taller", NEGRO],
      [1690, 250, 214, CREMA, "Empanadas", VERDE], [1946, 210, 258, NARANJA, "Panadería", CAFE], [2162, 220, 222, VERDE, "Fritanga", NEGRO],
      [2470, 230, 246, CLARO, "Jugos", AZUL], [2706, 230, 208, LADRILLO, "Repuestos", VERDE],
    ];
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
    // Mural con el logo real, sobre fondo claro y sin deformarlo.
    pared(1260, 420, 262, LADRILLO);
    c.fillStyle = "#fff"; c.beginPath(); c.roundRect(1340, H - 236, 236, 216, 10); c.fill();
    if (this.logo.naturalWidth) { const alto = 192, ancho = alto * this.logo.naturalWidth / this.logo.naturalHeight; c.drawImage(this.logo, 1458 - ancho / 2, H - 224, ancho, alto); }
    // Árboles en los espacios libres
    for (const [x, r] of [[1216, 34], [2424, 38], [2968, 30]]) { c.fillStyle = "#5a4032"; c.fillRect(x - 5, H - 60, 10, 60); c.fillStyle = "#3f7f38"; c.beginPath(); c.arc(x, H - 84, r, 0, 7); c.fill(); }
  }
}
