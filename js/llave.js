/* Comprueba un código sin tenerlo escrito: aquí solo está su huella, y de ella no se puede sacar. */
const Llave = (() => {
  const SAL = '3d8219dd9dfda2fc197f675a', HUELLA = '2027f953af9f036f44b34ca93dd7ef8e6c553aa22bfca122722e4574301726ae';
  const huella = (t) => {
    const K = [], H = [], raiz = (x, n) => ((x ** (1 / n)) % 1) * 2 ** 32 | 0; for (let n = 2; K.length < 64; n++) { let primo = true; for (let i = 2; i * i <= n; i++) if (n % i === 0) primo = false; if (primo) { if (H.length < 8) H.push(raiz(n, 2)); K.push(raiz(n, 3)); } }
    const b = [...t].map((q) => q.charCodeAt(0)), largo = b.length * 8; b.push(128); while (b.length % 64 !== 56) b.push(0); for (let i = 7; i >= 0; i--) b.push(i > 3 ? 0 : (largo >>> (i * 8)) & 255);
    const gira = (x, n) => (x >>> n) | (x << (32 - n));
    for (let o = 0; o < b.length; o += 64) {
      const w = []; for (let i = 0; i < 64; i++) w[i] = i < 16 ? (b[o + i * 4] << 24) | (b[o + i * 4 + 1] << 16) | (b[o + i * 4 + 2] << 8) | b[o + i * 4 + 3] : (w[i - 16] + w[i - 7] + (gira(w[i - 15], 7) ^ gira(w[i - 15], 18) ^ (w[i - 15] >>> 3)) + (gira(w[i - 2], 17) ^ gira(w[i - 2], 19) ^ (w[i - 2] >>> 10))) | 0;
      let [A, B, C, D, E, F, G, I] = H;
      for (let i = 0; i < 64; i++) { const x = (I + (gira(E, 6) ^ gira(E, 11) ^ gira(E, 25)) + ((E & F) ^ (~E & G)) + K[i] + w[i]) | 0, y = ((gira(A, 2) ^ gira(A, 13) ^ gira(A, 22)) + ((A & B) ^ (A & C) ^ (B & C))) | 0; I = G; G = F; F = E; E = (D + x) | 0; D = C; C = B; B = A; A = (x + y) | 0; }
      [A, B, C, D, E, F, G, I].forEach((v, i) => { H[i] = (H[i] + v) | 0; });
    }
    return H.map((v) => (v >>> 0).toString(16).padStart(8, '0')).join('');
  };
  const vale = v => typeof v === "string" && huella(v) === HUELLA;
  // Lo que se guarda si el código es el bueno; null si no.
  async function prueba(t) {
    const k = t.toUpperCase().replace(/[^A-Z0-9]/g, ''), e = new TextEncoder(); if (!k || !globalThis.crypto?.subtle) return null;
    const p = await crypto.subtle.importKey('raw', e.encode(k), 'PBKDF2', false, ['deriveBits']), b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: e.encode(SAL), iterations: 300000 }, p, 256);
    const v = [...new Uint8Array(b)].map((q) => q.toString(16).padStart(2, '0')).join(''); return vale(v) ? v : null;
  }
  return { vale, prueba };
})();
