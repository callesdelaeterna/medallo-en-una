# Medallo en una rueda
Juego 2D de wheelies del canal Calles de la Eterna. Las reglas completas están en `referencias/PROMPT.md`: léelo antes de cada etapa.

## Reglas clave
- Explicar todo simple, en español y sin tecnicismos. La persona es principiante.
- Que se sienta bien gana sobre que se vea bonito.
- Trabajar por etapas: al terminar una, parar y esperar aprobación. No adelantar cosas.
- HTML, CSS y JavaScript sin paso de build. Rutas relativas (GitHub Pages).
- Física: Planck.js en `lib/`, paso fijo de 1/120. No girar el chasis a mano en el suelo.
- Los valores que cambian la sensación van en `js/ajustes.js`, con comentarios en español.
- Todo original, sin marcas reales. No inventar ni redibujar el logo.
- Preguntar antes de subir a GitHub o instalar algo en el PC (Windows, PowerShell).
- Al final de cada etapa: probar, contar qué se hizo, cómo probar en el celular y 3 valores para mover.

## Estado
- Etapa 1 aprobada en mecánica ("me gusta la mecánica de la moto").
- Etapa 2 cerrada: la física quedó aprobada por ahora ("dejemos las físicas así"). No tocar `fisica.js` ni los valores de La 450 sin que lo pida.
- Interfaz hecha y publicada: https://callesdelaeterna.github.io/medallo-en-una/ (GitHub Pages, rama main).
- Hechos: La Gigante, La Cien, los 4 personajes y la pantalla de selección (adelantados de la etapa 5 con su aprobación). Falta que la persona los pruebe.
- Siguiente: sonidos con botón (lo que falta de la etapa 3) y luego etapa 4 (Recorrido). Celebraciones, mejoras y app: etapa 5.
- Logo real en `marca/logo.png` (no tocarlo; respaldo idéntico en `marca/logo-original.png`). El ícono de la app es `marca/torre-*.png`: la persona autorizó sacarlo del logo; son las mismas líneas del Coltejer, con lo tapado por las letras completado y las curvas finas un poco más gruesas.

## Decisiones
- La dureza de suspensión se corrige en `fisica.js`: Planck la calcula solo con el peso de la llanta y la moto se hundía 10 cm.
- `resistenciaGiro` (0.7) no venía en el PROMPT; se escogió probando en simulación.
- Si la llanta delantera toca el piso, el contador vuelve a cero pero la partida sigue. Solo termina al caer.
- Etapa 2: pidió que el freno salve la moto aun llegando a 90 grados. Freno de La 450 de 202 a 250; `frenoSalvador` y `frenoCorte` lo refuerzan pasado el equilibrio. La ayuda suaviza el freno solo cerca del equilibrio, no al pasarse.
- Etapa 2: a alta velocidad la moto no levantaba. Cambia la regla del PROMPT ("si llega al tope, la rueda se cae"): el gas ya no pierde fuerza; la velocidad máxima de cada moto la pone el aire. `frenoMotor` retiene al soltar el gas. El wheelie debe poder hacerse a cualquier velocidad, en cualquier moto.
- Etapa 2: se agregaron freno delantero y stoppies (cambia la regla "FRENO: solo llanta trasera"). Un solo pedal: en dos llantas usa los dos frenos; en wheelie solo el trasero. Si viene frenando desde un wheelie, al caer solo frena durante medio segundo antes de permitir stoppie. `frenadoExtra` para en menos metros sin mover la cola.
- Etapa 2: la moto se levantaba siempre al pisar gas. Ahora, manteniendo el gas acelera en dos llantas (`gasEnDos`) y se levanta con el clutchazo: soltar y volver a pisar rápido. La persona quiere decidir cuándo levantar. Se adelantó el clutchazo de la etapa 3 por esto.
- Probar siempre con solo los pedales y desde quieto, no poniendo la velocidad a mano: así se escapó que los stoppies no salían.
- Etapa 2: la duración del stoppie depende de la velocidad y del control. Cerca del equilibrio (`equilibrioStoppie`, 40 grados) hace falta poco freno y se rueda más lejos.
- Interfaz: `body[data-pantalla]` dice qué pantalla se ve (menu, jugando, pausa, fin, ayuda) y `mostrar()` en `juego.js` la cambia. Los sliders están en Pausa > Ajustar física. Letra Lexend en `lib/` (licencia libre OFL).
- Récord de stoppie en metros; solo cuenta si la cola vuelve al piso sin caerse.
- Arte: calcado de las referencias porque la persona pidió que se vea igual. `js/escenario.js` dibuja el barrio (medidas de juego-3) y `js/dibujo.js` La 450 (juego-5) y a Mateo (juego-3). Antes de dibujar algo nuevo, mirar y medir la imagen de referencia. Se adelantaron el marco de REC y el mural; faltan dron y camarógrafo.
- Selección: pantalla `elegir`. `MOTO`, `quien` y `m` en `juego.js` dicen qué se está usando; se guardan en `moto` y `personaje`. Récords y sliders van aparte por moto (los de La 450 conservan sus claves viejas para no perder lo guardado).
- `js/motos.js`: dibujos de La Gigante y La Cien, y dónde se sienta el piloto en cada moto. `js/personajes.js`: colores y cabeza de cada piloto.
- `arte/*.png`: los personajes de cuerpo entero, recortados tal cual de juego-6-personajes-detalle.png.
- La Gigante y La Cien parten de los valores del PROMPT, con cambios probados en simulación (por ejemplo La Cien: gas 290 y golpe 320, para que se pueda sostener).
- Nombres de los pilotos: Mateo, Santi, Lina y Marina (la persona cambió Vale y Mara; las imágenes de referencia y el PROMPT dicen los viejos).
- Lomas (pedidas por la persona): `alturaPiso()` en `fisica.js`, con `lomasDesde` y `lomaAlta` en `ajustes.js`. Rampas de 50 m: más cortas hacían volar y voltear la moto a fondo. `inclinacion` es el ángulo respecto a la calle; `angulo`, respecto al horizonte. Sin clutchazo el gas afloja en subida para no levantarse sola.
- Velocidades máximas distintas: La Cien 18 m/s (65 km/h), La 450 24 (86) y La Gigante 30 (108; el PROMPT decía 24).
- El jalón del piloto en el clutchazo (`jalon` en `dibujo.js`) es solo dibujo, no cambia la física.
- Pedales más pequeños y semitransparentes (lo pidió la persona). La zona que se toca es más grande que el botón que se ve (`.pedal::before`).
- Edificio Coltejer al fondo, de vez en cuando y sin letreros: `coltejer()` en `escenario.js`; `cada` dice qué tan seguido sale.
- El Coltejer está calcado de fotos reales (Wikimedia): punta con dos curvas, ojo arriba a la izquierda, franja central de ventanitas y costado de columnas.
- La persona pidió agregar una DT175 y una NMax. Por la regla de no usar marcas reales van con nombres propios y sin logos: La 175 (`la175`) y La Automática (`laAutomatica`), reconocibles por la forma. Valores escogidos en simulación; velocidades máximas 22 m/s (79 km/h) y 20 (72). El rin de aspas de la scooter es `ruedaDeAspas()`.
- Reductores de velocidad (los pidió la persona): `reductoresDelTramo` en `fisica.js` dice dónde van; `reductorAlto` (0.08) y `reductorLargo` en `ajustes.js`. `altura()` incluye el reductor y `loma()` no (la usan la cámara y las tiendas). Señal 24 m antes y aviso "¡Ojo, policía acostado!". Sacuden 10 a 16 grados sin tumbar por sí solos.
- Lenguaje del juego: paisa, con voseo y expresiones como "chimba", "parce", "¡Hágale!" y "Bike Life" (lo pidió la persona). A los reductores se les dice "policía acostado". Las instrucciones deben seguir siendo claras. Los gritos están en `GRITOS` y `comoTeFue`, en `juego.js`.
- Enemigos (los pidió la persona, cómicos y por poco tiempo): `js/enemigos.js` tiene la lógica (`paso`) y los dibujos. Se turnan: helicóptero que riega aguapanela (charco en `sim.charcos`, la moto patina) y patrulla de dos tombos con atrapamariposas: con la rueda abajo se acercan y detienen. Colores inventados y letrero "TOMBOS", sin escudos reales. Tiempos y dificultad en `ajustes.js`. La persona pidió la aguapanela más agresiva (tres ollazos, chapuzón y temblor de pantalla) y que los tombos griten "¡PARE, GONORREA!" (`GRITOS_TOMBOS`).
- El Uñas, ladrón de motos (tercer enemigo, el más difícil; lo pidió la persona): mismo archivo `js/enemigos.js`. Turnos: helicóptero, patrulla, ladrón. Persigue más tiempo y da menos chance que la patrulla, el stoppie no salva y jala con un lazo (`jalar`, `ladronJalon`). Si roba, `robo` corre el dibujo de la moto (la física no) y el piloto queda sentado en la calle.
- Gas y freno a la vez: la persona encontró que así la moto se sostenía sola. Pasado `tiempoAmbos` (0.25 s) el freno corta el gas (`gasCortado` en `fisica.js`); los toques cortos de freno con el gas pisado siguen igual.
- App instalable: `manifest.webmanifest`, `sw.js` (guarda el juego para usarlo sin internet; con internet busca primero lo nuevo) y `js/instalar.js` (botón en el menú después de 3 partidas y pasos según el celular). Si se agrega un archivo al juego, sumarlo a `ARCHIVOS` en `sw.js`.
- Sonido (paso 1): `js/sonido.js` lo crea todo sin archivos. `VOLUMEN` y `MOTORES` arriba del archivo: volúmenes y carácter de cada motor. Botón de silencio siempre a la mano (tecla M), guardado en `silencio`. Paso 2: voces grabadas por la persona. Paso 3: música, solo con permiso o libre de derechos.
- Nombres de las motos (los puso la persona): `la450` = YZenia, `laGigante` = La Mildo, `laCien` = La Cien, `la175` = La Mocha, `laAutomatica` = La del Pueblo. Las notas de arriba usan los nombres viejos. Los identificadores no cambian, para no perder récords guardados. `nombre` en `ajustes.js` debe ser igual a la clave en `motos.js`.
- Pilotos (los escogió la persona): Gaviria, Reptil, Paulina y Calles (la persona del canal), con nombres de pilotos de Medellín, más Mateo, Santi y Lina. Marina salió; su dibujo sigue en `arte/marina.png` sin usarse. Los nuevos son dibujos originales, no retratos: si llegan fotos, ajustarlos. Calles lleva el logo real en la camiseta del retrato. Pantalla de selección: siete columnas.
- Premios (los pidió la persona; el juego es para un grupo de adultos): 1) a los `premioBeso` (20) segundos seguidos en una rueda sale la admiradora de la moto roja y tira un beso; la marca queda en el cachete. Lógica en `enemigos.js` (`pasoBeso`), dibujo en `js/premios.js`. Coqueta, pero vestida y sin contenido sexual. Espera a que no haya enemigo y sale una vez por partida. 2) Medallo Neón (lo escogió la persona, con pólvora): a los `premioNoche` (40; 60 le pareció muy difícil) segundos seguidos se hace de noche hasta el final de la partida. `js/noche.js` tiene todo lo que brilla; `escenario.noche` va de 0 a 1. Las casas y tiendas tienen una tira de día y otra de noche. El logo del mural no se oscurece ni cambia: queda sobre blanco con marco de luz.
- Fan copiloto (la pidió la persona): a los `premioFan` (30) segundos espera en la acera, se monta al pasar y no se baja hasta el final de la partida; si se caen, queda sentada al lado. Es solo dibujo, no cambia la física. Dibujos de la gente en `js/gente.js`; `busto` en un personaje le da silueta femenina, sin exagerar. Mujeres adultas y vestidas.
- Don Botella (cuarto enemigo; la persona pidió un indigente que tire botellas): va adelante en su carreta de reciclaje, bravo porque no lo dejan dormir. El chiste es la bulla de las motos, no su situación. Cada botella empuja la rueda hacia abajo (`botellaGolpe`): se salva con gas. Con 5 casi nadie aguantaba; quedó en 3.
- Domiciliario (lo pidió la persona): pasa al azar cada `domiCada` segundos más o menos, sin hacer daño, con frases venezolanas (`GRITOS_DOMI`). `enemigoInicial` dice qué enemigo sale primero, para probarlos; en 0, la fila (helicóptero, Don Botella, tombos, El Uñas) sigue donde quedó en la partida anterior, porque la persona no alcanzaba a ver a Don Botella.
- Lina: retrato nuevo original, castaño claro y pelo suelto (lo pidió la persona); ya no es el recorte de la referencia.
- Calles lleva un bolsito de cámara (`bolso` en `personajes.js`) y cada `fotoCada` segundos más o menos suelta una mano, la saca y toma una foto con flash (lo pidió la persona). `pasoFoto` y `FOTO` en `enemigos.js`, `tomarFoto` en `dibujo.js`. Solo dibujo y sonido: no cambia la física.
- La frase de Calles en la selección es "Peña" (la puso la persona; antes "Bike Life").
- Interfaz simétrica y minimalista (la pidió la persona): cada pantalla va sobre un eje central y los lados miden lo mismo. Menú: franja blanca con el logo en la mitad, ayuda a la izquierda, sonido a la derecha, moto al centro y botón abajo. Selección: datos, moto y botones en tres columnas iguales; el piloto elegido a color y los demás apagados. Partida: solo tiempo, barra y pausa; Reiniciar y sonido quedaron en Pausa (tecla M para sonido, R para reiniciar). Resultado: una línea de datos y tres botones. Botones planos, sin sombra.
- Textos de la interfaz: tres tamaños (`--titulo`, `--texto`, `--chico` en `estilos.css`), nada por debajo de 11 px, frases cortas y decimales con coma (`uno()` en `juego.js`). El título va partido parejo a los lados del logo: "Medallo en" / "una rueda".
- Al escapar de los tombos, el piloto les grita "¡A mamar, pirobos!" (lo pidió la persona).
- Más premios (los pidió la persona): a los `premioParceros` (50) segundos seguidos llegan dos parceros en sus motos y montan `parcerosDura` (10) segundos al lado, en una rueda. Lógica en `enemigos.js` (`pasoParceros`), dibujo en `js/parceros.js`. Mientras están no sale ningún enemigo. Es solo dibujo.
- Moto secreta: a los `premioMoto` (100) segundos seguidos, en cualquier moto, se libera la superbike `laSuper` (La Cohete; el nombre lo propuso Claude, la persona puede cambiarlo). `secreta: true` en `ajustes.js`; `cerrada()` y `liberarMoto()` en `juego.js`; queda en la clave `liberada`. Un récord viejo de 100 s o más también la libera. Antes de liberarla se ve en sombra con "???". 36 m/s (130 km/h), diseño propio sin marcas.
- Guardar partidas: `js/guardar.js`. Cada pausa guarda la partida sola (clave `guardadas`, máximo 3, sale la más vieja) y al caerse o reiniciar se borra, para que el récord valga. Se sigue desde el menú con "Seguir" y hay cuenta de 3. Si se agrega un dato al simulador que no sea número o sí/no, hay que sumarlo en `guardarPartida`.
- Récords: pantalla `records` (se abre tocando el récord del menú) con segundos, piloto, fecha y stoppie de cada moto. Piloto y fecha van en la clave `registro`; los récords viejos no los tienen.
- "Ajustar física" solo le sale a la persona (lo pidió): modo creador, clave `creador`, se prende y se apaga con siete toques seguidos en el logo del menú. No es una contraseña: el código es público. Sin modo creador no se aplican los sliders guardados.
