/* PERSONAJES: solo cambian el look, no la física. Para agregar uno, copia un bloque
   y pon su dibujo de cuerpo entero en arte/ con el mismo nombre del id.
   La cabeza está en las medidas de referencias/juego-3-partida.png: la cara mira a la derecha
   y la base del cuello es el punto (275,378). "viento" va de 0 a 1 según la velocidad. */

const CARA = "M196 168 L236 130 L276 120 L300 148 L344 165 L333 192 L346 210 L357 240 Q360 285 300 306 Q240 312 192 298 L206 262 L236 236 Z";
const CUELLO = "M190 296 L336 296 L346 336 L275 392 L222 332 Z";

// Lo que todas las caras tienen: cuello, cara, oreja, ojo, ceja y boca.
function caraBase(d, { piel, sombra, oreja, iris = "#2a1712", ceja, boca, sonrie }) {
  const c = d.c;
  d.curva(CUELLO, sombra); d.curva("M192 168 L236 122 L276 118 L300 148 L344 165 L333 192 L346 210 L357 240 Q360 285 300 306 Q240 312 186 298 L180 230 Z", piel);
  c.fillStyle = oreja; c.beginPath(); c.ellipse(216, 235, 18, 26, -.3, 0, 7); c.fill();
  d.circulo(280, 178, 17, "#fff"); d.circulo(286, 175, 10, iris); d.circulo(289, 171, 3, "#fff");
  d.linea([[246, 160], [270, 146], [294, 148]], ceja, 10);
  if (sonrie) { d.curva("M302 232 Q330 236 347 218 Q352 250 326 260 Q306 256 302 232 Z", "#5a2420"); d.curva("M305 233 Q330 236 347 219 L348 230 Q330 246 308 243 Z", "#fff"); }
  else d.linea([[316, 240], [345, 226]], boca, 11);
}

const PERSONAJES = [
  // Los cuatro primeros llevan nombres de pilotos de Medellín (los puso la persona). Los dibujos son inventados, no retratos.
  {
    id: "gaviria", nombre: "Gaviria", rol: "Pura clase", fondo: "#0093b5", letra: "#fff",
    torso: "#ffffff", brillo: "#dcdcdc", brazo: "#ffffff", antebrazo: "#1b1e23", guante: "#1b1e23", puno: "#9CC634", franjas: ["#9CC634"], numero: "7",
    muslo: "#1b1e23", pierna: "#1b1e23", bolsillo: "#3a434b", tenis: "#1b1e23", suela: "#ffffff", cordones: "#9CC634",
    cabeza(d, viento, t) {
      caraBase(d, { piel: "#c98d63", sombra: "#a8714a", oreja: "#b87d55", ceja: "#241510", boca: "#8c4a3a" });
      d.curva("M186 236 L206 214 Q216 262 246 262 Q286 250 312 218 Q332 206 350 210 L357 240 Q362 296 300 316 Q238 324 190 302 Z", "#241510"); // Barba cerrada
      d.curva("M308 238 Q330 240 348 226 Q344 252 324 254 Q310 252 308 238 Z", "#8c4a3a"); d.trazoLinea("M214 284 Q244 304 290 300", "#40281b", 6);
      d.curva("M190 240 Q158 226 150 176 Q146 90 226 66 Q296 54 306 110 Q306 126 296 138 Q262 118 226 140 Q206 170 210 206 Z", "#241510"); // Pelo hacia atrás
      const v = viento * 10 + Math.sin(t * 15) * 3 * viento;
      d.curva(`M206 74 Q150 80 ${132 - v} 132 Q${120 - v} 176 160 226 L196 190 Z`, "#241510");
      d.trazoLinea("M288 88 Q220 78 176 130 M292 108 Q236 100 196 150", "#4d3021", 7);
    },
  },
  {
    id: "reptil", nombre: "Reptil", rol: "Sangre fría", fondo: "#3b4248", letra: "#fff",
    torso: "#5f8a22", brillo: "#79a92b", brazo: "#5f8a22", antebrazo: "#5f8a22", guante: "#1b1e23", puno: "#9CC634", franjas: ["#79a92b", "#4a6f19", "#79a92b"], cinturon: "#1b1e23",
    muslo: "#2b3036", pierna: "#1b1e23", bota: true, rayasPierna: ["#9CC634", "#9CC634", "#9CC634"], tenis: "#1b1e23", suela: "#9CC634", cordones: "#9CC634",
    cabeza(d) {
      const c = d.c;
      d.curva(CUELLO, "#1b1e23");
      if (!this.sinGorra) for (const [x, y, g] of [[118, 214, -1.9], [106, 158, -1.45], [130, 102, -.95], [182, 62, -.45], [242, 48, 0]]) { // Cresta
        c.save(); c.translate(x, y); c.rotate(g); d.figura([[-28, 26], [0, -48], [28, 26]], "#f5a623"); d.figura([[4, 26], [0, -48], [28, 26]], "#d9861a"); c.restore();
      }
      d.curva("M104 210 Q88 60 234 52 Q332 56 350 146 L372 196 Q384 214 376 250 Q366 312 296 318 L176 314 Q112 296 104 210 Z", "#9CC634");
      d.curva("M104 210 Q112 296 176 314 L296 318 Q330 316 350 298 Q220 306 176 262 Q136 220 142 120 Q104 150 104 210 Z", "#7da428");
      for (const [x, y] of [[176, 108], [220, 88], [264, 90], [154, 150], [198, 132], [242, 126], [166, 196], [200, 176]]) d.curva(`M${x - 19} ${y} Q${x - 19} ${y + 24} ${x} ${y + 30} Q${x + 19} ${y + 24} ${x + 19} ${y} Z`, (x / 2 + y) % 4 ? "#7da428" : "#88b32d");
      d.curva("M222 152 L354 140 L376 200 Q350 226 312 222 L230 220 Z", "#1b1e23"); d.linea([[226, 184], [112, 196]], "#1b1e23", 26); // Gafas
      d.curva("M246 164 L344 154 L360 194 Q340 210 312 208 L248 206 Z", "#f5c928"); c.fillStyle = "#1b1e23"; c.beginPath(); c.ellipse(316, 182, 8, 22, .1, 0, 7); c.fill(); // Ojo de lagarto
      d.curva("M286 238 L380 228 Q382 300 308 316 L276 300 Z", "#5f8a22"); for (const y of [254, 274, 294]) d.linea([[306, y], [364, y - 5]], "#1b1e23", 8);
    },
  },
  {
    id: "paulina", nombre: "Paulina", rol: "Sin miedo", fondo: "#9cc634", letra: "#1b1e23",
    torso: "#0093B5", brillo: "#007a96", brazo: "#0093B5", antebrazo: "#0093B5", guante: "#1b1e23", puno: "#9CC634", franjas: ["#9CC634"], numero: "11", cinturon: "#1b1e23", suelta: "#ffffff",
    muslo: "#2b3036", pierna: "#2b3036", rayasPierna: ["#ffffff"], tenis: "#ffffff", suela: "#cfd3d6", cordones: "#0093B5",
    cabeza(d, viento, t) {
      // Cola de caballo: con velocidad vuela hacia atrás.
      const o = Math.sin(t * 11) * (6 + 14 * viento), x = 104 - 74 * viento, y = 330 - 150 * viento;
      d.curva(`M150 96 Q92 74 ${78 - 40 * viento} ${150 - 20 * viento} Q${64 - 60 * viento} ${240 - 90 * viento + o} ${x - 24} ${y + 30 + o} Q${x + 26} ${y + 18 + o} ${128 - 20 * viento} ${246 - 60 * viento} Q144 190 172 138 Z`, "#d9a441");
      d.trazoLinea(`M136 112 Q${96 - 30 * viento} ${160 - 10 * viento} ${x + 10} ${y - 10 + o}`, "#b57f2a", 8);
      caraBase(d, { piel: "#efc09a", sombra: "#cf9a74", oreja: "#e0ac84", iris: "#5a3a1c", ceja: "#a06f22", sonrie: true });
      d.curva("M192 246 Q146 230 136 170 Q132 82 216 60 Q292 54 304 118 Q262 118 236 152 Q224 206 206 222 Q204 238 192 246 Z", "#d9a441"); d.trazoLinea("M160 140 Q176 98 220 86", "#b57f2a", 9);
      d.linea([[262, 166], [252, 160]], "#1b0f0a", 7); d.circulo(216, 266, 8, "#e8c05a"); d.c.fillStyle = "rgba(230,110,90,.35)"; d.c.beginPath(); d.c.ellipse(284, 218, 17, 11, 0, 0, 7); d.c.fill();
      d.linea([[142, 148], [262, 96]], "#1b1e23", 24); // Gafas de cross en la frente
      d.curva("M238 70 Q282 48 318 84 Q330 112 314 132 Q278 128 250 142 Q226 110 238 70 Z", "#ffffff"); d.curva("M252 80 Q282 64 308 90 Q316 108 306 120 Q280 116 258 126 Q242 106 252 80 Z", "#0093B5"); d.linea([[272, 82], [266, 114]], "rgba(255,255,255,.5)", 9);
    },
  },
  {
    id: "calles", nombre: "Calles", rol: "Peña", fondo: "#efe6d8", letra: "#1b1e23",
    torso: "#1b1e23", brillo: "#3a434b", brazo: "#1b1e23", antebrazo: "#1b1e23", guante: "#d8a47c", puno: "#2b3036", suelta: "#1b1e23", pecho: "#ffffff", bolso: "#8a5a32",
    muslo: "#3f5876", pierna: "#3f5876", rayasPierna: [], tenis: "#635346", suela: "#ffffff", cordones: "#ffffff",
    cabeza(d) {
      caraBase(d, { piel: "#d8a47c", sombra: "#b8815a", oreja: "#c48f68", ceja: "#3a2114", sonrie: true });
      d.curva("M190 250 L208 228 Q220 268 252 266 Q276 262 300 262 Q330 268 354 250 Q352 294 300 308 Q240 314 188 300 Z", "#7d5539"); d.trazoLinea("M298 222 Q322 208 350 210", "#4a2c1c", 10); // Barba y bigote
      d.curva("M184 176 L190 232 L210 214 L232 150 Z", "#4a2c1c");
      if (this.sinGorra) d.curva("M170 214 Q136 66 236 56 Q314 60 312 140 Q250 134 226 170 Q212 206 170 214 Z", "#4a2c1c"); // Con otra cosa en la cabeza (pintas.js)
      else {
      d.curva("M160 172 Q140 66 236 52 Q314 56 316 138 Q250 128 160 172 Z", "#9CC634"); d.curva("M160 172 Q250 128 316 138 L318 154 Q250 146 166 190 Z", "#7da428"); // Gorra hacia atrás
      d.curva("M170 148 Q118 160 92 208 Q124 212 176 188 Z", "#7da428"); d.trazoLinea("M236 54 Q206 92 208 148", "#7da428", 6); d.circulo(236, 52, 9, "#7da428");
      }
      d.linea([[222, 172], [262, 164]], "#1b1e23", 10); d.curva("M256 154 L338 152 Q342 198 304 200 Q264 200 256 154 Z", "#1b1e23"); d.curva("M270 162 L292 161 L280 186 Q270 176 270 162 Z", "rgba(255,255,255,.3)");
    },
  },
  {
    id: "mateo", nombre: "Mateo", rol: "El del stunt", fondo: "#bfe6ef", letra: "#1b1e23",
    torso: "#2a2f36", brillo: "#3a434b", brazo: "#1b1e23", antebrazo: "#1b1e23", guante: "#0093B5", puno: "#ffffff",
    muslo: "#8a9197", pierna: "#8a9197", tenis: "#ffffff", suela: "#cfd3d6", cordones: "#0093B5", capota: "#3a434b",
    cabeza(d) {
      const c = d.c;
      d.curva(CUELLO, "#b87f54");
      d.curva("M118 238 L180 311 L200 292 L236 236 L196 166 Z", "#4a2c1c");
      d.curva(CARA, "#d39a70");
      d.curva("M226 276 Q290 262 326 222 L346 210 L357 240 Q360 285 300 306 Q240 312 192 298 Z", "#a87854");             // Barba corta
      d.curva("M118 240 Q70 200 84 150 Q110 62 212 57 Q286 62 277 120 Q225 124 196 168 Q160 214 118 240 Z", "#26150d");  // Pelo
      d.trazoLinea("M110 160 Q134 108 190 86", "#4a2c1c", 10);
      c.fillStyle = "#cf9366"; c.beginPath(); c.ellipse(216, 257, 20, 27, -.3, 0, 7); c.fill();
      d.circulo(277, 177, 17, "#fff"); d.circulo(283, 174, 10, "#2a1712"); d.circulo(286, 170, 3, "#fff");
      d.linea([[236, 170], [276, 141]], "#26150d", 11); d.linea([[317, 239], [342, 214]], "#7c3c2c", 9);
    },
  },
  {
    id: "santi", nombre: "Santi", rol: "El del barrio", fondo: "#0093b5", letra: "#fff",
    torso: "#ffffff", brillo: "#dcdcdc", brazo: "#ffffff", antebrazo: "#8a5636", guante: "#1b1e23", puno: "#9CC634", franjas: ["#0093B5", "#9CC634"], numero: "23", suelta: "#ffffff",
    muslo: "#1b1e23", pierna: "#ffffff", rodilla: "#8a5636", rayasPierna: ["#0093B5", "#9CC634"], tenis: "#1b1e23", suela: "#ffffff", cordones: "#9CC634",
    cabeza(d, viento, t) {
      caraBase(d, { piel: "#8a5636", sombra: "#6b3e27", oreja: "#75452b", ceja: "#170d08", sonrie: true });
      d.curva("M186 170 L190 236 L214 214 L250 140 Z", "#2a1912");
      d.trazoLinea("M300 222 Q322 206 350 208", "#170d08", 11);                                                           // Bigote
      const aire = Math.sin(t * 16) * 3 * viento;                                                                          // Crespos
      const rizos = [[150, 190], [132, 152], [150, 112], [184, 84], [224, 72], [262, 82], [286, 110], [176, 150], [214, 122], [250, 116], [170, 206]];
      for (const [x, y] of rizos) d.circulo(x - viento * 5 + aire, y, 32, "#170d08");
      for (const [x, y] of rizos.slice(0, 9)) d.trazoLinea(`M${x - 14} ${y - 4} q12 -14 26 -2`, "#40281b", 6);
      d.trazoLinea("M214 336 Q262 400 344 330", "#e8c05a", 9); d.circulo(296, 376, 11, "#e8c05a");                      // Cadena
    },
  },
  {
    id: "lina", nombre: "Ravilo", rol: "La crossera", fondo: "#635346", letra: "#fff",
    torso: "#9CC634", brillo: "#789a28", brazo: "#9CC634", antebrazo: "#9CC634", guante: "#1b1e23", puno: "#0093B5", franjas: ["#ffffff", "#0093B5"], numero: "27", cinturon: "#1b1e23", busto: "#9CC634",
    muslo: "#1b1e23", pierna: "#ffffff", bota: true, rayasPierna: ["#0093B5", "#0093B5", "#0093B5"], tenis: "#ffffff", suela: "#1b1e23", cordones: "#0093B5",
    cabeza(d, viento, t) {
      // Pelo castaño claro, largo y suelto: más velocidad, más horizontal
      const o = Math.sin(t * 10) * (7 + 16 * viento), x = 100 - 90 * viento, y = 424 - 190 * viento;
      d.curva(`M206 58 Q100 60 92 166 Q${72 - 40 * viento} ${270 - 60 * viento + o} ${x - 18} ${y - 40 + o} Q${x - 34} ${y + 8 - o} ${x} ${y + 24 + o} Q${x + 56} ${y + 12} ${x + 84} ${y - 42 + o} Q194 330 206 230 Z`, "#b07a45");
      d.trazoLinea(`M128 150 Q${104 - 30 * viento} ${270 - 60 * viento} ${x + 14} ${y - 14 + o} M160 180 Q${146 - 20 * viento} ${290 - 50 * viento} ${x + 52} ${y - 18 + o}`, "#d6a468", 9);
      caraBase(d, { piel: "#ecb893", sombra: "#cc946c", oreja: "#dba47d", iris: "#4d8a3f", ceja: "#8a5a2c", sonrie: true });
      d.curva("M190 262 Q144 250 130 176 Q124 78 218 56 Q296 54 304 124 Q262 118 238 156 Q226 204 208 222 Q206 246 190 262 Z", "#b07a45"); d.trazoLinea("M154 142 Q172 96 222 82", "#d6a468", 10);
      d.linea([[262, 166], [250, 158]], "#1b0f0a", 8); d.trazoLinea("M306 254 Q328 265 349 238", "#d9536b", 6); d.circulo(214, 268, 8, "#e8c05a");
      d.c.fillStyle = "rgba(235,100,95,.32)"; d.c.beginPath(); d.c.ellipse(286, 218, 17, 11, 0, 0, 7); d.c.fill();
    },
  },
  {
    // En honor al perro del hermano de la persona: sabueso negro con manchas blancas.
    id: "bosch", nombre: "Sr. Bosch", rol: "El sabueso", fondo: "#9cc634", letra: "#1b1e23",
    torso: "#8a5a32", brillo: "#a9713f", brazo: "#1b1e23", antebrazo: "#1b1e23", guante: "#ffffff", puno: "#ffffff", pecho: "#ffffff", cinturon: "#6f4524",
    muslo: "#3f5876", pierna: "#3f5876", tenis: "#ffffff", suela: "#cfd3d6", cordones: "#aab3b8", pata: true,
    // Ladra en vez de hablar: qué sonido de voces.js va en lugar de cada voz, y lo que dice el globo al volarse de los tombos.
    voz: { energia: "ladrido", amamar: "ladridos", eyamamar: "ladridos", quegonorrea: "ladrido" }, grito: "¡GUAU, GUAU, GUAU!",
    // Las gafitas rojas: gratis, y se ponen o se quitan con el botón de su tarjeta (Pintas.conGafas).
    gafas: "#e6372e",
    // La cola: negra con la punta blanca. La bate siempre, y más rápido con velocidad.
    cola(d, { k, entre }) {
      const o = Math.sin(d.tiempo * (9 + 9 * d.viento)) * .07, a = k(1.02, -.1), b = [a[0] - .26, a[1] + .02], f = [a[0] - .36, a[1] + .32 + o], m = entre(b, f, .5);
      d.linea([a, entre(a, b, .6), [m[0] + .03, m[1] - .06], m], "#1b1e23", .075); d.linea([m, f], "#ffffff", .06);
    },
    cabeza(d, viento, t) {
      const o = Math.sin(t * 13) * (4 + 16 * viento), v = viento;
      // Una oreja: colgada cuando está quieto, volando hacia atrás con la velocidad.
      const oreja = (x, y, color, raya) => {
        const px = x - 34 - 150 * v, py = y + 214 - 150 * v + o;
        d.curva(`M${x + 34} ${y - 26} Q${x - 46 - 20 * v} ${y - 34} ${x - 62 - 60 * v} ${y + 90 - 50 * v + o * .5} Q${px - 46} ${py - 24} ${px - 4} ${py + 8} Q${px + 46} ${py + 18} ${x + 26 - 40 * v} ${y + 118 - 40 * v + o * .5} Q${x + 44} ${y + 50} ${x + 34} ${y - 26} Z`, color);
        if (raya) d.trazoLinea(`M${x - 16} ${y + 16} Q${x - 38 - 50 * v} ${y + 84 - 44 * v + o * .5} ${px + 2} ${py - 26}`, raya, 9);
      };
      oreja(214, 112, "#0f1114");
      d.curva("M172 270 L312 280 L346 336 L275 396 L206 336 Z", "#1b1e23"); d.curva("M286 276 L330 288 L346 336 L300 374 Z", "#ffffff");                  // Cuello
      d.curva("M250 252 L384 246 Q376 306 310 314 Q262 312 250 252 Z", "#5a2420"); d.curva("M232 262 Q290 288 366 272 Q352 318 300 322 Q246 320 232 262 Z", "#dfe3e5"); // Boca y quijada
      d.curva(`M314 270 L368 262 Q${366 - 26 * v} ${316 - 6 * v + o * .4} ${352 - 62 * v} ${350 - 22 * v + o} Q${326 - 66 * v} ${368 - 22 * v + o} ${312 - 50 * v} ${340 - 14 * v + o} Q${312 - 14 * v} 306 314 270 Z`, "#f08a9b"); d.trazoLinea(`M342 272 Q${340 - 20 * v} ${306 + o * .3} ${332 - 56 * v} ${340 - 20 * v + o}`, "#d3677b", 6); // La lengua
      d.curva("M140 190 Q132 66 236 58 Q302 58 318 136 Q340 160 392 168 Q420 176 416 214 Q408 262 340 266 Q286 284 226 300 Q148 290 140 190 Z", "#1b1e23");
      d.curva("M262 62 Q306 76 318 136 Q340 160 392 168 Q420 176 416 214 Q408 262 340 266 Q284 280 254 262 Q236 226 290 196 Q300 150 262 62 Z", "#ffffff");       // La mancha blanca
      d.trazoLinea("M400 238 Q376 262 330 264 Q290 268 268 250", "#1b1e23", 8);
      d.curva("M374 166 Q382 148 408 154 Q434 162 428 186 Q420 208 400 206 Q378 198 374 166 Z", "#1b1e23"); d.trazoLinea("M390 164 Q402 158 412 164", "#6b757c", 7); // Nariz
      for (const [x, y] of [[340, 226], [358, 236], [356, 214]]) d.circulo(x, y, 5, "#b9c1c5");
      d.circulo(272, 150, 20, "#fff"); d.circulo(278, 150, 14, "#7a451c"); d.circulo(280, 150, 8, "#1b1e23"); d.circulo(283, 145, 4, "#fff"); d.curva("M246 146 Q252 122 276 124 Q294 128 298 142 Q270 132 246 146 Z", "#3a434b"); // Ojo
      d.curva("M190 314 Q262 372 348 312 L356 344 Q312 380 276 400 Q222 380 184 344 Z", "#0093B5"); d.curva(`M196 330 L${140 - 50 * v} ${352 - 20 * v + o} L${166 - 40 * v} ${378 - 20 * v + o * .6} Z`, "#007a96"); // Pañoleta
      if (Pintas.conGafas) {
        const c = d.c, r = "#e6372e", aro = (x, y, w, h) => { c.beginPath(); c.ellipse(x, y, w, h, .06, 0, 7); c.fillStyle = "#14171a"; c.fill(); c.strokeStyle = r; c.lineWidth = 11; c.stroke(); };
        aro(327, 138, 10, 25); d.linea([[240, 146], [180, 138]], r, 11); aro(276, 148, 37, 35); d.trazoLinea("M309 134 Q314 126 320 130", r, 9); d.linea([[258, 148], [272, 130]], "rgba(255,255,255,.55)", 8);
      }
      for (const [x, y] of [[222, 350], [262, 366], [306, 354]]) d.circulo(x, y, 6, "#fff");
      oreja(186, 116, "#2b3036", "#434c54");
    },
  },
  {
    // Le gustan las carreras. En una rueda se vuelve águila: js/aguila.js.
    id: "aguila", nombre: "El Águila", rol: "Pura pista", fondo: "#e0a92e", letra: "#1b1e23",
    torso: "#1b1e23", brillo: "#3a434b", brazo: "#1b1e23", antebrazo: "#1b1e23", guante: "#14171a", puno: "#e0a92e", franjas: ["#e0a92e", "#fff3cf"], numero: "50", colorNumero: "#ffffff", cinturon: "#e0a92e",
    muslo: "#1b1e23", pierna: "#23272d", bota: true, rayasPierna: ["#e0a92e", "#e0a92e"], tenis: "#23272d", suela: "#e0a92e", cordones: "#e0a92e",
    vozAguila: { energia: "aguila", amamar: "aguila", eyamamar: "aguila", quegonorrea: "aguila" }, gritoAguila: "¡KIIAAAA!",
    alas: (d, hombro, cadera) => Aguila.alas(d, hombro, cadera),
    cabeza(d, viento, t) {
      if (d.aguila > 0) return Aguila.cabeza(d, viento, t);
      const n = d.nervio || 0; // Ya casi: los ojos se le ponen de oro y le brillan.
      caraBase(d, { piel: "#cd9368", sombra: "#a8714a", oreja: "#b87d55", iris: n > 0 ? "#ffb81f" : "#7a4a14", ceja: "#15100e", boca: "#7c3c2c" });
      d.curva("M182 226 L206 214 Q214 258 246 262 Q284 254 306 226 Q330 214 352 212 L360 246 Q364 292 340 312 L300 326 Q236 326 192 304 Z", "#15100e"); d.curva("M306 240 Q330 242 348 228 Q344 250 324 252 Q312 250 306 240 Z", "#8c4a3a"); // Barba cuadrada
      d.curva("M188 236 Q160 214 152 170 Q146 74 240 58 Q306 52 316 118 Q318 134 304 146 Q276 122 236 132 Q210 160 208 214 Z", "#15100e"); d.trazoLinea("M176 122 Q196 88 246 78 M196 146 Q212 114 262 102", "#3d3431", 7); // Pelo corto
      if (n > 0) { const c = d.c, g = c.createRadialGradient(286, 175, 4, 286, 175, 64); g.addColorStop(0, "rgba(255,214,90,.95)"); g.addColorStop(1, "rgba(255,190,40,0)"); c.save(); c.globalAlpha = n * (.6 + .4 * Math.sin(t * 16)); c.fillStyle = g; c.beginPath(); c.arc(286, 175, 64, 0, 7); c.fill(); c.restore(); }
    },
  },
];
