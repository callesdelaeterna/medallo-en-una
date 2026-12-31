/* LA SOMBRA: en Sin Bajarla, tu mejor partida corre al lado tuyo, transparente, tal cual la jugaste.
   - Mientras jugás se anota dónde va la moto y qué tan levantada, 20 veces por segundo. Al terminar, si fue la mejor, queda guardada.
   - Es una por moto y solo queda en este celular ("sombra-" y la moto). No sube a la cuenta, porque pesa mucho.
   - Los récords de antes de esto no quedaron grabados: mientras tanto, la sombra es la mejor partida grabada.
   - Si cambia la calle (ajustes.js), las sombras viejas ya no sirven y se graban otra vez.
   Solo se ve: no choca ni cambia la física. */

const Sombra = {
  CADA: 6,             // Una anotación cada 6 pasos de la física (120 por segundo).
  TOPE: 20 * 60 * 10,  // Hasta 10 minutos de partida.
  CERO: 8000, LARGO: 7000, // Cada anotación son tres letras: cuánto cambiaron x, y (milímetros) y el ángulo (milésimas). Así pesa poquito.
  n: -1, cinta: "", va: [0, 0, 0], sombra: null, calle: 0, lienzo: null,

  clave: () => suya("sombra-" + MOTO),
  // Un número que cambia si cambia la calle.
  huella(sim) { let h = 7; for (let x = 0; x < 3000; x += 3.7) h = (h * 31 + Math.round(sim.altura(x) * 1000)) % 2147483647; return h; },

  nueva(sim) {
    this.vestido = null; this.n = -1; this.cinta = ""; this.va = [0, 0, 0]; this.calle = this.huella(sim);
    const g = leer(this.clave(), null); this.sombra = g && g.calle === this.calle && typeof g.cinta === "string" ? { ...g, puntos: this.abrir(g.cinta) } : null;
  },
  abrir(cinta) { const p = [], v = [0, 0, 0]; for (let i = 0; i + 2 < cinta.length; i += 3) p.push(v.map((q, k) => v[k] = q + cinta.charCodeAt(i + k) - this.CERO).map(q => q / 1000)); return p; },

  // Va después de cada paso de la física. El reloj de las dos arranca cuando se pisa el gas por primera vez.
  paso(sim) {
    if (this.n < 0 && sim.gas <= 0) return;
    if (++this.n % this.CADA || this.cinta.length >= this.TOPE * 3) return;
    const p = sim.chasis.getPosition(), ahora = [p.x, p.y, sim.chasis.getAngle()].map(q => Math.round(q * 1000));
    this.cinta += String.fromCharCode(...ahora.map((q, k) => { const d = Math.max(-this.LARGO, Math.min(this.LARGO, q - this.va[k])); this.va[k] += d; return this.CERO + d; }));
  },
  guardar(m) {
    if (m < 1 || this.sombra?.m >= m) return;
    guardar(this.clave(), { m: Math.floor(m), piloto: quien.id, calle: this.calle, cinta: this.cinta });
  },

  // Dónde va la sombra ahora. t: qué tan cerca está el siguiente paso, de 0 a 1. Después de su última anotación, se desvanece.
  donde(t) {
    const p = this.sombra?.puntos; if (!p?.length) return null;
    const k = Math.max(0, this.n - 1 + t) / this.CADA, i = Math.min(p.length - 1, Math.floor(k)), a = p[i], b = p[Math.min(p.length - 1, i + 1)], f = Math.min(1, k - i);
    return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, a: a[2] + (b[2] - a[2]) * f, ve: Math.min(1, Math.max(0, 1 - (k - p.length + 1) / 20)) };
  },

  // Se pinta aparte y después se pone transparente: así no se ven las piezas de adentro. En metros, detrás de la moto.
  dibujar(d, t, sim, izquierda) {
    const s = pantalla === "menu" ? null : this.donde(t); if (!s || s.ve <= 0) return;
    const m = sim.m, L = m.entreEjes, r = m.radioLlanta, e = d.escala * d.dpr, LADO = 4.4, x0 = s.x - 1.5, y0 = s.y - 1.4;
    this.letrero(d, s, sim, izquierda);
    if (x0 > izquierda + d.ancho / d.escala || x0 + LADO < izquierda) return;
    const l = this.lienzo ||= document.createElement("canvas"), px = Math.ceil(LADO * e), c = l.getContext("2d");
    if (l.width !== px) l.width = l.height = px; else { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, px, px); }
    const antes = [d.c, d.personaje, d.inclinacion, d.jalon, d.cabezaMundo, d.giroMoto, d.beso, d.copiloto, d.foto, d.truco, d.cambio, d.nervio, d.comboBlack];
    d.c = c; d.beso = false; d.copiloto = d.foto = d.truco = d.cambio = d.nervio = 0; d.personaje = this.piloto();
    c.setTransform(e, 0, 0, -e, -x0 * e, px + y0 * e);
    const de = { x: s.x + L * Math.cos(s.a), y: s.y + L * Math.sin(s.a), a: -s.x / r }, tr = { x: s.x, y: s.y, a: -s.x / r };
    d.moto(s, tr, de, m); d.piloto(s, { m, caido: false, levantando: false, delanteraEnPiso: false }, 1);
    [d.c, d.personaje, d.inclinacion, d.jalon, d.cabezaMundo, d.giroMoto, d.beso, d.copiloto, d.foto, d.truco, d.cambio, d.nervio, d.comboBlack] = antes;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-atop"; c.fillStyle = "rgba(16,42,92,.62)"; c.fillRect(0, 0, px, px); c.globalCompositeOperation = "source-over";
    const g = d.c; g.save(); g.globalAlpha = .7 * s.ve; g.translate(x0, y0 + LADO); g.scale(1, -1); g.drawImage(l, 0, 0, LADO, LADO); g.restore();
  },
  // El letrerito encima. Si la sombra se sale de la pantalla, se queda en el borde y dice a cuántos metros va.
  letrero(d, s, sim, izquierda) {
    const c = d.c, L = sim.m.entreEjes, ancho = d.ancho / d.escala, x = s.x + L * .3, lejos = Math.round(Math.abs(s.x - sim.chasis.getPosition().x)), va = x > izquierda + ancho - .4 ? 1 : x < izquierda + .4 ? -1 : 0;
    const t = va > 0 ? `Tu sombra, ${lejos} m ▶` : va < 0 ? `◀ Tu sombra, ${lejos} m` : "Tu sombra", w = va ? 168 : 104, m = w / 200 + .1;
    c.save(); c.globalAlpha = .9 * s.ve; c.translate(Math.min(izquierda + ancho - m, Math.max(izquierda + m, x)), sim.loma(izquierda + ancho * .3) + 2.55); c.scale(.01, -.01);
    Barrio.caja(c, -w / 2, -17, w, 32, "#1b1e23", 9); Barrio.texto(c, t, 0, 0, 18, "#9fe3ff", w - 10); c.restore();
  },
  piloto() { const id = this.sombra.piloto; if (this.vestido?.[0] !== id + quien.id) this.vestido = [id + quien.id, Pintas.vestir(PERSONAJES.find(p => p.id === id) || quien)]; return this.vestido[1]; }
};
