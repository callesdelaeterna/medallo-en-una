/* ============================================================
   AJUSTES: aquí se cambia cómo se SIENTE el juego.
   Cambia un número, guarda el archivo y recarga la página.
   Medidas: metros, kilos y segundos. Fuerzas de giro en Nm.
   ============================================================ */

const AJUSTES = {
  // --- MUNDO ---
  gravedad: 7.8,          // Más alto = todo cae más rápido y pesa más. (La real es 9.8)
  agarre: 1.3,            // Agarre de las llantas. Más bajo = patina.

  // --- LOMAS ---
  lomasDesde: 80,         // Metros planos antes de la primera loma.
  lomaAlta: 2.6,          // Altura de las lomas más grandes, en metros. 0 = todo plano.

  // --- POLICÍAS ACOSTADOS (reductores de velocidad) ---
  reductorAlto: 0.08,     // Altura en metros. Más alto = desestabiliza más. 0 = sin reductores.
  reductorLargo: 2.4,     // Metros de largo. Más corto = golpe más seco.

  // --- EL RITMO DE LOS EVENTOS (enemigos, viejita, domiciliario y monedas) ---
  descansoMin: 10,        // Segundos libres entre un evento y otro: lo mínimo...
  descansoMax: 14,        // ...y lo máximo. Más alto = partida más tranquila.
  primerEnemigo: 10,      // Segundos andando antes del primer evento.

  apuraDesde: 100,        // Segundos seguidos en una rueda desde los que los eventos empiezan a salir más seguido...
  apuraHasta: 250,        // ...y donde ya no se apuran más.
  apuraCuanto: 0.2,       // Cuánto menos descanso hay al final: 0.2 = 20% menos. 0 = siempre igual.

  // --- MONEDAS ---
  monedas: 14,            // Cuántas salen en cada grupo. 0 = no salen. En una rueda valen doble.

  regaloCuenta: 200,      // Monedas de regalo al crear la cuenta, una sola vez. 0 = sin regalo.

  // --- ENERGIZANTES Y TURBO ---
  energiaMin: 20,         // Segundos entre un vendedor y otro: lo mínimo...
  energiaMax: 26,         // ...y lo máximo (más los 2 o 3 que se demora en llegar al semáforo). 0 = no salen.
  energiaAviso: 2.8,      // Segundos antes de llegar en que se avisa. Más alto = más tiempo pa' levantarla.
  turboDura: 2.5,         // Segundos que dura el turbo de cada lata.
  turboFuerza: 1.1,       // Qué tan duro empuja. Más alto = más patada.
  turboTope: 1.3,         // Hasta dónde sube la velocidad máxima: 1.3 = 30% más.

  // --- LOS TOMBOS (helicóptero y patrulla) ---
  enemigos: 1,            // 1 = salen, 0 = no salen.
  patrullaDura: 8,        // Segundos que te persigue la patrulla.
  patrullaPaciencia: 1.8, // Segundos con la rueda abajo antes de que te agarren. Más bajo = más difícil.
  ladronDura: 10,         // Segundos que te persigue el ladrón.
  ladronPaciencia: 1,     // Segundos con la rueda abajo antes de que te robe la moto.
  ladronJalon: 5,         // Fuerza del jalón con el lazo. Más alto = más duro, 0 = no jala.
  botellaGolpe: 3,        // Cuánto baja la rueda un botellazo de Don Botella. Más alto = más duro.
  enemigoInicial: 0,      // Cuál enemigo sale primero: 0 se turnan entre partidas, 1 helicóptero, 2 Don Botella, 3 tombos, 4 El Uñas.
  domiciliario: 1,        // 1 = pasa el domiciliario, 0 = no pasa.

  // --- LA VIEJITA que cruza la calle ---
  viejita: 1,             // 1 = sale, 0 = no sale.
  viejitaAviso: 2.4,      // Segundos antes de llegar en que se avisa. Más bajo = más difícil.
  viejitaFreno: 0.07,     // Cuánto hay que frenar para que salte: 0.07 es un toque. Más alto = hay que frenar más.

  // --- LA AGUAPANELA ---
  resbalon: 4.5,          // Cuánto bambolea la moto la aguapanela. Más alto = más duro.
  agarreCharco: 0.65,     // Agarre que queda en la aguapanela. 1 = normal, más bajo = patina más.
  resbalonDura: 1.3,      // Segundos que dura el resbalón.

  // --- PREMIOS ---
  premioBeso: 20,         // Segundos seguidos en una rueda para que salga la admiradora de la moto roja.
  premioFan: 30,          // Segundos seguidos en una rueda para que salga la fan que se monta de copiloto.
  premioNoche: 40,        // Segundos seguidos en una rueda para que se prenda Medallo Neón.
  premioPoder: 50,        // Segundos seguidos en una rueda para que el piloto se transforme.
  premioParceros: 50,     // Segundos seguidos en una rueda para que lleguen los dos parceros.
  parcerosDura: 10,       // Segundos que montan al lado del piloto.
  aguanteCada: 50,        // Cada cuántos segundos seguidos en una rueda caen monedas.
  aguanteMonedas: 50,     // Cuántas caen la primera vez. La segunda el doble, la tercera el triple... Una vez por partida cada una.
  premioMoto: 100,        // Segundos seguidos en una rueda para liberar la moto secreta.
  premio660: 150,         // Segundos seguidos en una rueda para ganarse La Berraca (legendaria).
  premio700: 250,         // Segundos seguidos en una rueda para ganarse La Fiera (legendaria).

  // --- VENTAJA DE CADA TRANSFORMACIÓN (Reptil no patina y a El Águila no la enlazan: esas no llevan número) ---
  fotoMonedas: 5,         // Calles: monedas por cada foto que toma en una rueda.
  djTurbo: 1,             // Mateo: segundos de más que le dura el turbo.
  divaPuntos: 1.5,        // Ravilo: por cuánto se multiplican los puntos con la rueda bien alta.
  duraChance: 1.5,        // Paulina: cuánto más se demoran en agarrarla los tombos y El Uñas (1.5 = la mitad más).
  leyendaPulso: 1.25,     // Gaviria: cuánto más ayuda el equilibrio. 1 = igual que los demás.
  reyBotella: 0.5,        // Santi: cuánto lo mueven los botellazos (0.5 = la mitad).
  perroMonedas: 4,        // Sr. Bosch: monedas de más en cada grupo.

  // --- SIN BAJARLA (la pista de Barrio Antioquia) ---
  sinSalida: 60,          // Metros para coger velocidad antes de la raya de salida.
  sinPlano: 250,          // Metros planos antes de las lomas y los policías acostados.
  sinLoma: [1.4, 3.6],    // Altura de las lomas, en metros: la primera y las más bravas.
  sinRampa: [26, 20],     // Metros que dura cada subida o bajada: la primera y las más bravas. Más corto = más empinada (así va de 5 a 16 grados).
  sinCrece: 12,           // En cuántas lomas llega de la primera a la más brava. Hay una cada 180 metros. Más alto = sube más despacio.
  sinBrava: 4,            // Cada cuántas lomas sale La Brava, la de la bajada seca. 0 = no sale.
  sinBravaLoma: [5, 32],  // Altura de La Brava y de La Imposible, y metros que dura la subida. Más alta = la bajada quiebra menos de golpe.
  sinBravaGrados: [15, 20], // Qué tan empinada es la bajada de La Brava, en grados: al comienzo y desde la loma sinCrece.
  sinImposible: 2500,     // Desde cuántos metros sale La Imposible, una sola vez. 0 = no sale.
  sinImposibleGrados: 26, // Qué tan empinada es la bajada de La Imposible, en grados.
  avionDesde: 400,        // Metros en una rueda para que pase el primer avión.
  avionCada: 300,         // Metros entre un avión y otro.
  avionGolpe: 3,          // Cuánto baja la rueda el viento del avión. Más alto = más duro, 0 = no pasan aviones.

  // --- TRUCO: pararse en el sillín cuando va en una rueda ---
  trucoPuntos: 2,         // Por cuánto se multiplican los puntos de cada segundo parado. 1 = igual que sentado.
  trucoPulso: 0.8,        // Cuánta ayuda de equilibrio queda estando parado. 1 = la misma, más bajo = más difícil.
  trucoTiempo: 0.35,      // Segundos que se demora en pararse o sentarse.
  trucoDesde: 14,         // Grados que debe llevar la moto levantada para poder pararse.

  // --- FOTOS ---
  fotoCada: 11,           // Segundos, más o menos, entre las fotos que toma Calles mientras maneja. 0 = no toma.

  // --- PEDALES ---
  tiempoPedal: 0.12,      // Segundos en pasar de 0 a 100%. Más alto = más suave y más lento.

  tiempoAmbos: 0.25,      // Segundos con gas y freno pisados a la vez antes de que el freno corte el gas.

  // --- PARADA EN LA COLA (pasada de 90 grados y casi quieta cuenta como caída) ---
  colaVelocidad: 1,       // Por debajo de esta velocidad se considera quieta (1 = 3,6 km/h).
  colaTiempo: 0.3,        // Segundos que se perdonan. Más alto = más chance de salvarla.

  // --- MUERTAZO (la cola toca la calle; la punta de cada moto está en "cola") ---
  colaRoce: 0.5,          // Agarre de la cola contra la calle (plástico y metal en asfalto: de 0.4 a 0.6). El raspón la empuja hacia adelante.
  colaCalma: 18,          // Cuánto golpe absorben la cola y el piloto al tocar. Más bajo = rebota y se voltea más fácil.
  colaVuelve: 120,        // Grados por segundo con los que vuelve sin que el piloto tenga que amortiguar.
  colaCuerpo: 6,          // Cuánto amortigua el piloto con el cuerpo si vuelve más rápido que eso. 0 = nada.
  muertazoFirme: 1,       // Segundos que hay que sostener la rueda después de tocar con la cola para que valga como salvado. Hasta ahí nada suma.
  muertazoMonedas: 5,     // Monedas cada vez que se salva un muertazo.
  muertazoPuntos: 50,     // Puntos por salvar un muertazo, lo mismo que volarse de un enemigo.
  muertazoCada: 5,        // Segundos que deben pasar para que otro vuelva a dar puntos y monedas.

  // --- SUSPENSIÓN ---
  suspensionDureza: 4,    // Más alto = más dura. Más bajo = más blanda y rebotona.
  suspensionFreno: 0.7,   // Qué tanto calma el rebote. 0 = rebota mucho, 1 = casi nada.

  // --- AYUDA DE EQUILIBRIO (solo actúa con la rueda arriba, cerca del equilibrio) ---
  ayudaFreno: 10,         // Cuánto calma el giro de la moto. 0 = sin ayuda, muy difícil.
  ayudaPedales: 0.6,      // Fuerza de los pedales en el equilibrio. 0.6 = 60%.

  // --- PILOTO ---
  pesoPiloto: 75,         // Se suma al peso de la moto.
};

const MOTOS = {
  la450: {
    nombre: "YZenia",
    descripcion: "Motocross: una chimba, pero se voltea fácil",
    barras: { velocidad: 76, fuerza: 95, peso: 30, dificultad: 60 }, // Solo para la pantalla de selección (de 0 a 100).
    peso: 110,            // Kilos, sin piloto.
    entreEjes: 1.475,     // Distancia entre los centros de las llantas.
    radioLlanta: 0.335,
    pesoAdelante: 0.68,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.86,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.7, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 499,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.7,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 150,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 250,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 800,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 60,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 640,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 24,  // Metros por segundo (24 = 86 km/h).
    cola: [-0.41, 0.76],  // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 38,       // Grados donde actúa la ayuda.
    zonaAyuda: 20,        // Grados a cada lado del equilibrio donde hay ayuda.
  },

  laGigante: {
    nombre: "La Mildo",
    descripcion: "Doble propósito: pesada, sube suavecito",
    barras: { velocidad: 95, fuerza: 80, peso: 95, dificultad: 70 }, // Solo para la pantalla de selección (de 0 a 100).
    peso: 231,            // Kilos, sin piloto.
    entreEjes: 1.575,     // Distancia entre los centros de las llantas.
    radioLlanta: 0.335,
    pesoAdelante: 0.74,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.8,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.75, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 855,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.7,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 250,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 432,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 1300,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 100,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 1100,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 30,  // Metros por segundo (30 = 108 km/h).
    cola: [-0.45, 0.6],   // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 38,       // Grados donde actúa la ayuda.
    zonaAyuda: 30,        // Grados a cada lado del equilibrio donde hay ayuda.
  },

  laCien: {
    nombre: "La Cien",
    descripcion: "Urbana: la del barrio, pura maña",
    barras: { velocidad: 57, fuerza: 35, peso: 28, dificultad: 90 }, // Solo para la pantalla de selección (de 0 a 100).
    peso: 109,            // Kilos, sin piloto.
    entreEjes: 1.235,     // Distancia entre los centros de las llantas.
    radioLlanta: 0.285,
    pesoAdelante: 0.6,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.82,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.7, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 290,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.88,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 320,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 208,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 680,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 35,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 450,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 18,  // Metros por segundo (18 = 65 km/h).
    cola: [-0.3, 0.49],   // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 38,       // Grados donde actúa la ayuda.
    zonaAyuda: 26,        // Grados a cada lado del equilibrio donde hay ayuda.
  },

  la175: {
    nombre: "La Mocha",
    precio: 150,          // Monedas que cuesta en el Taller. 0 = gratis.
    descripcion: "Enduro clásica: liviana y brincona",
    barras: { velocidad: 70, fuerza: 68, peso: 27, dificultad: 50 }, // Solo para la pantalla de selección (de 0 a 100).
    peso: 105,            // Kilos, sin piloto.
    entreEjes: 1.36,     // Distancia entre los centros de las llantas.
    radioLlanta: 0.32,
    pesoAdelante: 0.63,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.84,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.7, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 405,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.76,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 200,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 225,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 720,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 45,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 540,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 22,  // Metros por segundo (22 = 79 km/h).
    cola: [-0.41, 0.41],  // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 37,       // Grados donde actúa la ayuda.
    zonaAyuda: 22,        // Grados a cada lado del equilibrio donde hay ayuda.
  },

  laAutomatica: {
    nombre: "La del Pueblo",
    precio: 300,          // Monedas que cuesta en el Taller. 0 = gratis.
    descripcion: "Scooter: relajada, le da pereza levantar",
    barras: { velocidad: 63, fuerza: 45, peso: 42, dificultad: 75 }, // Solo para la pantalla de selección (de 0 a 100).
    peso: 128,            // Kilos, sin piloto.
    entreEjes: 1.34,     // Distancia entre los centros de las llantas.
    radioLlanta: 0.26,
    pesoAdelante: 0.6,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.74,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.75, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 335,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.9,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 220,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 225,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 740,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 40,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 560,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 20,  // Metros por segundo (20 = 72 km/h).
    cola: [-0.36, 0.47],  // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 39,       // Grados donde actúa la ayuda.
    zonaAyuda: 26,        // Grados a cada lado del equilibrio donde hay ayuda.
  },

  la250: {
    nombre: "La Abeja",
    precio: 500,          // Monedas que cuesta en el Taller. 0 = gratis.
    descripcion: "Multipropósito: cómoda, pareja y rendidora",
    barras: { velocidad: 80, fuerza: 62, peso: 62, dificultad: 45 }, // Solo para la pantalla de selección (de 0 a 100).
    peso: 167,            // Kilos, sin piloto.
    entreEjes: 1.44,      // Distancia entre los centros de las llantas.
    radioLlanta: 0.31,
    pesoAdelante: 0.68,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.8,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.72, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 550,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.74,       // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 230,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 315,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 980,    // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 65,        // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 780,   // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 26,  // Metros por segundo (26 = 94 km/h).
    cola: [-0.32, 0.3],   // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 38,       // Grados donde actúa la ayuda.
    zonaAyuda: 26,        // Grados a cada lado del equilibrio donde hay ayuda.
  },

  la650: {
    nombre: "La Tomba",
    precio: 800,          // Monedas que cuesta en el Taller. 0 = gratis.
    descripcion: "Doble propósito: ronca, dura y noble",
    barras: { velocidad: 88, fuerza: 90, peso: 64, dificultad: 60 }, // Solo para la pantalla de selección (de 0 a 100).
    peso: 170,            // Kilos, sin piloto.
    entreEjes: 1.49,      // Distancia entre los centros de las llantas.
    radioLlanta: 0.335,
    pesoAdelante: 0.69,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.86,      // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.74, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 690,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.7,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 240,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 345,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 1060,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 100,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 860,   // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 28,  // Metros por segundo (28 = 101 km/h).
    cola: [-0.35, 0.34],  // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 38,       // Grados donde actúa la ayuda.
    zonaAyuda: 24,        // Grados a cada lado del equilibrio donde hay ayuda.
  },

  laParcera: {
    nombre: "La Parcera",
    descripcion: "125 de calle: la que todos han tenido",
    barras: { velocidad: 66, fuerza: 50, peso: 32, dificultad: 36 }, // Solo para la pantalla de selección (de 0 a 100).
    peso: 115,            // Kilos, sin piloto.
    entreEjes: 1.27,      // Distancia entre los centros de las llantas.
    radioLlanta: 0.305,   
    pesoAdelante: 0.6,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.82,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.7, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 300,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.88,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 330,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 215,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 700,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 35,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 465,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 21,  // Metros por segundo (21 = 76 km/h).
    cola: [-0.35, 0.35],  // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 38,       // Grados donde actúa la ayuda.
    zonaAyuda: 26,        // Grados a cada lado del equilibrio donde hay ayuda.
  },
  laRana: {
    nombre: "La Rana",
    descripcion: "Dos tiempos verde: liviana y brincona",
    barras: { velocidad: 76, fuerza: 72, peso: 24, dificultad: 54 }, // Solo para la pantalla de selección (de 0 a 100).
    precio: 500,          // Monedas que cuesta.
    peso: 100,            // Kilos, sin piloto.
    entreEjes: 1.39,      // Distancia entre los centros de las llantas.
    radioLlanta: 0.335,   
    pesoAdelante: 0.63,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.84,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.7, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 395,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.76,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 195,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 220,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 700,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 45,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 525,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 24,  // Metros por segundo (24 = 86 km/h).
    cola: [-0.34, 0.31],  // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 37,       // Grados donde actúa la ayuda.
    zonaAyuda: 22,        // Grados a cada lado del equilibrio donde hay ayuda.
  },
  la500: {
    nombre: "La Veterana",
    descripcion: "Setentera de un solo pistón: puro torque",
    barras: { velocidad: 84, fuerza: 86, peso: 48, dificultad: 58 }, // Solo para la pantalla de selección (de 0 a 100).
    precio: 800,          // Monedas que cuesta.
    peso: 138,            // Kilos, sin piloto.
    entreEjes: 1.42,      // Distancia entre los centros de las llantas.
    radioLlanta: 0.335,   
    pesoAdelante: 0.65,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.86,      // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.74, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 565,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.7,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 195,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 285,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 870,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 80,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 705,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 27,  // Metros por segundo (27 = 97 km/h).
    cola: [-0.23, 0.42],  // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 38,       // Grados donde actúa la ayuda.
    zonaAyuda: 24,        // Grados a cada lado del equilibrio donde hay ayuda.
  },
  laPatrona: {
    nombre: "La Patrona",
    descripcion: "Clásica de dos pistones: pesada, pa'l pique",
    barras: { velocidad: 94, fuerza: 94, peso: 95, dificultad: 66 }, // Solo para la pantalla de selección (de 0 a 100).
    precio: 1200,          // Monedas que cuesta.
    peso: 240,            // Kilos, sin piloto.
    entreEjes: 1.59,      // Distancia entre los centros de las llantas.
    radioLlanta: 0.33,    
    pesoAdelante: 0.71,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.8,        // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.74, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 915,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.74,       // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 320,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 455,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 1400,  // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 130,      // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 1140, // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 31,  // Metros por segundo (31 = 112 km/h).
    cola: [-0.29, 0.35],  // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 38,       // Grados donde actúa la ayuda.
    zonaAyuda: 24,        // Grados a cada lado del equilibrio donde hay ayuda.
  },
  laLlorona: {
    nombre: "La Llorona",
    descripcion: "Cuatrimoto de dos tiempos: chilla y vuela",
    barras: { velocidad: 90, fuerza: 97, peso: 66, dificultad: 70 }, // Solo para la pantalla de selección (de 0 a 100).
    precio: 1500,          // Monedas que cuesta.
    peso: 180,            // Kilos, sin piloto.
    entreEjes: 1.28,      // Distancia entre los centros de las llantas.
    radioLlanta: 0.26,    
    pesoAdelante: 0.6,    // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.72,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.72, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 620,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.7,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 190,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 305,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 950,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 75,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 785,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 29,  // Metros por segundo (29 = 104 km/h).
    cola: [-0.39, 0.52],  // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 38,       // Grados donde actúa la ayuda.
    zonaAyuda: 24,        // Grados a cada lado del equilibrio donde hay ayuda.
  },
  la200: {
    nombre: "La Nipona",
    descripcion: "Japonesa noventera de dos tiempos: fina y brava",
    barras: { velocidad: 80, fuerza: 80, peso: 33, dificultad: 56 }, // Solo para la pantalla de selección (de 0 a 100).
    precio: 900,          // Monedas que cuesta.
    peso: 118,            // Kilos, sin piloto.
    entreEjes: 1.45,      // Distancia entre los centros de las llantas.
    radioLlanta: 0.335,   
    pesoAdelante: 0.65,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.84,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.7, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 465,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.76,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 205,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 250,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 795,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 50,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 580,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 25,  // Metros por segundo (25 = 90 km/h).
    cola: [-0.32, 0.4],   // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 37,       // Grados donde actúa la ayuda.
    zonaAyuda: 22,        // Grados a cada lado del equilibrio donde hay ayuda.
  },
  la125: {
    nombre: "La Candela",
    descripcion: "Motocross dos tiempos: livianita y chillona",
    barras: { velocidad: 82, fuerza: 78, peso: 20, dificultad: 66 }, // Solo para la pantalla de selección (de 0 a 100).
    precio: 1000,          // Monedas que cuesta.
    peso: 95,            // Kilos, sin piloto.
    entreEjes: 1.443,      // Distancia entre los centros de las llantas.
    radioLlanta: 0.335,   
    pesoAdelante: 0.65,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.86,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.7, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 430,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.76,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 190,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 228,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 725,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 38,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 515,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 26,  // Metros por segundo (26 = 94 km/h).
    cola: [-0.18, 0.6],   // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 37,       // Grados donde actúa la ayuda.
    zonaAyuda: 22,        // Grados a cada lado del equilibrio donde hay ayuda.
  },
  laSuper: {
    nombre: "La Cohete",
    descripcion: "Superbike: la secreta, se gana aguantando",
    barras: { velocidad: 100, fuerza: 98, peso: 72, dificultad: 80 }, // Solo para la pantalla de selección (de 0 a 100).
    secreta: "premioMoto", // No se vende: se gana aguantando esos segundos en una rueda.
    peso: 200,            // Kilos, sin piloto.
    entreEjes: 1.42,     // Distancia entre los centros de las llantas.
    radioLlanta: 0.315,
    pesoAdelante: 0.68,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.78,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.72, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 760,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.7,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 230,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 375,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 1160,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 90,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 960,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 36,  // Metros por segundo (36 = 130 km/h).
    cola: [-0.32, 0.77],  // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 38,       // Grados donde actúa la ayuda.
    zonaAyuda: 24,        // Grados a cada lado del equilibrio donde hay ayuda.
  },
  la660: {
    nombre: "La Berraca",
    secreta: "premio660",  // Legendaria: no se vende. Se gana aguantando esos segundos en una rueda.
    descripcion: "Legendaria: un solo pistón, pura fuerza",
    barras: { velocidad: 93, fuerza: 95, peso: 68, dificultad: 60 }, // Solo para la pantalla de selección (de 0 a 100).
    peso: 181,            // Kilos, sin piloto.
    entreEjes: 1.505,      // Distancia entre los centros de las llantas.
    radioLlanta: 0.335,
    pesoAdelante: 0.69,   // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.86,      // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.74, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 740,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.7,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 250,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 366,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 1125,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 100,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 905,   // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 31,  // Metros por segundo (31 = 112 km/h).
    cola: [-0.35, 0.35],  // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 38,       // Grados donde actúa la ayuda.
    zonaAyuda: 24,        // Grados a cada lado del equilibrio donde hay ayuda.
  },
  la700: {
    nombre: "La Fiera",
    descripcion: "Legendaria: el cuatrimoto más bravo",
    barras: { velocidad: 97, fuerza: 100, peso: 71, dificultad: 74 }, // Solo para la pantalla de selección (de 0 a 100).
    secreta: "premio700",  // Legendaria: no se vende. Se gana aguantando esos segundos en una rueda.
    peso: 191,            // Kilos, sin piloto.
    entreEjes: 1.28,      // Distancia entre los centros de las llantas.
    radioLlanta: 0.26,    
    pesoAdelante: 0.6,    // Centro de peso: metros adelante del eje trasero. Más bajo = levanta más fácil.
    pesoAlto: 0.72,       // Centro de peso: altura desde el piso. Más alto = levanta más fácil.
    resistenciaGiro: 0.72, // Qué tanto le cuesta girar. Más alto = sube y baja más lento.
    gas: 700,             // Fuerza del gas. Más alto = levanta más brusco.
    gasEnDos: 0.7,        // Parte del gas que se usa en dos llantas. Más alto = acelera más (pasando de 0.75 se levanta sola).
    golpe: 210,           // Fuerza extra del clutchazo. Más alto = levanta más de una.
    tiempoClutchazo: 0.4, // Segundos que tienes para soltar y volver a pisar el gas.
    freno: 320,           // Fuerza del freno trasero. Más alto = baja más brusco.
    frenoSalvador: 1000,   // Fuerza del freno a los 90 grados. Más alto = te salva de más atrás.
    frenoCorte: 20,       // Cuánto corta el freno el giro hacia atrás. 0 = nada.
    frenoMotor: 82,       // Cuánto retiene la moto al soltar el gas. Más alto = la rueda baja antes.
    frenoDelantero: 825,  // Fuerza del freno delantero. Más alto = para antes y levanta más la cola.
    frenadoExtra: 2,      // Refuerzo para parar en menos metros, sin mover la cola.
    tiempoStoppie: 0.25,  // Segundos en que el freno delantero llega a fondo. Más alto = cola más lenta.
    soltarStoppie: 0.1,   // Segundos en que el freno afloja durante el stoppie. Más alto = más suave.
    aireStoppie: 0.3,     // Cuánto frena el aire en el stoppie. Más bajo = stoppies más largos.
    velocidadStoppie: 5,  // Por debajo de esta velocidad la cola casi no levanta (5 = 18 km/h).
    equilibrioStoppie: 40, // Grados de cola arriba donde la ayuda es máxima.
    ayudaStoppie: 14,     // Cuánto calma el giro en el stoppie. 0 = muy difícil.
    pedalStoppie: 0.3,    // Fuerza del freno delantero en ese punto. Más alto = te voltea más fácil.
    velocidadMaxima: 33,  // Metros por segundo (33 = 119 km/h).
    cola: [-0.21, 0.66],  // La punta de atrás del dibujo, en metros desde el eje trasero. Es la que toca la calle en el muertazo.
    equilibrio: 38,       // Grados donde actúa la ayuda.
    zonaAyuda: 24,        // Grados a cada lado del equilibrio donde hay ayuda.
  },
};

if (typeof module !== "undefined") module.exports = { AJUSTES, MOTOS };
