/* CASA: el juego solo arranca en su página oficial. Va de primero en index.html.
   Si alguien copia el juego a otra página, la copia manda a la gente al juego de verdad. Y si lo meten dentro de otra página, muestra un botón para abrirlo aparte.
   Frena la copia fácil; alguien que sepa programar puede quitar esto. Si el juego cambia de dirección, hay que ponerla en CASAS. */
(() => {
  const OFICIAL = "https://callesdelaeterna.github.io/medallo-en-una/", CASAS = ["callesdelaeterna.github.io", "localhost", "127.0.0.1", ""]; // "" es abrirlo como archivo en el PC.
  const aqui = location.hostname, enCasa = CASAS.includes(aqui) || /^(192\.168|10|172\.(1[6-9]|2\d|3[01]))\.[\d.]+$/.test(aqui); // Los números son el wifi de la casa, para ensayar en el celular.
  if (enCasa && top === self) return;
  window.stop();
  if (!enCasa && top === self) return location.replace(OFICIAL);
  const a = document.createElement("a"), cuerpo = document.body || document.documentElement.appendChild(document.createElement("body"));
  a.href = OFICIAL; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Jugá Medallo en una rueda aquí";
  cuerpo.style.cssText = "margin:0;height:100vh;display:grid;place-items:center;background:#1b1e23"; a.style.cssText = "padding:18px 28px;border-radius:30px;background:#9CC634;color:#1b1e23;font:700 20px sans-serif;text-decoration:none;text-align:center";
  cuerpo.replaceChildren(a);
})();
