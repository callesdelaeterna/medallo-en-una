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
    id: "lina", nombre: "Lina", rol: "La crossera", fondo: "#635346", letra: "#fff",
    torso: "#9CC634", brillo: "#789a28", brazo: "#9CC634", antebrazo: "#9CC634", guante: "#1b1e23", puno: "#0093B5", franjas: ["#ffffff", "#0093B5"], numero: "27", cinturon: "#1b1e23",
    muslo: "#1b1e23", pierna: "#ffffff", bota: true, rayasPierna: ["#0093B5", "#0093B5", "#0093B5"], tenis: "#ffffff", suela: "#1b1e23", cordones: "#0093B5",
    cabeza(d, viento, t) {
      // Trenza larga: más velocidad, más horizontal
      let x = 150, y = 262, a = 1.75 + viento * 1.15;
      for (let i = 0; i < 7; i++) {
        const g = a + Math.sin(t * 9 - i * .8) * (.08 + .16 * viento), c = d.c;
        c.save(); c.translate(x, y); c.rotate(g); d.curva("M-8 -24 Q28 -34 46 0 Q28 34 -8 24 Q8 0 -8 -24 Z", i === 6 ? "#0093B5" : "#5a2f1c"); if (i < 6) d.trazoLinea("M4 -12 L24 0 L4 12", "#7d4a2b", 6); c.restore();
        x += Math.cos(g) * 36; y += Math.sin(g) * 36;
      }
      d.circulo(x, y, 14, "#5a2f1c");
      caraBase(d, { piel: "#dfa983", sombra: "#c08760", oreja: "#c98f68", iris: "#4d7a35", ceja: "#4a2413", sonrie: true });
      d.curva("M150 286 Q86 230 92 160 Q112 62 212 58 Q292 66 296 128 Q256 128 232 168 Q222 214 198 226 Q190 270 150 286 Z", "#5a2f1c");
      d.trazoLinea("M118 150 Q140 98 204 86", "#7d4a2b", 10); d.linea([[262, 166], [252, 160]], "#1b0f0a", 7);
      for (const [px, py] of [[290, 206], [303, 212], [313, 202]]) d.circulo(px, py, 3.5, "#b9764d");                     // Pecas
    },
  },
  {
    id: "marina", nombre: "Marina", rol: "La streetwear", fondo: "#9cc634", letra: "#1b1e23",
    torso: "#635346", brillo: "#4b3f36", brazo: "#635346", antebrazo: "#635346", guante: "#1b1e23", puno: "#9CC634", cinturon: "#40372f", broche: "#e8c05a", suelta: "#635346",
    muslo: "#3b4248", pierna: "#3b4248", bolsillo: "#4d565e", tenis: "#ffffff", suela: "#cfd3d6", cordones: "#9CC634",
    cabeza(d, viento, t) {
      const aire = Math.sin(t * 13) * 4 * viento - viento * 12;                                                            // Afro
      for (const [x, y, r] of [[150, 300, 44], [112, 256, 50], [96, 196, 54], [116, 134, 56], [168, 86, 56], [232, 70, 54], [160, 180, 90]]) d.circulo(x + aire * (r < 60 ? 1 : .3), y, r, "#1f130e");
      caraBase(d, { piel: "#7a4a30", sombra: "#5c3320", oreja: "#6a3d27", ceja: "#170d08", boca: "#a8403c" });
      for (const [x, y, r] of [[198, 118, 42], [246, 92, 40], [282, 108, 26], [180, 176, 34], [172, 232, 30]]) d.circulo(x, y, r, "#1f130e");
      for (const [x, y] of [[108, 130], [164, 76], [230, 66], [92, 196], [196, 116], [118, 254]]) d.trazoLinea(`M${x - 12} ${y + 8} q-2 -20 14 -20 q14 4 6 20`, "#4d3021", 6);
      d.linea([[264, 166], [254, 160]], "#1b0f0a", 7);
      const c = d.c; c.save(); c.translate(214, 262); c.rotate(Math.sin(t * 7) * .15 + viento * .5); c.strokeStyle = "#e8c05a"; c.lineWidth = 9; c.beginPath(); c.arc(0, 26, 24, 0, 7); c.stroke(); c.restore(); // Candonga
    },
  },
];
