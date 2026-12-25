Vas a crear mi primer juego: "Medallo en una rueda", del canal de YouTube Calles de la Eterna (stunt y bikelife en Medellín).
Soy principiante: explícame todo simple, en español y sin tecnicismos.

# IDEA PRINCIPAL
Un juego 2D de wheelies que se sienta como si uno mismo estuviera levantando la moto. Si hay que escoger entre que se vea bonito o que se sienta bien, gana que se sienta bien.
Las vistas suben porque alguien te está grabando.
Referencia de mecánica: juegos 2D de física con dos pedales, tipo Hill Climb Racing 2. Personajes, pistas, arte y nombres deben ser originales.

# IMÁGENES DE REFERENCIA
Están en la carpeta `referencias`. Míralas antes de hacer el plan.
- juego-3-partida: distribución de la partida (pedales, barra, REC, camarógrafo, mural).
- juego-4-personajes: distribución de la pantalla de selección.
- juego-5-motos: diseño final de las tres motos.
- juego-6-personajes-detalle: diseño final de los personajes.

Reglas:
- Respetar el tamaño relativo entre las motos.
- Dibujar cada moto por piezas separadas (llantas, chasis, horquilla, suspensión) para que giren y se muevan.
- Dibujar cada piloto por piezas (cabeza, torso, brazos, piernas) para que se mueva con la moto.
- Simplificar los detalles que no se vean en pequeño.
- Si algo choca con este texto, manda el texto.

# CONTROLES
- Celular en horizontal. Si está vertical, pedir que lo giren.
- FRENO abajo a la izquierda, GAS abajo a la derecha. Se pueden pisar los dos a la vez.
- Teclado: flecha izquierda = freno, flecha derecha = gas.
- Pausa, reiniciar y sonido on/off.

# FÍSICA DEL WHEELIE
- GAS: fuerza en la llanta trasera; acelera y levanta la delantera.
- FRENO: solo llanta trasera; frena y baja la delantera.
- Progresivos: suben y bajan suave según cuánto los mantengo.
- Clutchazo: doble toque rápido al gas da un golpe corto de fuerza.
- Punto de equilibrio: ahí la moto "flota" y se sostiene con toques de gas y freno. Si me paso, me volteo.
- Suspensión en las dos llantas.
- En el aire: gas levanta la trompa, freno levanta la cola.
- El piloto mueve el cuerpo solo, según el ángulo.
- Pierdo si el piloto toca el piso.

Valores iniciales, probados en simulación con Planck.js (metros, kilos, segundos):
- Generales: gravedad 7.8, paso fijo de 1/120 s, suspensión 4 Hz con amortiguación 0.7, pedales de 0 a 100% en 0.12 s.
- Usar WheelJoint. El motor va solo en la llanta trasera y su reacción sobre el chasis es la que levanta la moto. No girar el chasis a mano en el suelo.
- El piloto pesa 75 kg y se suma al peso de la moto.
- La 450: entre ejes 1.475, llanta 0.335, centro de peso a 0.68 adelante del eje trasero y 0.86 de alto, gas 499 Nm, freno 202 Nm, velocidad máxima 24 m/s.
- La Gigante: entre ejes 1.575, llanta 0.335, centro de peso 0.74 y 0.80, gas 855 Nm, freno 432 Nm, velocidad máxima 24 m/s.
- La Cien: entre ejes 1.235, llanta 0.285, centro de peso 0.60 y 0.82, gas 256 Nm, freno 208 Nm, clutchazo +241 Nm por 0.2 s, velocidad máxima 18 m/s. Aún es muy difícil de sostener: hay que afinarla.
- Ayuda de equilibrio: solo con la rueda arriba y cerca del equilibrio (unos 38 grados en La 450). Frenar el giro del chasis (angularDamping hasta 10) y bajar la fuerza de los pedales al 60%. Zona de 20 grados a cada lado; 30 en La Gigante.
- La fuerza del gas baja al acercarse a la velocidad máxima. Si llega al tope, la rueda se cae: es parte del reto.
- Son puntos de partida: lo que manda es cómo se siente al jugar.

# SENSACIÓN
- Barra de equilibrio: blanco (falta), verde (perfecto), rojo (te volteas).
- Sonido del motor según revoluciones, distinto por moto.
- Cámara suave que tiembla un poco cuando estoy por voltearme.
- Vibración donde el celular lo permita; si no, el juego funciona igual.
- Reinicio inmediato con un toque.

# MOTOS
Sin marcas ni logos reales.
- "La 450": motocross verde, 110 kg, muy explosiva, se voltea fácil.
- "La Gigante": doble propósito azul, 231 kg, sube lento y con mucha inercia.
- "La Cien": urbana café, 109 kg, solo levanta con clutchazo.

# PERSONAJES
Cuatro, originales y adultos. Sirven con cualquier moto. Solo cambian el look y la celebración, no la física.
- Mateo, el del stunt (protagonista, va primero): hoodie negro con "MED", jogger gris, tenis blancos, pelo corto y barba corta. Celebra levantando el puño.
- Santi, el del barrio: camiseta ancha blanca con franja azul y el 23, bermuda negra, medias largas, crespos, bigote y cadena. Celebra saludando a la cámara.
- Vale, la crossera: jersey verde con el 27, pantalón y botas de motocross, pecas y trenza larga. Celebra parándose en los estribos.
- Mara, la streetwear: chaqueta bomber café, cargo oscuro, tenis blancos, afro y candongas. Celebra señalando el récord.
- Estilo callejero: SIN casco, siempre con la cara y el pelo visibles. Con guantes.
- Se reconocen en pequeño por pelo, silueta y color.
- El pelo, la trenza y la ropa suelta se mueven con el viento.
- Las caídas son de caricatura: sin sangre ni heridas; el piloto se sienta y se sacude.
- Selección: los cuatro en fila, la moto abajo con flechas y el botón "Arrancar". Recordar la última elección.
- Van en personajes.js, para poder agregar más.

# MODOS
1. Aguante: recta plana. Cuenta los segundos en una rueda y guarda el récord por moto.
2. Recorrido: barrios de Medellín con lomas y bajadas. Más tiempo en una rueda = más vistas, con multiplicador. Hay gasolina y canecas para recargar; si se acaba, termina la partida.

- Mejoras por moto: motor, agarre, suspensión y balance. Se compran con vistas.
- Al terminar: resultado grande, récord y botón "Otra vez".

# CÁMARAS (guiño al canal)
- En un wheelie largo aparece un marco de visor con punto rojo de REC y el tiempo.
- En el Recorrido hay camarógrafos en la acera. Pasarles en una rueda da "¡Clip grabado!" y un bono de vistas.
- A veces pasa un dron siguiendo la moto.
- Al caer, repetición corta en cámara lenta con el marco de REC. Se salta con un toque.
- Cámaras genéricas, sin marcas. Nada debe tapar la moto, los pedales ni la barra.

# MARCA Y ESTILO
- Azul #0093B5: botones, cielo y detalles.
- Verde #9CC634: récords, zona de equilibrio y detalles.
- Café #635346: textos secundarios, terreno y edificios.
- Negro y blanco: textos y fondos. Rojo solo para peligro y REC.
- Logo: usar los archivos de la carpeta `marca` tal como están. No redibujarlo, deformarlo ni cambiarle colores. Siempre sobre fondo claro.
- Aparece en: carga y menú, pantalla de resultado, un mural del Recorrido y el ícono de la app (solo la torre, sobre blanco).
- Si aún no están los archivos, dejar el espacio reservado y recordármelo. No inventar un logo.
- Fondo: montañas con casas de ladrillo, metrocable y tiendas de barrio.

# TÉCNICO
- HTML, CSS y JavaScript, sin paso de build.
- Física con Planck.js, guardado dentro del proyecto.
- Primero celular; en computador se juega con teclado y se adapta a la pantalla.
- Se juega de una desde el link, sin instalar ni registrarse.
- PWA instalable en iPhone y Android, que funcione sin internet.
- Ofrecer "Instalar" solo después de la tercera partida, con pasos simples.
- Si se abre dentro de Instagram, Facebook o YouTube, dejar jugar y explicar cómo abrirlo en Safari o Chrome para instalarlo.
- Rutas relativas, para GitHub Pages.
- Fluido en un celular de gama media, y con la misma física en 60 y 120 Hz.
- Los valores que cambian la sensación, incluida la ayuda de equilibrio, van en ajustes.js con comentarios en español.
- Los récords y mejoras se guardan en el celular.
- Crear un CLAUDE.md corto con estas reglas y el estado del proyecto.
- Trabajo en Windows con PowerShell. Antes de subir algo a GitHub o instalar algo en mi PC, pregúntame.

# ORDEN DE TRABAJO
Trabaja por etapas. Al terminar cada una, para y espera mi aprobación. No adelantes cosas de etapas futuras.

0. Muéstrame el plan en máximo 15 líneas. No escribas código todavía.
1. Solo "La 450" en modo Aguante, con piloto y figuras simples, el ángulo en pantalla y un panel de sliders para mover los valores mientras juego.
2. Ajustar la física con lo que yo te diga hasta que el wheelie se sienta real.
3. Las otras dos motos, clutchazo afinado, sonidos, colores de marca y marco de REC.
4. Modo Recorrido, con gasolina, camarógrafos, dron y mural.
5. Personajes, selección, mejoras, arte final, logo, repetición, menú e instalación como app. Ocultar el panel de sliders.

# AL FINAL DE CADA ETAPA
- Pruébalo tú primero: que abra sin errores, que los dos pedales respondan y que se pueda levantar, sostener y perder.
- Dime qué hiciste, cómo lo pruebo en mi celular y 3 valores de ajustes.js que puedo cambiar y qué se siente al moverlos.
- Si algo no lo pudiste probar, dímelo claro.

Empieza por la etapa 0.
