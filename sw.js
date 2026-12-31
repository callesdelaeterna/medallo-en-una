/* Guarda el juego en el celular para que abra sin internet.
   Con internet siempre busca primero lo más nuevo, así la app se actualiza sola.
   Si se agrega un archivo al juego, ponerlo también en esta lista. */
const CAJA = "medallo-1";
const ARCHIVOS = ["./", "index.html", "estilos.css", "manifest.webmanifest",
  "lib/planck.min.js", "lib/lexend.woff2",
  "js/casa.js", "js/intro.js", "js/ajustes.js", "js/fisica.js", "js/noche.js", "js/barrio.js", "js/sancocho.js", "js/vending.js", "js/chill.js", "js/sinbajar.js", "js/sombra.js", "js/escenario.js", "js/pinturas.js", "js/lujos.js", "js/placa.js", "js/aguila.js", "js/reptil.js", "js/poderes.js", "js/pintas.js", "js/black.js", "js/equipo.js", "js/misiones.js", "js/motos.js", "js/motos2.js", "js/motos3.js", "js/motos4.js", "js/personajes.js", "js/cuerpo.js", "js/dibujo.js", "js/premios.js", "js/gente.js", "js/parceros.js", "js/viejita.js", "js/monedas.js", "js/energia.js", "js/enemigos.js", "js/musica.js", "js/voces.js", "js/sonido.js", "js/trucos.js", "js/muertazo.js", "js/mejoras.js", "js/puntos.js", "js/llave.js", "js/juego.js", "js/guardar.js", "js/taller.js", "js/pintar.js", "js/tunear.js", "js/retos.js", "js/instalar.js", "js/nube.js", "js/tabla.js", "privacidad.html",
  "arte/gaviria.png", "arte/reptil.png", "arte/paulina.png", "arte/calles.png", "arte/mateo.png", "arte/santi.png", "arte/lina.png", "arte/bosch.png", "arte/aguila.png",
  "voces/energia.m4a", "voces/amamar.m4a", "voces/eyamamar.m4a", "voces/oye.m4a", "voces/metalla.m4a", "voces/quegonorrea.m4a", "voces/bebe.m4a", "voces/mamahuevo.m4a", "voces/quitate.m4a", "voces/ladrido.wav", "voces/ladridos.wav", "voces/aguila.wav",
  "motores/nipona.wav", "motores/candela.wav",
  "marca/logo.png", "marca/oncexpress.png", "marca/oncexpress-redondo.png", "marca/torre-180.png", "marca/torre-192.png", "marca/torre-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CAJA).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(todas => Promise.all(todas.filter(n => n.startsWith("medallo-") && n !== CAJA).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(responder(e));
});
async function responder(e) {
  const caja = await caches.open(CAJA), guardado = await caja.match(e.request, { ignoreSearch: true });
  const red = fetch(e.request.url, { cache: "no-cache" }).then(async r => { if (r.ok) await caja.put(e.request.url.split("?")[0], r.clone()); return r; });
  if (!guardado) return red;
  e.waitUntil(red.catch(() => {}));
  // Si el internet está muy lento o no hay, se usa lo guardado.
  return Promise.race([red.then(r => r.ok ? r : guardado).catch(() => guardado), new Promise(r => setTimeout(r, 2500, guardado))]);
}
