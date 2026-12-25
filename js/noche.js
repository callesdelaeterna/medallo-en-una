/* MEDALLO NEÓN: el premio del minuto. La ciudad se pone de noche y se prenden las luces.
   Aquí está todo lo que brilla; escenario.js y dibujo.js lo llaman. n va de 0 (día) a 1 (noche). */

const NEON = { rosa: "#ff2fa0", azul: "#19e3ff", verde: "#b6ff2e", morado: "#a45cff", naranja: "#ff9a2e", amarillo: "#ffe14d" };
const LUCES = Object.values(NEON), BOMBILLOS = ["#ffd36b", "#ffc04d", "#ffe7a3", "#ffd36b", "#ffb347", "#19e3ff", "#ff7cc4"];

const Noche = {
  colores: {},
  rgb(h) { if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); },
  // Oscurece un color hacia azul noche.
  tinte(color, n, fuerza = .74) {
    if (!n || color[0] !== "#") return color;
    n = Math.round(n * 20) / 20; const clave = color + n + fuerza;
    return this.colores[clave] ??= "rgb(" + this.rgb(color).map((v, i) => Math.round(v + ([13, 14, 46][i] - v) * n * fuerza)) + ")";
  },
  alfa(color, a) { return `rgba(${this.rgb(color)},${a})`; },
  // Un tubo de neón: resplandor de color y centro blanco. Solo para las tiras, que se dibujan una vez.
  tubo(c, trazo, color, grosor = 4) {
    c.save(); c.lineCap = c.lineJoin = "round"; c.shadowColor = color; c.shadowBlur = 26; c.strokeStyle = color; c.lineWidth = grosor * 1.8; c.stroke(trazo); c.stroke(trazo);
    c.shadowBlur = 0; c.strokeStyle = "#fff"; c.lineWidth = grosor * .55; c.stroke(trazo); c.restore();
  },
  caja(x, y, w, h, r) { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; },

  // Oscurece la tira de tiendas y prende letreros, ventanas, grafiti y mural.
  tiendas(c, locales, H, mural) {
    c.save(); c.globalCompositeOperation = "source-atop"; c.fillStyle = "rgba(12,12,44,.74)"; c.fillRect(0, 0, TIRA_TIENDAS, H); c.restore();
    locales.forEach(([x, w, h, , texto], i) => {
      const y = H - h, util = w * .87, luz = LUCES[i % LUCES.length];
      [x + util * .1, x + util * .9 - 40].forEach((v, k) => { if ((i + k) % 3) { c.save(); c.shadowColor = "#ffb347"; c.shadowBlur = 18; c.fillStyle = BOMBILLOS[(i + k) % 5]; c.fillRect(v + 5, y + 37, 30, 32); c.restore(); } });
      this.tubo(c, new Path2D(`M${x} ${y + 4} H${x + w}`), LUCES[(i + 2) % LUCES.length], 3);
      if (!texto) return;
      const g = c.createLinearGradient(0, H - 84, 0, H); g.addColorStop(0, "#ffd36b"); g.addColorStop(1, "#8a4a1e"); c.fillStyle = g; c.fillRect(x + util * .17, H - 84, util * .66, 84); // Puerta iluminada
      const caja = this.caja(x + util * .06, H - 120, util * .88, 37, 6);
      c.fillStyle = "#14122e"; c.fill(caja); this.tubo(c, caja, luz, 3);
      c.save(); c.font = "800 24px Lexend, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.shadowColor = luz; c.shadowBlur = 16; c.fillStyle = "#fff"; c.fillText(texto, x + util * .5, H - 100, util * .8); c.fillText(texto, x + util * .5, H - 100, util * .8); c.restore();
    });
    c.save(); c.translate(620, H - 152); c.rotate(-.06); c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.font = "900 50px Lexend, sans-serif";
    for (const [texto, y, luz] of [["BIKE", -24, NEON.verde], ["LIFE", 24, NEON.rosa]]) { c.shadowColor = luz; c.shadowBlur = 30; c.strokeStyle = luz; c.lineWidth = 7; c.strokeText(texto, 0, y); c.strokeText(texto, 0, y); c.shadowBlur = 0; c.fillStyle = "#fff"; c.fillText(texto, 0, y); }
    c.restore();
    mural(); this.tubo(c, this.caja(1332, H - 244, 252, 232, 14), NEON.azul, 4); // El logo queda igual, sobre blanco, con marco de luz.
  },

  // Cielo morado con luna y estrellas, y la pólvora de cuando llega al minuto.
  cielo(c, e, n, t, desde) {
    const { ancho, alto, u } = e, g = c.createLinearGradient(0, 0, 0, alto * .5);
    g.addColorStop(0, "#0a0a2a"); g.addColorStop(.55, "#2b1258"); g.addColorStop(1, "#a02a86");
    c.save(); c.globalAlpha = n; c.fillStyle = g; c.fillRect(0, 0, ancho, alto);
    c.fillStyle = "#fff"; for (let i = 0; i < 60; i++) { const x = Math.abs(Math.sin(i * 91.7 + 3) * 4373) % 1 * ancho, y = Math.abs(Math.sin(i * 47.3 + 1) * 7919) % 1 * alto * .3; c.globalAlpha = n * (.35 + .5 * Math.abs(Math.sin(t * 1.3 + i))); c.fillRect(x, y, (i % 4 ? 3 : 5) * u, (i % 4 ? 3 : 5) * u); }
    c.globalAlpha = n; const x = ancho * .27, y = 205 * u; c.fillStyle = "rgba(255,240,200,.12)"; c.beginPath(); c.arc(x, y, 74 * u, 0, 7); c.fill(); c.fillStyle = "#fff3cf"; c.beginPath(); c.arc(x, y, 44 * u, 0, 7); c.fill();
    c.fillStyle = "#ecd9a8"; for (const [a, b, r] of [[-14, -10, 9], [14, 8, 12], [-8, 20, 6]]) { c.beginPath(); c.arc(x + a * u, y + b * u, r * u, 0, 7); c.fill(); }
    c.globalAlpha = 1; c.globalCompositeOperation = "lighter"; c.lineCap = "round";
    for (let i = 0; i < 9; i++) {
      const f = desde - .5 - i * .55; if (f < -.5 || f > 1.7) continue;
      const px = ancho * (.2 + (i * .37 % .68)), py = (230 + i * 67 % 130) * u, luz = LUCES[i % LUCES.length];
      if (f < 0) { c.strokeStyle = this.alfa(luz, .8); c.lineWidth = 4 * u; const q = -f / .5; c.beginPath(); c.moveTo(px, py + 420 * u * q); c.lineTo(px, py + (420 * q + 40) * u); c.stroke(); continue; }
      const r = 270 * u * (1 - Math.exp(-f * 3.2)), v = 1 - f / 1.7;
      c.lineWidth = 8 * u * v + 1; for (let k = 0; k < 18; k++) { const a = k * .349, z = k % 2 ? 1 : .62, cae = 60 * u * f * f; c.strokeStyle = this.alfa(k % 2 ? luz : "#ffffff", v); c.beginPath(); c.moveTo(px + Math.cos(a) * r * z * .55, py + Math.sin(a) * r * z * .55 + cae * .7); c.lineTo(px + Math.cos(a) * r * z, py + Math.sin(a) * r * z + cae); c.stroke(); }
    }
    c.restore();
  },

  // Reflejos de los letreros en la calle.
  reflejos(c, e, n, corrido, base, baja) {
    const { u, ancho } = e;
    c.save(); c.globalCompositeOperation = "lighter";
    e.cadaCuadra(corrido, (cuadra, p) => cuadra.locales.forEach(([x, largo], i) => {
      const a = p + (x + largo * .1) * u, b = a + largo * .68 * u; if (b < 0 || a > ancho) return;
      const y = base + 30 * u + baja((a + b) / 2), g = c.createLinearGradient(0, y, 0, y + 120 * u), luz = LUCES[i % LUCES.length];
      g.addColorStop(0, this.alfa(luz, .42 * n)); g.addColorStop(1, this.alfa(luz, 0)); c.fillStyle = g;
      c.beginPath(); c.moveTo(a, y); c.lineTo(b, y); c.lineTo(b + 26 * u, y + 120 * u); c.lineTo(a - 26 * u, y + 120 * u); c.fill();
    }));
    c.restore();
  },

  /* ---------- La moto: metros, con la "y" hacia arriba ---------- */
  color(t, corre = 0) { return h => `hsla(${(t * 55 + corre) % 360},100%,60%,${h})`; },
  debajo(d, sim, n, tr, de) {
    const neon = Lujos.de("neon"); if (neon) return; // Si lleva neón propio, alumbra ese (lujos.js).
    const c = d.c, luz = this.color(d.tiempo), x = (tr.x + de.x) / 2, giro = Math.atan2(sim.loma(x + .5) - sim.loma(x - .5), 1);
    c.save(); c.globalCompositeOperation = "lighter"; c.translate(x, sim.loma(x) - .03); c.rotate(giro); c.scale(1, .17);
    const g = c.createRadialGradient(0, 0, .1, 0, 0, 1.75); g.addColorStop(0, luz(.95 * n)); g.addColorStop(.5, luz(.5 * n)); g.addColorStop(1, luz(0)); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1.75, 0, 7); c.fill(); c.restore();
  },
  moto(d, sim, n, ch, tr, de) {
    const c = d.c, r = sim.m.radioLlanta; c.save(); c.globalCompositeOperation = "lighter";
    if (!Lujos.de("neon")) for (const [p, corre] of [[tr, 0], [de, 70]]) { const luz = this.color(d.tiempo, corre); for (const [g, a] of [[.13, .28], [.045, 1]]) { c.strokeStyle = luz(a * n); c.lineWidth = g; c.beginPath(); c.arc(p.x, p.y, r * .7, 0, 7); c.stroke(); } }
    // Farola
    if (!sim.caido) {
      c.translate(de.x, de.y); c.rotate(ch.a); c.translate(-.13, .56);
      const g = c.createLinearGradient(0, 0, 5.2, 0); g.addColorStop(0, `rgba(255,240,190,${.36 * n})`); g.addColorStop(1, "rgba(255,240,190,0)"); c.fillStyle = g; c.beginPath(); c.moveTo(0, .05); c.lineTo(5.2, .75); c.lineTo(5.2, -1.15); c.lineTo(0, -.05); c.fill();
      c.fillStyle = `rgba(255,248,220,${n})`; c.beginPath(); c.arc(0, 0, .065, 0, 7); c.fill();
    }
    c.restore();
  }
};
