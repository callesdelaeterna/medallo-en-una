/* DIBUJO: la moto y el piloto, por piezas, calcados de las imágenes de referencia.
   Las piezas de la moto usan las medidas de juego-5-motos.png: eje trasero en (300,664),
   eje delantero en (1204,664). La física no se toca desde aquí. */

const COLOR = { azul: "#0093B5", verde: "#9CC634", verdeOscuro: "#789a28", cafe: "#635346", negro: "#1b1e23", brillo: "#3a434b",
  metal: "#d2d9dc", metalSombra: "#a3abaf", gris: "#8f9aa1", motor: "#5c666c", oscuro: "#4a5259", blanco: "#fff", sombraBlanco: "#d8dadb" };
const CABEZA_PX = 429;                    // Lo mismo, para las cabezas de personajes.js.

class Dibujo {
  constructor(lienzo) {
    this.lienzo = lienzo; this.c = lienzo.getContext("2d");
    this.escenario = new Escenario();
    this.truco = 0;             // Qué tan parado va en el sillín: de 0 a 1 (trucos.js).
    this.jalon = 0;             // Cuánto está jalando el manubrio: -1 = se agacha a coger impulso, 1 = jala a fondo.
    this.inclinacion = 0;       // Cuánto se echa atrás el piloto: 0 = adelante, 1 = atrás.
    this.ancla = this.meta = .3; // Dónde va la moto a lo ancho: 0 = izquierda, 1 = derecha.
    this.tiempo = 0; this.humo = []; this.viento = 0;
    this.personaje = PERSONAJES[0];
    this.medir(); addEventListener("resize", () => this.medir());
  }

  // Hay celulares que al abrir o al girar no avisan la medida final, y la escena quedaba estirada. Se revisa en cada cuadro.
  desmedido() { return this.lienzo.clientWidth !== this.ancho || this.lienzo.clientHeight !== this.alto || Math.min(devicePixelRatio || 1, 2) !== this.dpr; }
  medir() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    this.ancho = this.lienzo.clientWidth; this.alto = this.lienzo.clientHeight;
    this.lienzo.width = this.ancho * dpr; this.lienzo.height = this.alto * dpr;
    this.dpr = dpr;
    this.escala = Math.min(this.alto / 6.2, this.ancho / 9); // Pixeles por metro.
    this.escenario.medir(this.ancho, this.alto, dpr);
    this.ruedas = {};
  }

  /* ---------- Ayudas para dibujar ---------- */
  // tinta: mientras se dibuja una moto pintada, qué color cambia por cuál (pinturas.js).
  linea(puntos, color, grosor) {
    const c = this.c; c.strokeStyle = this.tinta?.[color] ?? color; c.lineWidth = grosor; c.lineCap = c.lineJoin = "round";
    c.beginPath(); puntos.forEach(p => c.lineTo(p[0], p[1])); c.stroke();
  }
  figura(puntos, color) { const c = this.c; c.fillStyle = this.tinta?.[color] ?? color; c.beginPath(); puntos.forEach(p => c.lineTo(p[0], p[1])); c.closePath(); c.fill(); }
  curva(trazo, color) { this.c.fillStyle = this.tinta?.[color] ?? color; this.c.fill(this.trazo(trazo)); }
  trazoLinea(trazo, color, grosor) { const c = this.c; c.strokeStyle = this.tinta?.[color] ?? color; c.lineWidth = grosor; c.lineCap = c.lineJoin = "round"; c.stroke(this.trazo(trazo)); }
  trazo(t) { const g = Dibujo.trazos; return g[t] ??= new Path2D(t); }
  circulo(x, y, r, color) { const c = this.c; c.fillStyle = this.tinta?.[color] ?? color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  numero(x, y, tam, texto = "27", color = COLOR.negro) { const c = this.c; c.fillStyle = this.tinta?.["n" + color] ?? this.tinta?.[color] ?? color; c.font = `800 ${tam}px Lexend, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(texto, x, y); }

  /* ---------- Un cuadro completo ----------
     sim: la simulación. t: qué tan cerca está del siguiente paso (0 a 1). dt: segundos desde el cuadro anterior. */
  cuadro(sim, t, dt, enemigos) {
    const c = this.c, e = this.escala;
    const [ch, tr, de] = [sim.chasis, sim.trasera, sim.delantera].map((b, i) => {
      const a = sim.anterior[i], p = b.getPosition(), mix = (u, v) => u + (v - u) * t;
      return { x: mix(a.x, p.x), y: mix(a.y, p.y), a: mix(a.a, b.getAngle()) };
    });
    this.tiempo += dt;
    this.ancla += (this.meta - this.ancla) * Math.min(1, dt * 7);
    // La cámara sube y baja con la loma, mirando un poquito adelante.
    const altura = x => sim.loma(x), camara = (altura(ch.x) + altura(ch.x + 3)) / 2;
    const piso = this.alto * .735, izquierda = ch.x - this.ancho * this.ancla / e;

    // Medallo Neón: anochece en un momentico y dura hasta que se acabe la partida.
    const E = this.escenario; if (enemigos?.noche) { E.noche = Math.min(1, E.noche + dt / 1.4); E.desdeNoche += dt; } else E.noche = E.desdeNoche = 0;
    const noche = E.noche;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.escenario.fondo(c, izquierda, e, piso, this.tiempo, altura, camara, sim);

    if (this.truco > 0 && this.cualTruco === "mano" && !sim.caido) Trucos.empinar(this.truco, ch, de);
    // Si el ladrón se la roba, la moto se dibuja más adelante y el piloto queda botado.
    const enX = ch.x, robo = enemigos?.robo || 0;
    if (enemigos?.robada) sim.sentadoX ??= ch.x - .2;
    const botado = { x: ch.x, y: ch.y, a: ch.a };
    if (robo) for (const q of [ch, tr, de]) { q.y += sim.altura(q.x + robo) - sim.altura(q.x); q.x += robo; if (q !== ch) q.a -= robo / sim.m.radioLlanta; }

    // Desde aquí: metros, con la "y" hacia arriba.
    c.setTransform(this.dpr * e, 0, 0, -this.dpr * e, -izquierda * e * this.dpr, (piso + camara * e) * this.dpr);
    const desde = Math.min(tr.x, de.x), hasta = Math.max(tr.x, de.x);
    c.fillStyle = "rgba(20,23,26,.5)"; c.beginPath(); c.ellipse((desde + hasta) / 2, altura((desde + hasta) / 2) - .03, (hasta - desde) / 2 + .32, .075, Math.atan2(altura(hasta + .1) - altura(desde), hasta + .1 - desde), 0, 7); c.fill();
    if (noche) Noche.debajo(this, sim, noche, tr, de);
    enemigos?.dibujarAtras(this, sim, enX);
    this.polvo(sim, tr, dt, enemigos?.turbo > 0);
    this.viento = Math.min(1, Math.max(0, sim.velocidad / 20));
    const neon = Lujos.de("neon"); if (neon) Lujos.debajo(this, neon, tr, de, altura, Math.max(0, (tr.y + de.y) / 2 - sim.m.radioLlanta - altura((tr.x + de.x) / 2)));
    this.moto(ch, tr, de, sim.m);
    if (neon) Lujos.tubo(this, neon, ch, tr, de, sim.m);
    if (noche) Noche.moto(this, sim, noche, ch, tr, de);
    this.cambio = enemigos?.cambio || 0; this.nervio = enemigos?.nervio || 0; // La transformación (aguila.js, reptil.js)
    this.beso = enemigos?.besado; // La marca de los labios queda en el cachete hasta que se acabe la partida.
    this.copiloto = enemigos?.fan?.sube || 0; this.foto = enemigos?.foto || 0;
    const cs = Math.cos(ch.a), sn = Math.sin(ch.a), gx = sim.m.entreEjes - .05, gy = .3; this.golpeEn = [ch.x + gx * cs - gy * sn, ch.y + gx * sn + gy * cs]; // Donde pegan las botellas: la llanta de adelante.
    if (sim.caido || enemigos?.robada) this.pilotoCaido(botado, sim); else this.piloto(ch, sim, dt);
    this.copiloto = this.foto = 0;
    this.beso = false;
    enemigos?.dibujarAdelante(this, sim, enX);
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    enemigos?.pantalla(c, this.ancho, this.alto, sim, this.tiempo, this);
  }

  // Bolitas de polvo detrás de la llanta cuando sale con toda la fuerza.
  polvo(sim, tr, dt, turbo) {
    const color = Black.humo(this, sim.m); if (color) return this.humareda(sim, tr, dt, turbo, color.colores);
    if (sim.levantando && sim.gas > .5 && sim.traseraEnPiso && !sim.caido && this.tiempo - (this.ultimoHumo || 0) > .07) {
      this.ultimoHumo = this.tiempo; this.humo.push({ x: tr.x - .3, y: sim.altura(tr.x) + .05, r: .05 + Math.random() * .07, vida: 0, v: sim.velocidad * .55 });
    }
    this.humo = this.humo.filter(h => (h.vida += dt) < .55 && h.x < tr.x + 1);
    for (const h of this.humo) { h.x += h.v * dt; h.y += .5 * dt; this.circulo(h.x, h.y, h.r * (1 + h.vida * 2), `rgba(230,222,212,${.75 * (1 - h.vida / .55)})`); }
  }

  // El humo de color que se compra en Tunear: sale más y dura más. Con la rueda arriba, en el turbo y al arrancar.
  humareda(sim, tr, dt, turbo, colores) {
    const sale = (sim.levantando || turbo || sim.velocidad < 6) && (sim.gas > .5 || turbo) && sim.traseraEnPiso && !sim.caido;
    // Se reparten por el camino recorrido, para que a toda velocidad no queden huecos.
    const x = tr.x - .22, desde = sale && this.humoX != null && x - this.humoX < 3 ? this.humoX : x, paso = .2, reloj = this.tiempo - (this.ultimoHumo || 0) > .05;
    let p = desde + paso; const nace = donde => { this.bocanadas = (this.bocanadas || 0) + 1; this.humo.push({ x: donde, y: sim.altura(donde) + .08 + Math.random() * .06, r: .13 + Math.random() * .08, vida: Math.random() * .06, v: sim.velocidad * (.3 + Math.random() * .1), sube: .3 + Math.random() * .6, color: colores[Math.floor(this.bocanadas / 5) % colores.length] }); };
    if (!sale) this.humoX = null; else if (p > x && !reloj && desde !== x) { /* Todavía no le toca a la siguiente. */ }
    else { this.ultimoHumo = this.tiempo; if (p > x) nace(x); else for (; p <= x; p += paso) nace(p); this.humoX = x; }
    this.humo = this.humo.filter(h => (h.vida += dt) < 1.1).slice(-110);
    for (const h of this.humo) { const f = h.vida / 1.1; h.x += h.v * dt; h.v *= 1 - 1.3 * dt; h.y += (h.sube || .5) * dt; Lujos.bocanada(this, h.x, h.y, h.r * (1 + f * 2.7), f, h.color || colores[0]); }
  }

  // Dibujo quieto de la moto en un ángulo, para "Cómo se juega" y la selección (sola: sin piloto).
  miniatura(lienzo, grados, moto, sola, oculta, garaje, truco = 0) {
    const guardado = [this.c, this.inclinacion, this.viento, this.jalon, this.truco], dpr = Math.min(devicePixelRatio || 1, 2);
    const ancho = lienzo.clientWidth, alto = lienzo.clientHeight, e = sola ? Math.min(ancho / 2.5, alto / 1.8) : garaje ? Math.min(ancho / 2.9, alto / 3) : Math.min(ancho / 2.9, alto / 3.3), c = lienzo.getContext("2d");
    lienzo.width = ancho * dpr; lienzo.height = alto * dpr; this.c = c;
    const fondo = () => { c.fillStyle = oculta ? "#434c54" : "#bfe6ee"; c.fillRect(0, 0, lienzo.width, lienzo.height); };
    if (garaje) { c.setTransform(dpr, 0, 0, dpr, 0, 0); Lujos.garaje(c, ancho, alto, alto - 8 - .04 * e); c.setTransform(1, 0, 0, 1, 0, 0); } else if (!oculta) fondo();
    c.setTransform(dpr * e, 0, 0, -dpr * e, 0, (alto - 8 - (sola && !garaje ? Math.max(0, alto - 1.8 * e) / 2 : 0)) * dpr); // Si el recuadro es alto, la moto va en la mitad.
    if (!sola && !garaje) { c.fillStyle = "#3d4246"; c.fillRect(0, -1, ancho / e, 1); }
    this.viento = garaje && !sola ? .3 : 0; this.jalon = 0; this.truco = truco;
    const a = grados * Math.PI / 180, r = moto.radioLlanta, L = moto.entreEjes, dx = L * Math.cos(a), dy = L * Math.sin(a);
    const x = ancho / e / 2 - (a > .1 ? .35 : dx / 2), tr = { x, y: r + Math.max(0, -dy), a: .3 }, de = { x: x + dx, y: tr.y + dy, a: .9 }, ch = { x, y: tr.y, a };
    const neon = garaje && Lujos.de("neon"), humo = garaje && Black.humo(this, moto), t = performance.now() / 1000;
    if (garaje) { c.fillStyle = "rgba(0,0,0,.4)"; c.beginPath(); c.ellipse(x + dx / 2, 0, dx / 2 + .34, .05, 0, 0, 7); c.fill(); }
    if (humo) for (let i = 0; i < 22; i++) { const f = (t * .55 + i / 22) % 1; Lujos.bocanada(this, tr.x - .2 - f * .95, .08 + f * (.3 + .25 * (i * 7 % 5) / 5), .09 + .2 * f, f, humo.colores[Math.floor(i * humo.colores.length / 22)]); }
    if (neon) Lujos.debajo(this, neon, tr, de, () => 0);
    this.moto(ch, tr, de, moto); if (neon) Lujos.tubo(this, neon, ch, tr, de, moto); if (!sola) this.piloto(ch, { m: moto }, 1);
    if (oculta) { // La moto secreta: solo se ve la sombra.
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-atop"; c.fillStyle = "#14171a"; c.fillRect(0, 0, lienzo.width, lienzo.height);
      c.globalCompositeOperation = "destination-over"; fondo();
    }
    [this.c, this.inclinacion, this.viento, this.jalon, this.truco] = guardado;
  }

  /* ---------- Llantas: se dibujan una vez y después solo giran ---------- */
  rueda(tipo, est) {
    const clave = tipo + est.px + est.aro;
    if (this.ruedas[clave]) return this.ruedas[clave];
    const lado = Math.ceil(.72 * Math.max(this.escala, 60) * this.dpr * 1.5), l = document.createElement("canvas"); l.width = l.height = lado;
    const antes = this.c, c = this.c = l.getContext("2d"); c.translate(lado / 2, lado / 2); c.scale(lado / 440, lado / 440);
    if (est.gorda) { this.ruedaGorda(c, est.aro); this.c = antes; return this.ruedas[clave] = l; }
    if (est.aspas) { this.ruedaDeAspas(c, est.aro); this.c = antes; return this.ruedas[clave] = l; }
    if (est.delgada) { this.ruedaDelgada(c, est.aro); this.c = antes; return this.ruedas[clave] = l; }
    c.fillStyle = "#14171a";
    if (est.tacos) for (let i = 0; i < 34; i++) { c.save(); c.rotate(i * Math.PI / 17); c.fillRect(-12, -214, 24, 22); c.restore(); }
    const aro = (r, color, g) => { c.strokeStyle = color; c.lineWidth = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); };
    aro(176, "#14171a", 50); aro(183, "#2b3036", 5); aro(148, est.aro, 17);
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, b = a + (i % 2 ? .5 : -.5); this.linea([[Math.cos(b) * 34, Math.sin(b) * 34], [Math.cos(a) * 143, Math.sin(a) * 143]], COLOR.gris, 4.5); }
    if (est.tacos) aro(60, COLOR.gris, 26); else { this.circulo(0, 0, 62, COLOR.oscuro); this.circulo(0, 0, 46, COLOR.metal); }
    if (est.tacos) for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; c.fillStyle = COLOR.oscuro; c.fillRect(Math.cos(a) * 66 - 4, Math.sin(a) * 66 - 4, 8, 8); }
    this.circulo(0, 0, est.tacos ? 33 : 18, COLOR.oscuro);
    if (tipo === "trasera" && est.tacos) aro(77, COLOR.oscuro, 10);
    this.c = antes;
    return this.ruedas[clave] = l;
  }
  // Llanta gorda de cuatrimoto, con rin pequeño de aluminio.
  ruedaGorda(c, rin) {
    c.fillStyle = "#14171a"; for (let i = 0; i < 20; i++) { c.save(); c.rotate(i * Math.PI / 10); c.fillRect(-19, -211, 38, 30); c.restore(); }
    this.circulo(0, 0, 198, "#1b1e23"); for (let i = 0; i < 20; i++) { const a = (i + .5) * Math.PI / 10; this.linea([[Math.cos(a) * 158, Math.sin(a) * 158], [Math.cos(a) * 182, Math.sin(a) * 182]], "#33393f", 17); }
    this.circulo(0, 0, 118, "#14171a"); this.circulo(0, 0, 110, rin); this.circulo(0, 0, 92, COLOR.metalSombra); this.circulo(0, 0, 78, rin);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; this.circulo(Math.cos(a) * 55, Math.sin(a) * 55, 12, COLOR.oscuro); }
    this.circulo(0, 0, 32, COLOR.gris); this.circulo(0, 0, 15, COLOR.oscuro);
  }
  // Rin negro de aspas delgadas, por donde se ve el fondo, con disco grande.
  ruedaDelgada(c, rin) {
    const aro = (r, color, g) => { c.strokeStyle = color; c.lineWidth = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); };
    aro(170, "#14171a", 62); aro(184, "#2b3036", 5); aro(143, "#3a434b", 5);
    for (let i = 0; i < 22; i++) { const a = i * Math.PI / 11; this.linea([[Math.cos(a) * 190, Math.sin(a) * 190], [Math.cos(a + .09) * 200, Math.sin(a + .09) * 200]], "#2b3036", 6); }
    aro(68, COLOR.metalSombra, 24); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; this.circulo(Math.cos(a) * 68, Math.sin(a) * 68, 4, COLOR.oscuro); }
    for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; this.linea([[Math.cos(a) * 24, Math.sin(a) * 24], [Math.cos(a + .1) * 142, Math.sin(a + .1) * 142]], rin, 11); }
    this.circulo(0, 0, 40, "#2b3036");
  }
  // Rin de aspas, como el de las scooters: llanta gorda, cinco aspas dobles y disco.
  ruedaDeAspas(c, rin) {
    this.circulo(0, 0, 201, "#14171a"); this.circulo(0, 0, 134, "#5d656b"); this.circulo(0, 0, 122, "#8fa3ab");
    const aro = (r, color, g) => { c.strokeStyle = color; c.lineWidth = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); };
    aro(182, "#2b3036", 5);
    for (let i = 0; i < 5; i++) for (const s of [-.17, .17]) { const a = i * Math.PI * .4; this.linea([[Math.cos(a + s * 2) * 28, Math.sin(a + s * 2) * 28], [Math.cos(a + s) * 126, Math.sin(a + s) * 126]], rin, 15); }
    aro(66, COLOR.metal, 26); for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; this.circulo(Math.cos(a) * 66, Math.sin(a) * 66, 4.5, COLOR.oscuro); }
    this.circulo(0, 0, 34, "#2b3036");
  }
  llanta(p, r, tipo, est) {
    const c = this.c, R = r * 220 / (est.tacos ? 209 : 201); // Los tacos se hunden un poquito en la calle.
    c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.drawImage(this.rueda(tipo, est), -R, -R, R * 2, R * 2); c.restore();
  }

  // Pasa un punto del mundo a las medidas del dibujo de la moto.
  local(ch, p, est) { const x = p.x - ch.x, y = p.y - ch.y, s = Math.sin(ch.a), k = Math.cos(ch.a); return [est.eje[0] + (x * k + y * s) * est.px, est.eje[1] - (-x * s + y * k) * est.px]; }

  // Pone las llantas y encima el dibujo de cada moto. Las piezas nuevas están en motos.js.
  // original: va con los colores de fábrica (las motos de los parceros).
  moto(ch, tr, de, m, original) {
    const black = original ? null : Black.moto(m.nombre); // La pintura legendaria (black.js)
    const c = this.c, est = black ? { ...ESTILO_MOTOS[m.nombre], aro: Black.ARO } : ESTILO_MOTOS[m.nombre], [tx, ty] = this.local(ch, tr, est), [dx, dy] = this.local(ch, de, est);
    // El cuatrimoto deja ver un pedacito de las llantas del otro lado.
    if (est.cuatro) for (const p of [tr, de]) { const s = Math.sin(ch.a), k = Math.cos(ch.a); this.circulo(p.x + .11 * k - .035 * s, p.y + .11 * s + .035 * k, m.radioLlanta * .96, "#0f1113"); }
    this.llanta(tr, m.radioLlanta, "trasera", est); this.llanta(de, m.radioLlanta, "delantera", est);
    if (black) Black.rines(this, tr, de, m.radioLlanta);
    c.save(); c.translate(ch.x, ch.y); c.rotate(ch.a); c.scale(1 / est.px, -1 / est.px); c.translate(-est.eje[0], -est.eje[1]);
    const propio = DIBUJO_MOTOS[m.nombre];
    this.tinta = original ? null : Pintura.de(m.nombre, c, ch.a);
    if (propio) propio(this, tx, ty, dx, dy); else this.la450(tx, ty, dx, dy);
    this.tinta = null; if (!original) this.comboBlack = !!black && Black.combo(this, m); if (black) Black.enMoto(this, est, black, this.comboBlack); if (!original) Placa.enMoto(this, est, m, ch.a);
    c.restore();
  }

  /* ---------- YZenia ---------- */
  la450(tx, ty, dx, dy) {
    const c = this.c, V = COLOR.verde, VO = COLOR.verdeOscuro, N = COLOR.negro, M = COLOR.metal, G = COLOR.gris;
    // Exhosto, tubo del chasis y motor
    this.figura([[330, 318], [400, 330], [440, 405], [335, 369]], M); this.figura([[333, 352], [425, 380], [440, 405], [335, 369]], COLOR.metalSombra);
    this.figura([[277, 305], [325, 318], [336, 370], [288, 362]], N);
    this.trazoLinea("M745 290 Q690 330 665 375", G, 34);
    this.figura([[905, 415], [946, 440], [896, 628], [868, 640], [880, 540]], COLOR.oscuro);
    this.figura([[745, 315], [862, 370], [842, 472], [727, 472]], COLOR.oscuro);
    for (let i = 0; i < 6; i++) this.linea([[731 + i * 4, 358 + i * 22], [846 + i * 3, 338 + i * 22]], G, 12);
    this.curva("M622 640 Q616 560 640 520 Q665 480 730 478 Q790 462 840 478 Q884 495 887 545 L885 632 Q800 666 690 655 Z", COLOR.motor);
    this.curva("M622 640 L622 626 Q760 652 885 612 L885 632 Q800 666 690 655 Z", COLOR.oscuro);
    this.circulo(717, 567, 58, G); this.circulo(717, 567, 43, M); this.circulo(717, 567, 12, COLOR.oscuro);
    this.circulo(821, 566, 40, G); this.circulo(821, 566, 24, "#757f85");

    // Amortiguador, brazo trasero y cadena: siguen a la llanta
    this.linea([[598, 440], [598, 512]], G, 28);
    this.linea([[604, 436], [652, 456], [596, 484], [652, 502], [596, 512]], V, 11);
    c.lineCap = "round";
    this.figura([[tx - 8, ty - 34], [tx + 170, ty - 104], [590, 520], [626, 520], [626, 606], [tx + 6, ty + 30]], M);
    this.figura([[tx, ty + 8], [626, 586], [626, 606], [tx, ty + 32]], COLOR.metalSombra);
    this.circulo(tx - 20, ty, 31, M);
    c.setLineDash([12, 14]); this.linea([[tx, ty - 76], [626, 546]], "#757f85", 9); this.linea([[tx, ty + 78], [626, 616]], "#757f85", 9); c.setLineDash([]);
    this.circulo(tx, ty, 21, COLOR.oscuro); this.circulo(tx, ty, 12, M);
    this.linea([[619, 658], [687, 658]], M, 21);
    this.trazoLinea("M622 432 L815 515 Q870 540 905 520 Q946 490 934 415", "#a67849", 27); this.trazoLinea("M926 482 Q934 460 931 436", "#d9a56f", 8);

    // Horquilla: la parte de abajo sigue a la llanta
    this.linea([[942, 105], [1078, 393]], N, 44); this.linea([[934, 126], [1062, 388]], COLOR.brillo, 8);
    this.linea([[1072, 390], [dx - 92, dy - 175]], M, 28);
    this.circulo(dx, dy, 33, COLOR.oscuro);
    this.figura([[dx - 124, dy - 256], [dx - 72, dy - 268], [dx + 33, dy - 24], [dx + 18, dy + 12], [dx - 30, dy + 8]], V);
    this.figura([[dx - 88, dy - 264], [dx - 72, dy - 268], [dx + 33, dy - 24], [dx + 20, dy + 4], [dx + 16, dy - 20]], VO);
    this.circulo(dx, dy, 18, COLOR.oscuro);

    // Cola, tanque y placas
    this.curva("M32 193 Q160 235 250 240 L650 280 L645 306 L420 312 L392 333 Q180 295 32 193 Z", V);
    this.curva("M32 193 Q130 248 262 282 L408 314 L392 333 Q180 295 32 193 Z", VO);
    this.figura([[788, 188], [803, 162], [950, 185], [978, 235], [942, 255], [988, 325], [925, 432], [850, 378], [752, 350], [737, 275]], V);
    this.figura([[752, 350], [825, 363], [930, 412], [980, 322], [988, 328], [923, 437], [845, 388]], VO);
    this.figura([[792, 303], [938, 266], [985, 320], [932, 413], [850, 362]], COLOR.blanco); this.figura([[840, 322], [960, 292], [977, 314], [883, 357]], N);
    this.figura([[393, 330], [410, 313], [652, 303], [680, 411], [557, 461], [440, 405]], COLOR.sombraBlanco);
    this.figura([[393, 330], [410, 313], [638, 303], [664, 398], [540, 446], [440, 403]], COLOR.blanco); this.numero(550, 368, 88);

    // Asiento
    this.curva("M233 235 Q450 272 655 235 L883 150 L900 185 L772 272 L485 302 L257 278 Z", N); this.trazoLinea("M258 248 Q450 274 662 244", COLOR.brillo, 8);

    // Guardabarro, placa y manubrio
    this.curva("M985 318 L940 250 L1000 226 Q1240 175 1396 363 Q1250 315 1105 332 L988 332 Z", V);
    this.curva("M928 255 L941 248 L990 312 L1110 312 Q1260 295 1362 330 L1396 363 Q1250 315 1105 332 L986 332 Z", VO);
    this.figura([[963, 95], [1050, 132], [1066, 265], [1005, 284]], COLOR.sombraBlanco); this.figura([[963, 95], [1038, 127], [1053, 264], [1004, 282]], COLOR.blanco); this.numero(1016, 190, 50);
    this.linea([[945, 112], [920, 62], [893, 60]], G, 18); this.linea([[828, 106], [903, 83]], M, 9); this.linea([[815, 70], [883, 58]], N, 30);
  }

  /* ---------- El piloto: los colores y la cabeza salen de personajes.js ---------- */
  // Codo o rodilla: une dos puntos con dos huesos. lado decide hacia dónde dobla.
  doblez(a, b, h1, h2, lado) {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, d = Math.min(l, h1 + h2 - .001);
    const k = (h1 * h1 - h2 * h2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, h1 * h1 - k * k)) * lado;
    return [a[0] + dx / l * k - dy / l * h, a[1] + dy / l * k + dx / l * h];
  }

  piloto(ch, sim, dt) {
    // Se echa atrás al subir la moto y se agacha adelante cuando ya está por voltearse.
    const g = ch.a * 180 / Math.PI, eq = sim.m.equilibrio;
    // En el stoppie también se echa atrás, para hacer contrapeso.
    const meta = g < -3 ? Math.min(1, -g / 25) : g < eq ? Math.max(0, g / eq) : Math.max(0, 1 - (g - eq) / 30);
    this.inclinacion += (meta - this.inclinacion) * Math.min(1, dt * 9);
    // El jalón: al soltar el gas se agacha a coger impulso; con el clutchazo se echa atrás
    // con los brazos estirados, y ya en una rueda queda un poco colgado del manubrio.
    const arriba = sim.levantando && !sim.caido && g < eq + 12;
    const metaJalon = arriba ? (sim.desdeGolpe < .55 ? 1 : .4) : sim.delanteraEnPiso && sim.desdeSoltarGas > 0 && sim.desdeSoltarGas < sim.m.tiempoClutchazo && sim.velocidad > 2 ? -1 : 0;
    this.jalon += (metaJalon - this.jalon) * Math.min(1, dt * (arriba && sim.desdeGolpe < .55 ? 16 : 7));
    const i = this.inclinacion, j = Math.max(0, this.jalon), k = Math.max(0, -this.jalon), c = this.c;
    c.save(); c.translate(ch.x, ch.y); c.rotate(ch.a);
    // La cabeza mira al frente: gira menos que la moto.
    const { cadera: [x, y], pie, mano } = ESTILO_MOTOS[sim.m.nombre];
    const cadera = [x - .14 * i - .13 * j, y + .05 * i + .03 * j], hombro = [x + .3 - .15 * i - .25 * j + .08 * k, y + .51 + .05 * i - .03 * j - .1 * k];
    // Los brazos no se estiran más de lo que miden.
    const lx = hombro[0] - mano[0], ly = hombro[1] - mano[1], largo = Math.hypot(lx, ly);
    if (largo > .67) { hombro[0] = mano[0] + lx * .67 / largo; hombro[1] = mano[1] + ly * .67 / largo; }
    const cs = Math.cos(ch.a), sn = Math.sin(ch.a);
    this.cabezaMundo = [ch.x + hombro[0] * cs - hombro[1] * sn + .06, ch.y + hombro[0] * sn + hombro[1] * cs + .24]; // El cachete, para el beso.
    const giro = -ch.a + Math.max(-.5, Math.min(.35, (ch.a - .82) * .4));
    let abajo = pie, giroPie = 0, otra = null;
    if (this.truco > 0) { const como = { cadera, hombro, pie, mano }, est = ESTILO_MOTOS[sim.m.nombre], q = this.cualTruco === "mano" ? Trucos.colgado(this, ch, this.truco, est, como, sim) : Trucos.pose(this, ch.a, this.truco, est, como); for (const [de, a] of [[cadera, q.cadera], [hombro, q.hombro]]) [de[0], de[1]] = a; abajo = q.pie; otra = q.otra; this.cabezaMundo = [ch.x + hombro[0] * cs - hombro[1] * sn + .06, ch.y + hombro[0] * sn + hombro[1] * cs + .24]; } // Los trucos (trucos.js)
    this.giroMoto = ch.a; this.personaje.alas?.(this, hombro, cadera);
    const montada = this.copiloto && Gente.copiloto(this, this.copiloto, cadera, hombro, pie, giro);
    this.cuerpo(cadera, hombro, abajo, mano, giro, giroPie, otra);
    if (montada === 1) Gente.abrazo(this, cadera);
    c.restore();
  }

  // giroCabeza y giroPie: respecto a donde está parado el cuerpo.
  // otra: la pierna de atrás, cuando no va pegada a la de adelante (trucos.js).
  cuerpo(cadera, hombro, pie, mano, giroCabeza, giroPie, otra) {
    const c = this.c, q = this.personaje, p = this.cambio > 0 && q.ya ? { ...q, ...q.ya } : q;
    const codo = this.doblez(hombro, mano, .38, .3, -1);
    const entre = (u, v, f) => [u[0] + (v[0] - u[0]) * f, u[1] + (v[1] - u[1]) * f];
    // Una raya que cruza el hueso de u a v, en el punto f.
    const cruza = (u, v, f, medio, color, grosor) => { const [x, y] = entre(u, v, f), l = Math.hypot(v[0] - u[0], v[1] - u[1]), nx = -(v[1] - u[1]) / l * medio, ny = (v[0] - u[0]) / l * medio; c.lineCap = "butt"; c.strokeStyle = color; c.lineWidth = grosor; c.beginPath(); c.moveTo(x - nx, y - ny); c.lineTo(x + nx, y + ny); c.stroke(); };
    // Pierna, media o bota, y tenis
    const pierna = (pie, giroPie) => {
    const tobillo = [pie[0] - Math.sin(giroPie) * .08, pie[1] + Math.cos(giroPie) * .08], rodilla = this.doblez(cadera, tobillo, .52, .5, 1);
    if (p.rodilla) { this.linea([entre(cadera, rodilla, .8), rodilla, tobillo], p.rodilla, .14); this.linea([entre(rodilla, tobillo, .38), tobillo], p.pierna, .14); this.linea([cadera, entre(cadera, rodilla, .86)], p.muslo, .22); }
    else { this.linea([rodilla, tobillo], p.pierna, .19); this.linea([cadera, rodilla, entre(rodilla, tobillo, p.bota ? .04 : .95)], p.muslo, .19); }
    if (p.bota) this.linea([entre(rodilla, tobillo, .12), tobillo], p.pierna, .18);
    (p.rayasPierna || []).forEach((color, i) => cruza(rodilla, tobillo, (p.bota ? .3 : .45) + i * (p.bota ? .24 : .13), p.bota ? .09 : .07, color, .035));
    if (p.bolsillo) { const [x, y] = entre(cadera, rodilla, .62); c.save(); c.translate(x, y); c.rotate(Math.atan2(rodilla[1] - cadera[1], rodilla[0] - cadera[0])); c.fillStyle = p.bolsillo; c.fillRect(-.09, -.075, .19, .13); c.fillStyle = COLOR.negro; c.fillRect(-.075, -.085, .022, .15); c.restore(); }
    c.save(); c.translate(pie[0], pie[1]); c.rotate(giroPie);
    this.curva("M-.12 .16 L.09 .17 Q.17 .1 .26 .07 Q.3 .03 .28 -.03 L-.12 -.03 Z", p.tenis); this.curva("M-.12 -.01 L.29 -.01 L.28 -.045 L-.12 -.045 Z", p.suela);
    if (p.pata) { this.curva("M-.12 .16 L.09 .17 L.12 .14 Q0 .11 -.12 .13 Z", p.brazo); for (const x of [.17, .23]) this.linea([[x, -.02], [x - .01, .035]], p.cordones, .016); } // Los dedos del Sr. Bosch
    else if (!p.bota) { this.linea([[.05, .1], [.1, .075]], p.cordones, .018); this.linea([[.1, .125], [.15, .095]], p.cordones, .018); }
    c.restore();
    };
    if (otra && !otra.mano) pierna(otra.pie, otra.giro);
    pierna(pie, giroPie);
    const foto = p.bolso && this.foto; // Mientras toma la foto, el otro brazo sigue en el manubrio.
    if (foto) { const q = [hombro[0] + .05, hombro[1] - .03], m = [mano[0] + .02, mano[1]]; this.linea([q, this.doblez(q, m, .38, .3, -1), m], "#0f1114", .13); this.circulo(m[0], m[1], .08, "#b8815a"); }
    // Ropa de arriba. k: un punto del torso (f: de hombro a cadera; lado: positivo hacia el pecho)
    const tx = cadera[0] - hombro[0], ty = cadera[1] - hombro[1], l = Math.hypot(tx, ty), k = (f, lado) => [hombro[0] + tx * f - ty / l * lado, hombro[1] + ty * f + tx / l * lado];
    p.cola?.(this, { k, entre }); // La del Sr. Bosch
    if (p.suelta) { // El borde de la camiseta o la chaqueta vuela con el viento.
      const v = this.viento, o = Math.sin(this.tiempo * 17) * .035 * v;
      this.figura([k(.45, -.15), k(.85, -.2 - .1 * v + o), k(1.12, -.2 - .16 * v - o), k(1.12, .02)], p.suelta);
    }
    if (p.busto) { this.linea([cadera, k(.55, 0)], p.torso, .32); this.linea([k(.5, 0), hombro], p.torso, .27); const [x, y] = k(.36, .1); this.circulo(x, y, .115, p.busto); } // Silueta femenina
    else this.linea([cadera, hombro], p.torso, .33);
    this.linea([k(.2, -.075), k(.78, -.075)], p.brillo, .045);
    if (p.pecho) this.linea([k(.02, .1), k(.98, .1)], p.pecho, .11); // Camiseta debajo de la chaqueta abierta.
    (p.franjas || []).forEach((color, i) => cruza(hombro, cadera, (p.busto ? .58 : .34) + i * .1, p.busto ? .15 : .165, color, i ? .045 : .085));
    if (p.cinturon) cruza(hombro, cadera, 1.08, .16, p.cinturon, .06);
    if (p.numero) { const [x, y] = k(.74, -.02); c.save(); c.translate(x, y); c.rotate(Math.atan2(ty, tx) + Math.PI / 2); c.scale(.01, -.01); this.numero(0, 0, 17, p.numero, p.colorNumero); c.restore(); }
    if (p.broche) this.linea([k(.3, .09), k(.42, .09)], p.broche, .025);
    if (p.capota) {
      c.save(); c.translate(hombro[0], hombro[1]); c.rotate(Math.atan2(ty, tx) + Math.PI / 2 - .26);
      this.curva("M-.13 .15 Q-.24 .06 -.23 -.17 Q-.1 -.13 .09 .02 L-.01 .08 Z", p.capota); c.restore();
    }
    const enBolso = k(.9, .06);
    if (p.bolso) { // El bolsito de la cámara, cruzado.
      this.linea([k(.0, -.1), k(.45, .02), k(.86, .1)], "#5b3a1f", .035);
      c.save(); c.translate(...k(.98, .05)); c.rotate(Math.atan2(ty, tx) + Math.PI / 2 - .1); c.scale(.01, -.01);
      c.fillStyle = p.bolso; c.beginPath(); c.roundRect(-14, -10, 28, 21, 4); c.fill(); c.fillStyle = "#6f4524"; c.beginPath(); c.roundRect(-14, -10, 28, foto > .2 && foto < 2.1 ? 3 : 10, 4); c.fill(); c.fillStyle = "#e8c05a"; c.fillRect(-2.5, -2, 5, 5); c.restore();
    }
    // Las medidas de cada cabeza vienen de juego-3-partida.png. El punto (275,378) es la base del cuello.
    c.save(); c.translate(hombro[0], hombro[1]); c.rotate(giroCabeza); c.scale(1 / CABEZA_PX, -1 / CABEZA_PX); c.translate(-275, -378);
    p.cabeza(this, this.viento, this.tiempo); if (this.beso) Premios.labios(this, 262, 236, 1.5, -.35); c.restore();
    // Lo que va encima de la pinta: ruana, bombillitos o cola (pintas.js)
    const encima = () => p.encima?.(this, { k, entre, hombro, cadera, codo, mano, giro: Math.atan2(ty, tx) + Math.PI / 2 });
    // Brazo, puño y guante
    if (foto) { this.tomarFoto(foto, hombro, mano, enBolso, giroCabeza, p); encima(); return; }
    this.linea([hombro, codo, mano], p.antebrazo, p.antebrazo === p.brazo ? .14 : .11);
    if (p.antebrazo !== p.brazo) { this.linea([hombro, entre(hombro, codo, .8)], COLOR.sombraBlanco, .2); this.linea([hombro, entre(hombro, codo, .76)], p.brazo, .17); }
    else if (p.brazo === p.torso) this.linea([entre(hombro, codo, .15), codo], p.brillo, .025); // Para que el brazo no se pierda en el torso.
    cruza(codo, mano, .72, .075, p.puno, .045);
    this.circulo(mano[0], mano[1], .085, p.guante);
    if (otra?.mano) { // El otro brazo, el que va a la calle.
      const m = otra.mano, codo = this.doblez(hombro, m, .44, .4, 1);
      if (otra.roza) for (let i = 0; i < 4; i++) { const v = (this.tiempo * 3 + i / 4) % 1; this.circulo(m[0] - v * .1 * i, m[1] + v * .32, .03 + v * .05, `rgba(225,220,210,${.45 * (1 - v)})`); } // Polvito
      this.linea([hombro, codo, m], p.antebrazo, p.antebrazo === p.brazo ? .14 : .11); this.linea([hombro, entre(hombro, codo, .76)], p.brazo, .17); this.linea([entre(hombro, codo, .15), entre(hombro, codo, .7)], p.brillo, .025);
      cruza(codo, m, .72, .075, p.puno, .045); this.circulo(m[0], m[1], .08, p.guante);
    }
    encima();
  }

  // Suelta una mano, saca la cámara del bolso, dispara y la guarda.
  tomarFoto(t, hombro, manubrio, bolso, giro, p) {
    const c = this.c, s = Math.sin(giro), k = Math.cos(giro), ojo = [hombro[0] + .27 * k - .43 * s, hombro[1] + .27 * s + .43 * k];
    const ruta = [[0, manubrio], [FOTO.bolso, bolso], [FOTO.ojo, ojo], [FOTO.baja, ojo], [FOTO.guarda, bolso], [FOTO.fin, manubrio]];
    const i = Math.min(ruta.length - 2, Math.max(0, ruta.findIndex(r => r[0] > t) - 1)), [t0, a] = ruta[i], [t1, b] = ruta[i + 1], f = suave((t - t0) / (t1 - t0));
    const m = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], codo = this.doblez(hombro, m, .38, .3, -1);
    if (t > FOTO.bolso && t < FOTO.guarda) {
      c.save(); c.translate(m[0], m[1] + .03); c.rotate(giro); c.scale(.01, -.01);
      c.fillStyle = "#2b3036"; c.beginPath(); c.roundRect(-13, -12, 23, 19, 3); c.fill(); c.fillStyle = "#4a5259"; c.fillRect(-9, -15, 9, 4); c.fillStyle = "#9CC634"; c.fillRect(-13, 1, 23, 2.5);
      c.fillStyle = "#14171a"; c.fillRect(9, -9, 11, 13); c.fillStyle = "#7fb8c9"; c.fillRect(19, -8, 2.5, 11); this.circulo(-9, -8, 1.8, "#e6372e");
      const l = (t - FOTO.clic) / .28;
      if (l > 0 && l < 1) { // El flash
        c.globalAlpha = 1 - l; const g = c.createRadialGradient(24, -8, 2, 24, -8, 95); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.beginPath(); c.arc(24, -8, 95, 0, 7); c.fill();
        this.figura([...Array(16)].map((_, i) => { const a = i * Math.PI / 8, r = i % 2 ? 12 : 44; return [24 + Math.cos(a) * r, -8 + Math.sin(a) * r]; }), "#fff");
      }
      c.restore();
    }
    this.linea([hombro, codo, m], p.brazo, .14); this.linea([hombro, codo], p.brillo, .025); this.circulo(m[0], m[1], .075, p.guante);
  }

  // Queda sentado en el piso y sacude la cabeza, sin heridas.
  pilotoCaido(ch, sim) {
    if (sim.sentadoX === undefined && sim.angulo < 0) sim.haciaAdelante = true;
    // Si salió por encima del manubrio, queda adelante de la moto.
    if (sim.haciaAdelante) sim.sentadoX = Math.max(sim.sentadoX ?? 0, ch.x + 1.3);
    // Resbala junto a la moto para que nunca se salga de la pantalla.
    sim.sentadoX = Math.max(sim.sentadoX ?? ch.x - .9, ch.x - 1.9);
    const c = this.c; c.save(); c.translate(sim.sentadoX, sim.altura(sim.sentadoX));
    if (this.copiloto) { c.save(); c.translate(-.62, 0); Gente.como(this, FAN, () => this.cuerpo([0, .16], [-.05, .68], [.72, .06], [.26, .34], -.2 + .1 * Math.sin(this.tiempo * 12), .5)); c.restore(); }
    this.giroMoto = 0; this.personaje.alas?.(this, [-.06, .7], [0, .16]);
    this.cuerpo([0, .16], [-.06, .7], [.78, .06], [.28, .34], -.25 + .12 * Math.sin(this.tiempo * 14), .5);
    c.restore();
  }
}
Dibujo.trazos = {};
