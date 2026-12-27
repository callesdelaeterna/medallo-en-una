/* PLACA: cada quien escribe la suya y va colgada en la cola de la moto. Se compra una vez, sirve para todas las motos
   y el texto se cambia gratis las veces que quiera. Es solo apariencia. Claves: "lujos", "lujosPuestos" y "placaTexto". */

// muestra: el botón. letra: color de lo escrito. franjas: colores de arriba a abajo (si lleva).
const PLACAS = {
  amarilla: { nombre: "Amarilla", precio: 200, muestra: "#ffd21f", letra: "#1b1e23" },
  blanca:   { nombre: "Blanca",   precio: 200, muestra: "#f7f8f8", letra: "#1b1e23" },
  negra:    { nombre: "Negra",    precio: 300, muestra: "#1b1e23", letra: "#ffffff" },
  verde:    { nombre: "Verde",    precio: 300, muestra: "#9CC634", letra: "#1b1e23" },
  tricolor: { nombre: "Tricolor", precio: 500, muestra: "linear-gradient(180deg, #ffd21f 50%, #1f49b6 50% 75%, #d8262c 75%)", franjas: [["#ffd21f", .5], ["#1f49b6", .25], ["#d8262c", .25]], letra: "#ffffff", borde: true }
};
const PLACA_LETRAS = 8;      // Cuántas letras caben.
const PLACA_ANCHO = .46;     // Metros de ancho en la moto.
// De dónde cuelga en cada moto: metros atrás y arriba del eje trasero.
const PLACA_EN = {
  la450: [-.30, .66], laGigante: [-.38, .55], laCien: [-.23, .47], la175: [-.31, .45], laAutomatica: [-.29, .46], la250: [-.30, .60], la650: [-.31, .50],
  laParcera: [-.27, .46], laRana: [-.31, .55], la500: [-.21, .42], laPatrona: [-.27, .41], laLlorona: [-.33, .53], la200: [-.27, .52], la125: [-.20, .57], laSuper: [-.23, .72], la660: [-.24, .60], la700: [-.24, .56]
};

const Placa = {
  texto: "",
  // Deja solo letras, números y espacios, en mayúscula y sin tildes.
  limpiar(t) { return t.toUpperCase().replace(/[ÁÀÄÂ]/g, "A").replace(/[ÉÈËÊ]/g, "E").replace(/[ÍÌÏÎ]/g, "I").replace(/[ÓÒÖÔ]/g, "O").replace(/[ÚÙÜÛ]/g, "U").replace(/[^A-ZÑ0-9 ]/g, "").replace(/ +/g, " ").trimStart().slice(0, PLACA_LETRAS); },
  get puesta() { return PLACAS[Lujos.probando.placa ?? Lujos.puestos.placa] || null; },

  // La chapa: 100 de ancho y 54 de alto, colgada del punto (0,0), con la "y" hacia abajo.
  chapa(c, p) {
    c.save(); c.beginPath(); c.roundRect(-50, 0, 100, 54, 7); c.fillStyle = p.franjas ? "#fff" : p.muestra; c.fill();
    if (p.franjas) { c.save(); c.clip(); let y = 0; for (const [color, parte] of p.franjas) { c.fillStyle = color; c.fillRect(-50, y, 100, 54 * parte + 1); y += 54 * parte; } c.restore(); }
    c.strokeStyle = p.letra === "#ffffff" && !p.franjas ? "#e6eaec" : "#1b1e23"; c.lineWidth = 3; c.beginPath(); c.roundRect(-47, 3, 94, 48, 5); c.stroke();
    c.textAlign = "center"; c.textBaseline = "alphabetic"; c.lineJoin = "round";
    const pone = (t, y, tam, ancho, g) => { c.font = `800 ${tam}px Lexend, sans-serif`; if (p.borde) { c.strokeStyle = "#1b1e23"; c.lineWidth = g; c.strokeText(t, 0, y, ancho); } c.fillStyle = p.letra; c.fillText(t, 0, y, ancho); };
    pone(this.texto.trim() || "MEDALLO", 35, 30, 84, 6); pone("MEDALLO", 46.5, 8, 60, 2);
    for (const x of [-34, 34]) { c.fillStyle = "#8b979e"; c.beginPath(); c.arc(x, 8, 2.6, 0, 7); c.fill(); }
    c.restore();
  },
  // Se llama con las medidas del dibujo de la moto. Cuelga: al levantar la moto casi no se inclina, así se alcanza a leer.
  enMoto(d, est, m, giro) {
    const p = this.puesta; if (!p) return;
    const c = d.c, [x, y] = PLACA_EN[Object.keys(MOTOS).find(k => MOTOS[k] === m || MOTOS[k].nombre === m.nombre)], z = PLACA_ANCHO * est.px / 100;
    c.save(); c.translate(est.eje[0] + x * est.px, est.eje[1] - y * est.px); c.strokeStyle = "#1b1e23"; c.lineWidth = .045 * est.px; c.lineCap = "round"; c.beginPath(); c.moveTo(.1 * est.px, -.02 * est.px); c.lineTo(0, .03 * est.px); c.stroke();
    c.rotate(giro * .8 + .05 * d.viento * Math.sin(d.tiempo * 23)); c.scale(z, z); this.chapa(c, p); c.restore();
  },
  // En la pestaña Placa se ve también en grande, al lado de la moto.
  grande(lienzo) {
    const p = this.puesta; if (!p) return; const c = lienzo.getContext("2d"), z = lienzo.width * .2 / 100;
    c.save(); c.setTransform(z, 0, 0, z, lienzo.width * .125, lienzo.height * .3 - 27 * z); c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = 8 * z; c.fillStyle = "#000"; c.beginPath(); c.roundRect(-49, 1, 98, 52, 7); c.fill(); c.shadowColor = "transparent"; this.chapa(c, p); c.restore();
  }
};
