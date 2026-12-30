/* CUERPO: el muñeco visto de lado, cuando va en la moto. La cabeza, los colores y la ropa de cada uno salen de personajes.js.
   Todo en metros, con la "y" hacia arriba. Es solo dibujo: la física no se toca desde aquí. */

const TORSO = "M-8 -13 Q-17 -8 -18.5 10 Q-19 34 -16 64 Q0 69 15.5 63 Q15 46 17 26 Q18 6 10 -10 Q1 -16 -8 -13 Z";
const TORSO_MUJER = "M-7 -12 Q-15 -7 -15 10 Q-15 30 -12 42 Q-14 54 -16 64 Q0 69 14.5 63 Q11.5 50 12 42 Q19 36 20 24 Q19 8 9 -9 Q1 -15 -7 -12 Z";

const Cuerpo = {
  // El mismo color, más oscuro. Se calcula una sola vez.
  tonos: {},
  oscuro(color, f = .8) { return this.tonos[color + f] ??= color[0] === "#" ? `rgb(${[1, 3, 5].map(i => Math.round(parseInt(color.slice(i, i + 2), 16) * f))})` : color; },
  entre: (u, v, f) => [u[0] + (v[0] - u[0]) * f, u[1] + (v[1] - u[1]) * f],
  // Un hueso con carne: de a hasta b, más grueso en una punta que en la otra.
  hueso(d, a, b, ra, rb, color) {
    const c = d.c, g = Math.atan2(b[1] - a[1], b[0] - a[0]), m = Math.PI / 2;
    c.fillStyle = color; c.beginPath(); c.arc(a[0], a[1], ra, g + m, g + 3 * m); c.arc(b[0], b[1], rb, g - m, g + m); c.closePath(); c.fill();
  },
  // Una raya que cruza el hueso de u a v, en el punto f.
  cruza(d, u, v, f, medio, color, grosor) {
    const c = d.c, [x, y] = this.entre(u, v, f), l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, nx = -(v[1] - u[1]) / l * medio, ny = (v[0] - u[0]) / l * medio;
    c.lineCap = "butt"; c.strokeStyle = color; c.lineWidth = grosor; c.beginPath(); c.moveTo(x - nx, y - ny); c.lineTo(x + nx, y + ny); c.stroke();
  },

  /* ---------- Pierna y zapato ---------- */
  pierna(d, p, cadera, pie, giro) {
    const c = d.c, { entre } = this, tobillo = [pie[0] - Math.sin(giro) * .08, pie[1] + Math.cos(giro) * .08], rodilla = d.doblez(cadera, tobillo, .52, .5, 1), M = this.oscuro(p.muslo, .72);
    if (p.rodilla) { // Pantaloneta: se ve la rodilla, y abajo la media.
      this.hueso(d, rodilla, tobillo, .078, .056, p.rodilla); this.hueso(d, entre(rodilla, tobillo, .42), tobillo, .072, .062, p.pierna);
      this.hueso(d, cadera, entre(cadera, rodilla, .8), .15, .118, p.muslo); this.cruza(d, cadera, rodilla, .93, .112, M, .025);
    } else {
      this.hueso(d, rodilla, tobillo, .088, .068, p.bota ? p.muslo : p.pierna); this.hueso(d, cadera, rodilla, .15, .092, p.muslo);
    }
    d.linea([entre(cadera, rodilla, .22), entre(cadera, rodilla, .5)].map(([x, y]) => [x + .02, y - .075]), M, .02); // La arruga del muslo
    if (p.costura) d.linea([cadera, entre(cadera, rodilla, .96), ...(p.bota ? [] : [rodilla, entre(rodilla, tobillo, .85)])], p.costura, .032);
    if (p.bota) {
      this.hueso(d, entre(rodilla, tobillo, .24), tobillo, .096, .08, p.pierna); this.cruza(d, rodilla, tobillo, .16, .094, this.oscuro(p.pierna, .86), .035);
      (p.rayasPierna || []).forEach((color, i) => { const f = .4 + i * .22, [x, y] = entre(rodilla, tobillo, f); this.cruza(d, rodilla, tobillo, f, .088, color, .03); if (p.hebillas) d.circulo(x + .03, y, .024, p.hebillas); });
    } else {
      (p.rayasPierna || []).forEach((color, i) => this.cruza(d, rodilla, tobillo, .52 + i * .12, .066, color, .03));
      if (p.ruedo) this.cruza(d, rodilla, tobillo, .84, .076, p.ruedo, .07);
    }
    if (p.rodillera) { // Sigue la curva de la rodilla.
      const m = entre(cadera, tobillo, .5), g = Math.atan2(rodilla[1] - m[1], rodilla[0] - m[0]);
      c.save(); c.translate(...rodilla); c.rotate(g); d.curva("M-.035 .115 Q.075 .1 .1 .045 Q.115 0 .1 -.045 Q.075 -.1 -.035 -.115 Q-.01 0 -.035 .115 Z", p.rodillera);
      d.linea([[.035, .045], [.075, .03]], p.rayaRodillera || p.muslo, .016); d.linea([[.035, -.045], [.075, -.03]], p.rayaRodillera || p.muslo, .016); c.restore();
    }
    c.save(); c.translate(pie[0], pie[1]); c.rotate(giro);
    d.curva("M-.11 .13 Q-.13 .05 -.12 -.02 L.27 -.02 Q.29 .045 .2 .072 Q.125 .095 .09 .15 Q-.01 .18 -.11 .13 Z", p.tenis); d.curva("M-.12 .035 Q-.03 .06 .02 .02 L.03 -.02 L-.12 -.02 Z", this.oscuro(p.tenis, .84));
    d.curva("M-.13 0 L.285 0 Q.295 -.045 .262 -.045 L-.11 -.045 Q-.138 -.04 -.13 0 Z", p.suela);
    if (p.pata) { d.curva("M-.12 .16 L.09 .17 L.12 .14 Q0 .11 -.12 .13 Z", p.brazo); for (const x of [.17, .23]) d.linea([[x, -.02], [x - .01, .035]], p.cordones, .016); } // Los dedos del Sr. Bosch
    else if (p.bota) d.trazoLinea("M.14 .085 Q.17 .03 .15 .0", this.oscuro(p.tenis, .8), .014);
    else { d.linea([[.06, .085], [.1, .122]], p.cordones, .017); d.linea([[.105, .062], [.145, .092]], p.cordones, .017); }
    c.restore();
  },

  /* ---------- Brazo y mano ---------- */
  mano(d, codo, m, color, z = 1) {
    const c = d.c, raya = this.oscuro(color, .7) === this.oscuro("#1b1e23", .7) || color === "#14171a" || color === "#0b0d10" ? "#434c54" : this.oscuro(color, .72);
    c.save(); c.translate(...m); c.rotate(Math.atan2(m[1] - codo[1], m[0] - codo[0])); c.scale(z, z);
    d.curva("M-.075 .055 Q0 .088 .055 .068 Q.097 .045 .092 -.018 Q.078 -.078 .012 -.082 Q-.05 -.078 -.08 -.05 Z", color);
    d.linea([[.02, -.055], [.03, -.012]], raya, .011); d.linea([[.05, -.045], [.058, -.004]], raya, .011); d.trazoLinea("M-.02 .035 Q.03 .045 .055 .02", raya, .012); c.restore();
  },
  brazo(d, p, hombro, codo, m) {
    const { entre } = this, corta = p.antebrazo !== p.brazo, borde = p.brazo === p.torso ? p.brillo : this.oscuro(p.brazo, .84);
    if (!corta) this.hueso(d, codo, m, .083, .066, borde); this.hueso(d, codo, m, .07, .054, p.antebrazo); // El borde es para que no se pierda en el torso.
    if (corta) { this.hueso(d, hombro, codo, .075, .07, p.antebrazo); this.hueso(d, hombro, entre(hombro, codo, .74), .112, .1, borde); this.hueso(d, hombro, entre(hombro, codo, .7), .098, .088, p.brazo); }
    else { this.hueso(d, hombro, codo, .108, .083, borde); this.hueso(d, codo, m, .07, .054, p.brazo); this.hueso(d, hombro, codo, .095, .07, p.brazo); }
    if (p.codera) { this.hueso(d, entre(hombro, codo, .78), codo, .078, .072, p.codera); this.hueso(d, codo, entre(codo, m, .28), .072, .068, p.codera); }
    if (p.hombrera) d.linea([entre(hombro, codo, .02), entre(hombro, codo, .55)].map(([x, y]) => [x - .035, y]), p.hombrera, .032);
    this.cruza(d, codo, m, .74, .066, p.puno, .05);
    this.mano(d, codo, m, p.guante);
  },

  /* ---------- El muñeco completo ---------- */
  // giroCabeza y giroPie: respecto a donde está parado el cuerpo.
  // otra: la pierna de atrás, cuando no va pegada a la de adelante (trucos.js).
  dibujar(d, cadera, hombro, pie, mano, giroCabeza, giroPie, otra) {
    const c = d.c, q = d.personaje, p = d.cambio > 0 && q.ya ? { ...q, ...q.ya } : q, { entre } = this, codo = d.doblez(hombro, mano, .38, .3, -1);
    const foto = p.bolso && d.foto; // Mientras toma la foto, el otro brazo sigue en el manubrio.
    // El brazo del otro lado, en sombra.
    if (!otra?.mano) {
      const h = [hombro[0] + .05, hombro[1] - .03], m = [mano[0] + .035, mano[1] + .012], k = d.doblez(h, m, .38, .3, -1), t = color => this.oscuro(color, .66);
      this.hueso(d, h, k, .085, .066, t(p.brazo)); this.hueso(d, k, m, .066, .052, t(p.antebrazo)); this.mano(d, k, m, foto ? p.guante : t(p.guante), .95);
    }
    if (otra && !otra.mano) this.pierna(d, p, cadera, otra.pie, otra.giro);
    this.pierna(d, p, cadera, pie, giroPie);

    // Ropa de arriba. k: un punto del torso (f: de hombro a cadera; lado: positivo hacia el pecho)
    const tx = cadera[0] - hombro[0], ty = cadera[1] - hombro[1], l = Math.hypot(tx, ty) || 1, k = (f, lado) => [hombro[0] + tx * f - ty / l * lado, hombro[1] + ty * f + tx / l * lado], giro = Math.atan2(ty, tx) + Math.PI / 2;
    p.cola?.(d, { k, entre }); // La del Sr. Bosch
    if (p.suelta) { // El borde de la camiseta o la chaqueta vuela con el viento.
      const v = d.viento, o = Math.sin(d.tiempo * 17) * .035 * v;
      d.figura([k(.45, -.15), k(.85, -.19 - .1 * v + o), k(1.12, -.18 - .16 * v - o), k(1.1, .02)], this.oscuro(p.suelta, .86));
    }
    // Las medidas del torso: centímetros, (0,0) en el hombro, la "y" baja hasta la cadera (59) y la "x" va hacia el pecho.
    c.save(); c.transform(-ty / l / 100, tx / l / 100, tx / 59, ty / 59, hombro[0], hombro[1]);
    const forma = d.trazo(p.busto ? TORSO_MUJER : TORSO); c.fillStyle = p.torso; c.fill(forma);
    c.save(); c.clip(forma);
    if (p.pecho) { d.curva("M6 -18 Q13 6 9 72 L26 72 L26 -18 Z", p.pecho); d.trazoLinea("M6 -14 Q13 8 9 70", p.brillo, 2); } // Camiseta debajo de la chaqueta abierta.
    if (p.prenda) p.prenda(d, p); else (p.franjas || []).forEach((color, i) => d.linea([[-24, 21 + i * 6], [24, 21 + i * 6]], color, i ? 3 : 5));
    d.curva("M-24 -18 L-9 -18 Q-15 14 -10 72 L-24 72 Z", "rgba(10,14,20,.15)"); // La sombra de la espalda
    if (p.cinturon) d.trazoLinea("M-22 62 Q0 67 22 61", p.cinturon, 7); else d.trazoLinea("M-22 63 Q0 68 22 62", this.oscuro(p.torso, .84), 3);
    c.restore();
    if (p.numero) d.numero(p.busto ? -2 : -3, 47, 16, p.numero, p.colorNumero);
    if (p.capota) { d.curva("M8 -10 Q-4 -17 -16 -13 Q-29 -5 -25 11 Q-16 15 -6 6 Q4 1 11 -3 Z", p.capota); d.trazoLinea("M4 -7 Q-9 -8 -19 5", this.oscuro(p.capota, .7), 2.5); }
    c.restore();
    const enBolso = k(.9, .06);
    if (p.bolso) { // El bolsito de la cámara, cruzado.
      d.linea([k(.0, -.1), k(.45, .02), k(.86, .1)], "#5b3a1f", .03);
      c.save(); c.translate(...k(.98, .05)); c.rotate(giro - .1); c.scale(.01, -.01);
      c.fillStyle = p.bolso; c.beginPath(); c.roundRect(-14, -10, 28, 21, 4); c.fill(); c.fillStyle = "#6f4524"; c.beginPath(); c.roundRect(-14, -10, 28, foto > .2 && foto < 2.1 ? 3 : 10, 4); c.fill(); c.fillStyle = "#e8c05a"; c.fillRect(-2.5, -2, 5, 5); c.restore();
    }

    // La cabeza. El punto (266,354) del dibujo cae en el hombro.
    c.save(); c.translate(hombro[0], hombro[1]); c.rotate(giroCabeza); c.scale(1 / CABEZA_PX, -1 / CABEZA_PX); c.translate(-266, -354);
    p.cabeza(d, d.viento, d.tiempo); if (d.beso) Premios.labios(d, 262, 236, 1.5, -.35); c.restore();
    if (p.cuello && !(d.cambio > 0)) { c.save(); c.transform(-ty / l / 100, tx / l / 100, tx / 59, ty / 59, hombro[0], hombro[1]); d.curva("M-13 -11 Q-2 -3 11 -8 L13 -2 Q0 5 -15 -4 Z", p.cuello); c.restore(); }

    // Lo que va encima de la pinta: ruana, bombillitos o cola (pintas.js)
    const encima = () => p.encima?.(d, { k, entre, hombro, cadera, codo, mano, giro });
    if (foto) { d.tomarFoto(foto, hombro, mano, enBolso, giroCabeza, p); encima(); return; }
    this.brazo(d, p, hombro, codo, mano);
    if (otra?.mano) { // El otro brazo, el que va a la calle.
      const m = otra.mano; if (otra.roza) for (let i = 0; i < 4; i++) { const v = (d.tiempo * 3 + i / 4) % 1; d.circulo(m[0] - v * .1 * i, m[1] + v * .32, .03 + v * .05, `rgba(225,220,210,${.45 * (1 - v)})`); } // Polvito
      this.brazo(d, p, hombro, d.doblez(hombro, m, .44, .4, 1), m);
    }
    encima();
  }
};
