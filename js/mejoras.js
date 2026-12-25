/* MEJORAS: lo que se le compra a cada moto para que ande mejor. Tres partes, tres niveles cada una.
   Sin mejoras, la moto queda exactamente igual a sus valores de ajustes.js.
   Aquí se cambian los precios y cuánto mejora cada nivel. */

const MEJORAS = {
  motor:      { nombre: "Motor",      que: "Corre más",             precios: [100, 250, 500] },
  llantas:    { nombre: "Llantas",    que: "Frenan y no resbalan",  precios: [80, 180, 350] },
  suspension: { nombre: "Suspensión", que: "Más fácil en una rueda", precios: [80, 180, 350] }
};
const MEJORA = {            // Lo que suma CADA nivel (.05 = 5 % más).
  velocidad: .05,           // Motor: velocidad máxima.
  arranque: .03,            // Motor: fuerza en dos llantas.
  freno: .07,               // Llantas: freno delantero.
  charco: .22,              // Llantas: cuánto menos bambolea la aguapanela.
  ayuda: .10,               // Suspensión: cuánto calma la moto cerca del equilibrio.
  zona: .06                 // Suspensión: qué tan ancha es la zona verde de ayuda.
};

const Mejoras = {
  // Devuelve [moto, ajustes] con las mejoras puestas. Las originales no se tocan:
  // lo que no cambia se lee de ellas, y así los sliders del modo creador siguen sirviendo.
  poner(m, a, n = {}) {
    const { motor = 0, llantas = 0, suspension = 0 } = n; if (!motor && !llantas && !suspension) return [m, a];
    const cambia = (base, valores) => { const o = Object.create(base); for (const [k, f] of Object.entries(valores)) Object.defineProperty(o, k, { get: () => f(base[k]) }); return o; };
    return [
      cambia(m, { velocidadMaxima: v => v * (1 + MEJORA.velocidad * motor), gasEnDos: v => v * (1 + MEJORA.arranque * motor), frenoDelantero: v => v * (1 + MEJORA.freno * llantas), zonaAyuda: v => v * (1 + MEJORA.zona * suspension) }),
      cambia(a, { resbalon: v => v * (1 - MEJORA.charco * llantas), agarreCharco: v => v + (1 - v) * MEJORA.charco * llantas, ayudaFreno: v => v * (1 + MEJORA.ayuda * suspension) })
    ];
  }
};

if (typeof module !== "undefined") module.exports = { MEJORAS, MEJORA, Mejoras };
