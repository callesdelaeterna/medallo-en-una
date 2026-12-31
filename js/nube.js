/* NUBE: la cuenta de cada jugador, con Firebase (proyecto "medallo-en-una"). Se entra con Google y es opcional.
   - jugadores/{id}: todo lo del jugador (récords, monedas, compras). Solo lo lee y lo cambia su dueño.
   - tabla/{id}: el apodo y la mejor partida, para el Top 100. Lo ve todo el mundo.
   - endos/{id}: el apodo y el endo más largo, para la otra lista del Top 100. También lo ve todo el mundo.
   - ruedas/{id}: el apodo y la rueda más larga, en segundos, para la tercera lista. También lo ve todo el mundo.
   - sinbajar/{id}: el apodo y lo más lejos en Sin Bajarla, en metros, para la cuarta lista. También lo ve todo el mundo.
   El juego sigue guardando en el celular como siempre; esto sube una copia y la baja en los otros celulares.
   Los datos de NUBE no son una contraseña: siempre quedan a la vista. Lo que protege son las reglas (referencias/firestore.rules). */
const NUBE = {
  apiKey: "AIzaSyBDdxwu0MXl25qblwVyiBWHGxPqKUg4d7M", authDomain: "medallo-en-una.firebaseapp.com", projectId: "medallo-en-una",
  storageBucket: "medallo-en-una.firebasestorage.app", messagingSenderId: "535123742739", appId: "1:535123742739:web:19f0344d7d8de857702fe6"
};
const FIREBASE = "https://www.gstatic.com/firebasejs/12.12.0/firebase-";

/* ---------- Qué se guarda en la cuenta ---------- */
const DEL_JUGADOR = ["monedero", "compradas", "compras", "lujos", "lujosPuestos", "puestas", "pintasPuestas", "mejoras", "equipo", "liberada", "liberadas", "escapes", "mejorPolicias", "regalos", "regalo", "misiones", "gafas", "placaTexto", "moto", "personaje", "registro", "mejor", "mejorEndo", "mejorRueda", "sinBajarla", "mejorSinBajar", "mejorVida", "hecho", "vistos", "partidas", "apodo", "regaloCuenta"]; // regaloCuenta: ya cobró las monedas de bienvenida.
const esDelJugador = k => DEL_JUGADOR.includes(k) || k.startsWith("record-");
const Progreso = {
  leer() { const p = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (esDelJugador(k)) { const v = leer(k, null); if (v !== null) p[k] = v; } } return p; },
  poner(p) { for (const k in p) if (esDelJugador(k)) localStorage.setItem(k, JSON.stringify(p[k])); },
  borrar() { for (const k of Object.keys(localStorage)) if (esDelJugador(k) || k === "guardadas" || k.startsWith("sombra-")) localStorage.removeItem(k); },
  // Junta dos progresos sin perder nada: lo comprado se suma y de los números queda el mayor. En los gustos (moto, pinta...) manda "a".
  juntar(a, b) {
    const r = { ...b, ...a }, dia = q => { const [y, m, d] = String(q?.dia || "0-0-0").split("-").map(Number); return y * 400 + m * 32 + d; };
    const listas = (p = {}, q = {}) => Object.fromEntries([...new Set([...Object.keys(p), ...Object.keys(q)])].map(k => [k, [...new Set([...(p[k] || []), ...(q[k] || [])])]]));
    for (const k in r) {
      const x = a[k], y = b[k]; if (x === undefined || y === undefined) continue;
      if (k.startsWith("record-") || ["monedero", "escapes", "mejorPolicias", "mejorVida", "partidas"].includes(k)) r[k] = Math.max(x, y);
      else if (k === "regalos") r[k] = Math.min(x, y);
      else if (k === "liberada" || k === "regaloCuenta") r[k] = x || y;
      else if (["compradas", "liberadas", "equipo", "hecho", "vistos"].includes(k)) { r[k] = { ...y }; for (const q in x) r[k][q] = x[q] || y[q]; }
      else if (k === "compras" || k === "lujos") r[k] = listas(x, y);
      else if (k === "mejoras") { r[k] = {}; for (const m of new Set([...Object.keys(x), ...Object.keys(y)])) { r[k][m] = { ...y[m] }; for (const q in x[m]) r[k][m][q] = Math.max(x[m][q] || 0, y[m]?.[q] || 0); } }
      else if (k === "registro") { r[k] = { ...x, ...y }; for (const m in x) if (!y[m] || (a["record-" + m] || 0) >= (b["record-" + m] || 0)) r[k][m] = x[m]; }
      else if (k === "mejor") r[k] = x.puntos >= y.puntos ? x : y;
      else if (k === "mejorEndo" || k === "mejorSinBajar") r[k] = x.metros >= y.metros ? x : y;
      else if (k === "mejorRueda") r[k] = x.segundos >= y.segundos ? x : y;
      else if (k === "sinBajarla") { r[k] = { ...y }; for (const m in x) if (!(y[m]?.m >= x[m].m)) r[k][m] = x[m]; }
      else if (k === "regalo") r[k] = dia(x) >= dia(y) ? x : y;
      else if (k === "misiones") {
        if (dia(x) !== dia(y)) r[k] = dia(x) > dia(y) ? x : y;
        else { const van = { ...y.van }; for (const q in x.van) van[q] = Math.max(x.van[q], van[q] || 0); r[k] = { dia: x.dia, van, cobradas: [...new Set([...x.cobradas, ...y.cobradas])] }; }
      }
    }
    return r;
  }
};
// Compara sin importar el orden.
const iguales = (a, b) => { const o = v => v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(k => [k, o(v[k])])) : v; return JSON.stringify(o(a)) === JSON.stringify(o(b)); };

/* ---------- Lo que habla con Firebase. Solo se descarga cuando hace falta. ---------- */
// Cada lista del Top 100: dónde está en la nube y por qué número se ordena.
const LISTAS = { puntos: ["tabla", "puntos"], rueda: ["ruedas", "segundos"], endo: ["endos", "metros"], sinbajar: ["sinbajar", "metros"] };
const sinPermiso = e => { if (e?.code !== "permission-denied") throw e; };
let puente = null;
function conectar() {
  return puente ||= (async () => {
    const [app, au, fs] = await Promise.all(["app", "auth", "firestore-lite"].map(m => import(FIREBASE + m + ".js")));
    const aqui = app.initializeApp(NUBE), auth = au.getAuth(aqui), db = fs.getFirestore(aqui), google = new au.GoogleAuthProvider(), doc = (c, id) => fs.doc(db, c, id);
    auth.languageCode = "es"; google.setCustomParameters({ prompt: "select_account" }); await auth.authStateReady();
    return {
      quien: () => auth.currentUser?.uid || null,
      entrar: async () => (await au.signInWithPopup(auth, google)).user.uid,
      salir: () => au.signOut(auth),
      leer: async id => { const s = await fs.getDoc(doc("jugadores", id)); return s.exists() ? { rev: s.data().rev, datos: JSON.parse(s.data().datos) } : null; },
      // Solo guarda si nadie más guardó desde "rev". Si otro celular se adelantó, devuelve lo que hay.
      guardar: (id, rev, datos) => fs.runTransaction(db, async t => {
        const s = await t.get(doc("jugadores", id)), hay = s.exists() ? s.data().rev : 0;
        if (hay !== rev) return { otro: s.exists() ? { rev: hay, datos: JSON.parse(s.data().datos) } : { rev: 0, datos: {} } };
        t.set(doc("jugadores", id), { datos: JSON.stringify(datos), rev: hay + 1, cuando: fs.serverTimestamp() }); return { rev: hay + 1 };
      }),
      ponerTabla: (id, fila) => fs.setDoc(doc("tabla", id), { ...fila, cuando: fs.serverTimestamp() }),
      ponerEndo: (id, fila) => fs.setDoc(doc("endos", id), { ...fila, cuando: fs.serverTimestamp() }),
      ponerRueda: (id, fila) => fs.setDoc(doc("ruedas", id), { ...fila, cuando: fs.serverTimestamp() }),
      ponerSinBajar: (id, fila) => fs.setDoc(doc("sinbajar", id), { ...fila, cuando: fs.serverTimestamp() }),
      pagina: async (cuantos, ultimo, cual = "puntos") => { const s = await fs.getDocs(fs.query(fs.collection(db, LISTAS[cual][0]), fs.orderBy(LISTAS[cual][1], "desc"), ...(ultimo ? [fs.startAfter(ultimo)] : []), fs.limit(cuantos))); return { filas: s.docs.map(d => ({ id: d.id, ...d.data() })), ultimo: s.docs.at(-1) }; },
      borrarTodo: async id => { await au.reauthenticateWithPopup(auth.currentUser, google); await fs.deleteDoc(doc("tabla", id)); await fs.deleteDoc(doc("endos", id)); await fs.deleteDoc(doc("ruedas", id)).catch(sinPermiso); await fs.deleteDoc(doc("sinbajar", id)).catch(sinPermiso); await fs.deleteDoc(doc("jugadores", id)); await au.deleteUser(auth.currentUser); }
    };
  })().catch(e => { puente = null; throw e; });
}

/* ---------- La sincronización ---------- */
// "cuenta" en el celular: { id, rev: la última versión que se bajó o se subió, enviado: lo último que se puso en la tabla, sucio: falta subir }.
const Nube = {
  cuenta: leer("cuenta", null), estado: "", pendiente: null, reloj: 0, ocupada: false,
  anotar(c) { this.cuenta = c; if (c) guardar("cuenta", c); else localStorage.removeItem("cuenta"); },
  quieto: () => ["menu", "micuenta", "tabla"].includes(pantalla),
  ver(estado) { this.estado = estado; globalThis.verCuenta?.(); },

  // Al abrir el juego, si ya había entrado.
  async abrir() {
    if (!this.cuenta) return;
    try {
      const f = await conectar();
      if (f.quien() !== this.cuenta.id) return this.ver("vencida"); // Google pide volver a entrar.
      await this.bajar(f);
    } catch { this.ver("sinRed"); this.luego(60); }
  },
  async bajar(f) {
    const hay = await f.leer(this.cuenta.id);
    if (!hay) this.anotar({ ...this.cuenta, sucio: true, enviado: "", enviadoEndo: "", enviadoRueda: "", enviadoSin: "" }); // La nube está vacía: se vuelve a subir.
    if (hay && hay.rev !== this.cuenta.rev) this.recibir(hay); else if (this.cuenta.sucio) this.luego(0); else this.ver("lista");
  },
  // Llegó algo de otro celular. Se aplica solo en los menús, para no dañar una partida.
  recibir(hay) { this.pendiente = hay; this.aplicar(); },
  aplicar() {
    const hay = this.pendiente; if (!hay || !this.quieto()) return false; this.pendiente = null;
    const mio = Progreso.leer(), nuevo = this.cuenta.sucio ? Progreso.juntar(mio, hay.datos) : Progreso.juntar(hay.datos, {}), cambia = !iguales(mio, nuevo);
    if (cambia) { if (!this.cuenta.sucio) for (const k of Object.keys(mio)) if (!(k in nuevo)) localStorage.removeItem(k); Progreso.poner(nuevo); }
    this.anotar({ ...this.cuenta, rev: hay.rev, sucio: !iguales(nuevo, hay.datos) });
    if (cambia) location.reload(); else if (this.cuenta.sucio) this.luego(0); else this.ver("lista");
    return cambia;
  },

  async entrar() {
    const f = await conectar(), id = await f.entrar(), mismo = this.cuenta?.id === id, eraDeOtro = !!this.cuenta && !mismo;
    const hay = await f.leer(id);
    if (eraDeOtro) Progreso.borrar(); // Lo que había era de otra cuenta.
    if (mismo) { this.anotar({ ...this.cuenta, sucio: true }); return hay ? this.recibir(hay) : this.subir(); }
    // Primera vez en este celular: se junta lo que se jugó sin cuenta con lo que ya tenía. En los gustos manda la cuenta.
    const mio = Progreso.leer(), nuevo = hay ? Progreso.juntar(hay.datos, mio) : { ...mio }, regalo = !nuevo.regaloCuenta && AJUSTES.regaloCuenta > 0;
    if (regalo) { nuevo.monedero = (nuevo.monedero || 0) + AJUSTES.regaloCuenta; nuevo.regaloCuenta = true; } // La bienvenida, una vez por cuenta.
    this.anotar({ id, rev: hay?.rev || 0, sucio: true, enviado: "" });
    if (!iguales(mio, nuevo) || eraDeOtro) { Progreso.poner(nuevo); guardar("volverA", regalo ? "regalo" : "micuenta"); return location.reload(); }
    await this.subir();
  },

  // Algo cambió en el celular: se sube en un momentico, cuando no esté jugando.
  cambio() { if (!this.cuenta) return; if (!this.cuenta.sucio) this.anotar({ ...this.cuenta, sucio: true }); this.luego(4); },
  luego(seg) { clearTimeout(this.reloj); this.reloj = setTimeout(() => pantalla === "jugando" ? this.luego(5) : this.subir().catch(() => {}), seg * 1000); },
  async subir() {
    if (!this.cuenta || this.pendiente) return; if (this.ocupada) return this.luego(3);
    this.ocupada = true;
    try {
      const f = await conectar(); if (f.quien() !== this.cuenta.id) return this.ver("vencida");
      if (this.cuenta.sucio) {
        this.anotar({ ...this.cuenta, sucio: false });
        try { const r = await f.guardar(this.cuenta.id, this.cuenta.rev, Progreso.leer()); if (r.otro) { this.anotar({ ...this.cuenta, sucio: true }); return this.recibir(r.otro); } this.anotar({ ...this.cuenta, rev: r.rev }); }
        catch (e) { this.anotar({ ...this.cuenta, sucio: true }); throw e; }
      }
      // Si las reglas no dejan subir una fila (puntaje imposible o jugador vetado), lo demás sigue igual.
      const g = leer("mejor", null), apodo = leer("apodo", ""), fila = g?.puntos > 0 && apodo && { apodo, puntos: g.puntos, segundos: g.segundos, piloto: g.piloto, moto: g.moto }, envio = fila ? apodo + "|" + g.puntos : "";
      if (fila && envio !== this.cuenta.enviado) await f.ponerTabla(this.cuenta.id, fila).then(() => { this.anotar({ ...this.cuenta, enviado: envio }); Tabla.vencer("puntos"); }, sinPermiso);
      const n = leer("mejorEndo", null), envioEndo = n?.metros > 0 && apodo ? apodo + "|" + n.metros : "";
      if (envioEndo && envioEndo !== this.cuenta.enviadoEndo) await f.ponerEndo(this.cuenta.id, { apodo, metros: n.metros, piloto: n.piloto, moto: n.moto }).then(() => { this.anotar({ ...this.cuenta, enviadoEndo: envioEndo }); Tabla.vencer("endo"); }, sinPermiso);
      const w = Puntos.mejorRueda(), envioRueda = w && apodo ? apodo + "|" + w.segundos : "";
      if (envioRueda && envioRueda !== this.cuenta.enviadoRueda) await f.ponerRueda(this.cuenta.id, { apodo, segundos: w.segundos, piloto: w.piloto, moto: w.moto }).then(() => { this.anotar({ ...this.cuenta, enviadoRueda: envioRueda }); Tabla.vencer("rueda"); }, sinPermiso);
      const j = leer("mejorSinBajar", null), envioSin = j?.metros > 0 && apodo ? apodo + "|" + j.metros : "";
      if (envioSin && envioSin !== this.cuenta.enviadoSin) await f.ponerSinBajar(this.cuenta.id, { apodo, metros: j.metros, piloto: j.piloto, moto: j.moto }).then(() => { this.anotar({ ...this.cuenta, enviadoSin: envioSin }); Tabla.vencer("sinbajar"); }, sinPermiso);
      this.ver("lista");
    } catch (e) { this.ver("sinRed"); this.luego(60); throw e; } finally { this.ocupada = false; }
  },

  // Al salir, el celular queda limpio para otra persona. Lo suyo sigue en su cuenta.
  async salir() { if (this.cuenta.sucio) await this.subir(); if (this.cuenta.sucio || this.pendiente) throw Error("falta subir"); await (await conectar()).salir(); clearTimeout(this.reloj); this.anotar(null); Progreso.borrar(); location.reload(); },
  // Borra todo lo que hay en internet. Lo del celular se queda.
  async borrar() { clearTimeout(this.reloj); await (await conectar()).borrarTodo(this.cuenta.id); clearTimeout(this.reloj); this.anotar(null); localStorage.removeItem("apodo"); location.reload(); }
};
globalThis.alGuardar = k => { if (esDelJugador(k) && !creador) Nube.cambio(); };
document.addEventListener("visibilitychange", () => { if (document.hidden && Nube.cuenta?.sucio) Nube.subir().catch(() => {}); });
