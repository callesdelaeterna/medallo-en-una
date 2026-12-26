/* VENDING: las máquinas de snacks y café de OncExpress, la empresa del cuñado de la persona (un guiño que ella pidió).
   Hay un local en la cuadra del sancocho y una máquina suelta al lado del mural. Es solo fondo.
   Los logos son los reales (marca/oncexpress*.png): no redibujarlos, no cambiarles el color ni deformarlos. */
const Vending = {
  AZUL: "#0a2542", HONDO: "#051930", ORO: "#dd9f31", CLARO: "#dce5f1",
  redondo: new Image(), largo: new Image(),
  cargar(listo) { for (const [img, src] of [[this.redondo, "marca/oncexpress-redondo.png"], [this.largo, "marca/oncexpress.png"]]) { img.onload = listo; img.src = src; } },

  // (x, y): la esquina de abajo a la izquierda. Mide 92 x 164. cafe: true = la del café. brilla: de noche se ve prendida.
  maquina(c, x, y, cafe, brilla) {
    const { AZUL, HONDO, ORO, CLARO, redondo } = this, r = (a, b, w, h, color, q = 0) => { c.fillStyle = color; c.beginPath(); c.roundRect(a, b, w, h, q); c.fill(); };
    c.save(); c.translate(x, y - 164);
    if (brilla) { c.save(); c.shadowColor = "#ffd36b"; c.shadowBlur = 30; r(0, 0, 92, 158, AZUL, 9); c.restore(); }
    r(6, 154, 14, 10, "#14171a"); r(72, 154, 14, 10, "#14171a"); r(0, 0, 92, 158, AZUL, 9); r(84, 8, 8, 142, HONDO, 4);
    if (cafe) {
      if (redondo.naturalWidth) c.drawImage(redondo, 10, 7, 72, 72);
      for (let i = 0; i < 3; i++) r(17 + i * 21, 84, 16, 7, i % 2 ? "#fff" : ORO, 3); // Botones
      r(14, 97, 64, 52, HONDO, 6);
      if (brilla) r(14, 97, 64, 52, "rgba(255,211,107,.28)", 6);
      c.fillStyle = "#fff"; c.beginPath(); c.moveTo(33, 119); c.lineTo(59, 119); c.lineTo(55, 146); c.lineTo(37, 146); c.fill(); r(30, 115, 32, 6, "#fff", 3); r(35, 127, 22, 8, ORO); // El vaso
      c.strokeStyle = ORO; c.lineWidth = 3; c.lineCap = "round"; for (const a of [41, 51]) { c.beginPath(); c.moveTo(a, 111); c.quadraticCurveTo(a - 4, 107, a, 104); c.quadraticCurveTo(a + 3, 102, a, 100); c.stroke(); }
    } else {
      r(8, 8, 56, 96, brilla ? "#fff6d8" : CLARO, 5);
      const cosas = ["#d8322b", ORO, "#0093B5", "#9CC634", "#ff8a1f", AZUL];
      for (let f = 0; f < 4; f++) { for (let i = 0; i < 4; i++) { const color = cosas[(f * 5 + i * 2 + f) % 6]; if (f % 2) { r(12 + i * 12.6, 14 + f * 23, 9, 15, color, 3); r(14 + i * 12.6, 12 + f * 23, 5, 3, "#fff"); } else { r(11.5 + i * 12.6, 13 + f * 23, 10, 16, color, 1.5); r(13.5 + i * 12.6, 18 + f * 23, 6, 4, "rgba(255,255,255,.75)"); } } r(8, 29.5 + f * 23, 56, 2.5, AZUL); }
      r(69, 12, 14, 26, ORO, 3); r(70, 45, 12, 4, "#fff", 2); for (let i = 0; i < 6; i++) r(70 + i % 2 * 7, 54 + (i >> 1) * 7, 5, 5, CLARO, 1);
      r(8, 112, 34, 36, HONDO, 5); r(11, 116, 28, 4, "#33507a", 2);
      if (redondo.naturalWidth) c.drawImage(redondo, 45, 110, 38, 38);
    }
    c.restore();
  },

  // El local: letrero con el logo completo y las dos máquinas debajo. Ocupa 236 de ancho y 244 de alto.
  local(c, x, y, noche) {
    const r = (a, b, w, h, color, q = 0) => { c.fillStyle = color; c.beginPath(); c.roundRect(a, b, w, h, q); c.fill(); };
    if (noche) { const g = c.createLinearGradient(0, y - 176, 0, y); g.addColorStop(0, "#d9a54a"); g.addColorStop(1, "#5a3a22"); r(x, y - 244, 236, 244, "#1c2440"); c.fillStyle = g; c.fillRect(x + 8, y - 178, 220, 178); }
    else { r(x, y - 244, 236, 244, "#e8dfd0"); r(x + 8, y - 178, 220, 178, "#cdbfa8"); r(x + 8, y - 178, 220, 12, "rgba(40,15,5,.18)"); }
    r(x - 5, y - 246, 246, 12, this.ORO);
    const cartel = Noche.caja(x + 8, y - 228, 220, 48, 7); c.fillStyle = "#fff"; c.fill(cartel); if (noche) Noche.tubo(c, cartel, NEON.amarillo, 3);
    if (this.largo.naturalWidth) { const w = 206, h = w * this.largo.naturalHeight / this.largo.naturalWidth; c.drawImage(this.largo, x + 118 - w / 2, y - 204 - h / 2, w, h); }
    this.maquina(c, x + 20, y, false, noche); this.maquina(c, x + 124, y, true, noche);
  }
};
