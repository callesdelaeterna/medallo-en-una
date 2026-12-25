/* INSTALAR: guarda el juego para usarlo sin internet y explica cómo ponerlo en la pantalla de inicio.
   El botón sale en el menú después de la tercera partida, si no está instalado ya. */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});

const instalado = () => navigator.standalone === true || matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches;
const APARATO = (() => {
  const u = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1);
  // Dentro de Instagram, Facebook, TikTok o YouTube no se puede instalar.
  if (/Instagram|FBAN|FBAV|musical_ly|TikTok|YouTube/i.test(u)) return ios ? "redIos" : "redAndroid";
  return ios ? "ios" : /Android/.test(u) ? "android" : "pc";
})();
const PASOS = {
  ios: ["Tocá <b>Compartir</b>, el cuadrito con la flecha pa' arriba. Si no lo ves, está en los tres puntitos.", "Bajá y tocá <b>Agregar a inicio</b>.", "Tocá <b>Agregar</b>. ¡Y a rodar!"],
  android: ["Tocá los <b>tres puntitos</b> del navegador.", "Tocá <b>Instalar</b> o <b>Agregar a pantalla principal</b>.", "Confirmá. ¡Y a rodar!"],
  pc: ["Abrí el <b>menú del navegador</b>.", "Buscá <b>Instalar</b> esta página como app.", "Confirmá. ¡Y a rodar!"],
  redIos: ["Tocá los <b>tres puntitos</b> de esta pantalla.", "Tocá <b>Abrir en el navegador</b>.", "Ya en Safari, volvé a tocar <b>Instalar</b>."],
  redAndroid: ["Tocá los <b>tres puntitos</b> de esta pantalla.", "Tocá <b>Abrir en el navegador</b>.", "Ya en Chrome, volvé a tocar <b>Instalar</b>."]
};
let avisoInstalar = null; // Android y Chrome dejan instalar con un solo toque.
addEventListener("beforeinstallprompt", e => { e.preventDefault(); avisoInstalar = e; });
addEventListener("appinstalled", () => { avisoInstalar = null; verInstalar(); });

// Los que ya tenían récord antes de este cambio cuentan como si hubieran jugado tres veces.
let partidas = leer("partidas", IDS.some(id => leer("record-" + id, 0) > 0) || leer("record", 0) > 0 ? 3 : 0);
function verInstalar() { $("btnInstalar").hidden = partidas < 3 || instalado(); }
function contarPartida() { guardar("partidas", ++partidas); verInstalar(); }

$("btnInstalar").onclick = async () => {
  if (avisoInstalar) {
    const a = avisoInstalar; avisoInstalar = null;
    try { a.prompt(); await a.userChoice; return; } catch {}
  }
  $("pasos").innerHTML = PASOS[APARATO].map(p => `<li>${p}</li>`).join("");
  mostrar("instalar");
};
$("btnYa").onclick = alMenu;
verInstalar();
