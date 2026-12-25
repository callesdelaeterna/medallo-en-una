/* MOTOS: los dibujos de La Mildo y La Cien, calcados de referencias/juego-5-motos.png,
   y los de La Mocha, La del Pueblo, La Abeja y La Tomba, hechos mirando fotos. Todas sin marcas ni logos.
   (YZenia está en dibujo.js.) ESTILO_MOTOS dice dónde quedan los ejes del dibujo,
   cómo son las llantas y dónde se sienta y se agarra el piloto (en metros desde el eje trasero). */

const ESTILO_MOTOS = {
  "YZenia":     { eje: [300, 664], px: 904 / 1.475, tacos: true,  aro: "#d2d9dc", cadera: [.30, .87], mano: [.88, 1.0], pie: [.60, .13] },
  "La Mildo": { eje: [297, 804], px: 966 / 1.575, tacos: true,  aro: "#c79a3a", cadera: [.38, .74], mano: [.88, 1.03], pie: [.55, .10] },
  "La Cien":    { eje: [299, 753], px: 865 / 1.235, tacos: false, aro: "#d2d9dc", cadera: [.24, .74], mano: [.75, .82], pie: [.50, .07] },
  "La Mocha":     { eje: [300, 664], px: 900 / 1.36,  tacos: true,  aro: "#d2d9dc", cadera: [.30, .72], mano: [.70, .76], pie: [.50, .02] },
  "La del Pueblo": { eje: [300, 700], px: 900 / 1.34, tacos: false, aspas: true, aro: "#2b3036", cadera: [.24, .62], mano: [.80, .78], pie: [.68, .03] },
  "La Cohete":    { eje: [300, 664], px: 900 / 1.42, tacos: false, aspas: true, aro: "#9CC634", cadera: [.26, .77], mano: [.86, .73], pie: [.40, .16] },
  "La Abeja":     { eje: [217, 565], px: 770 / 1.44, tacos: false, delgada: true, aro: "#1b1e23", cadera: [.38, .74], mano: [.89, .78], pie: [.50, .05] },
  "La Tomba":     { eje: [230, 748], px: 763 / 1.49, tacos: true,  aro: "#d2d9dc", cadera: [.40, .75], mano: [.88, .86], pie: [.58, -.04] },
};

// d: el Dibujo. (tx,ty) y (dx,dy): centros de las llantas en las medidas de la imagen.
const DIBUJO_MOTOS = {
  // La superbike secreta: diseño propio, con los colores del canal.
  "La Cohete"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, metalSombra: MS, gris: G, oscuro: O, brillo: B, azul: A, verde: V } = COLOR, AO = "#00718c", c = d.c;
    // Brazo trasero, cadena y amortiguador
    d.linea([[600, 420], [560, 540]], V, 22); d.linea([[600, 420], [560, 540]], N, 9);
    d.figura([[tx - 26, ty - 30], [tx + 150, ty - 88], [600, 520], [640, 540], [630, 610], [470, 622], [tx + 10, ty + 32]], M); d.figura([[tx - 10, ty + 20], [470, 602], [632, 588], [630, 610], [470, 622], [tx + 10, ty + 32]], MS);
    c.setLineDash([12, 14]); d.linea([[tx, ty - 70], [616, 552]], "#757f85", 9); c.setLineDash([]); d.circulo(tx, ty, 30, O); d.circulo(tx, ty, 16, M);
    // Motor, tubos y mofle corto
    d.figura([[590, 400], [900, 380], [890, 640], [640, 650], [596, 560]], O); for (let i = 0; i < 4; i++) d.linea([[700, 430 + i * 20], [880, 420 + i * 20]], G, 10);
    d.circulo(690, 575, 48, G); d.circulo(690, 575, 34, M); d.trazoLinea("M890 470 Q900 640 800 668 L600 672", "#a67849", 28);
    d.curva("M430 590 L610 640 L606 700 L470 690 Q420 660 430 590 Z", N); d.linea([[446, 612], [470, 676]], M, 12); d.linea([[400, 606], [440, 622]], MS, 24);
    // Horquilla y guardabarro: siguen a la llanta
    d.linea([[930, 236], [1050, 470]], V, 30); d.linea([[1040, 450], [dx, dy]], M, 26); d.circulo(dx, dy, 28, O); d.circulo(dx, dy, 14, M);
    c.save(); c.translate(dx - 1200, dy - 664); d.curva("M1030 520 Q1110 432 1220 444 Q1330 462 1386 560 Q1290 496 1200 500 L1180 600 L1130 590 L1140 508 Q1080 510 1030 520 Z", A); d.curva("M1386 560 Q1290 480 1200 476 L1196 500 Q1290 496 1386 560 Z", AO); c.restore();
    // Cola afilada y asiento
    d.curva("M92 176 L330 214 Q470 236 640 330 L610 420 L520 392 Q380 330 250 290 Z", A); d.curva("M92 176 L250 290 Q380 330 520 392 L610 420 L622 386 Q400 290 92 176 Z", AO);
    d.figura([[84, 172], [176, 190], [168, 218]], "#e6372e"); d.linea([[300, 250], [470, 304]], V, 12);
    d.curva("M300 200 Q350 184 400 214 L392 236 Z", N); d.curva("M384 236 Q500 300 640 270 L660 330 L560 326 Q450 296 384 236 Z", N);
    // Chasis y tanque
    d.figura([[596, 340], [900, 250], [940, 300], [660, 470], [596, 470]], MS); d.figura([[604, 350], [896, 264], [920, 294], [660, 446]], M);
    d.curva("M596 330 Q640 190 780 176 Q890 176 922 250 L880 330 L660 372 Z", N); d.trazoLinea("M650 280 Q690 206 790 200", B, 12); d.figura([[640, 340], [890, 276], [874, 322], [660, 364]], V);
    // Carenado
    d.curva("M900 236 Q1040 228 1150 330 Q1130 400 1060 420 Q1040 560 900 640 L620 706 Q590 700 600 676 L760 560 L820 400 Z", A);
    d.curva("M620 706 Q590 700 600 676 L760 560 Q900 560 1052 452 Q1020 570 900 640 Z", N); d.figura([[770, 548], [1056, 430], [1052, 456], [900, 540], [744, 574]], V);
    d.figura([[862, 420], [980, 380], [950, 440], [850, 474]], AO); d.figura([[876, 426], [962, 396], [942, 430], [868, 456]], N);
    c.save(); c.translate(962, 316); c.rotate(.12); c.fillStyle = "#fff"; c.beginPath(); c.roundRect(-62, -34, 124, 68, 16); c.fill(); d.numero(0, 3, 56, "100"); c.restore();
    d.figura([[1070, 306], [1148, 332], [1120, 372], [1064, 352]], N); d.figura([[1084, 318], [1138, 336], [1118, 358], [1078, 344]], "#fff3cc");
    // Vidrio, espejo y manubrio
    d.curva("M900 240 Q930 150 990 146 Q1060 200 1108 290 Q1000 232 900 240 Z", "rgba(35,42,50,.82)"); d.trazoLinea("M984 164 Q1034 206 1066 250", "rgba(255,255,255,.4)", 8);
    d.linea([[1010, 210], [1000, 130]], N, 9); d.curva("M960 118 Q1000 92 1046 122 L1030 142 L970 140 Z", N);
    d.linea([[812, 206], [884, 214]], N, 28);
  },
  "La Mildo"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, gris: G, motor, oscuro: O, azul: A, metalSombra: MS } = COLOR, AO = "#007392", ORO = "#c79a3a", c = d.c;
    // Brazo trasero y cadena
    d.figura([[tx - 4, ty - 34], [tx + 120, ty - 72], [570, 668], [606, 684], [606, 768], [tx + 6, ty + 32]], G);
    d.figura([[tx, ty + 12], [606, 752], [606, 768], [tx + 6, ty + 32]], "#70797f"); d.circulo(tx - 18, ty, 32, G);
    c.setLineDash([12, 14]); d.linea([[tx, ty - 80], [606, 690]], "#757f85", 9); d.linea([[tx, ty + 80], [606, 770]], "#757f85", 9); c.setLineDash([]);
    d.circulo(tx, ty, 22, M);
    // Chasis, protector y exhosto
    d.linea([[652, 520], [614, 690]], N, 36); d.linea([[560, 630], [592, 684]], N, 28);
    d.curva("M582 806 L990 798 Q975 858 910 858 L630 858 Z", M); d.curva("M582 806 L598 806 L640 843 L910 843 Q960 843 984 815 Q970 858 910 858 L630 858 Z", MS);
    d.figura([[1004, 798], [1032, 735], [1032, 765], [1018, 797]], MS);
    d.trazoLinea("M996 600 Q1000 715 956 790", "#a67849", 28);
    // Motor
    d.figura([[745, 530], [925, 550], [922, 612], [728, 614]], O);
    for (let i = 0; i < 4; i++) d.linea([[760 + i * 4, 536 + i * 22], [905, 508 + i * 22]], G, 12);
    d.curva("M600 770 L600 710 Q620 608 720 608 L900 605 Q982 612 980 690 Q975 762 940 804 L690 806 Z", motor); d.curva("M935 612 Q986 630 980 690 Q975 762 940 804 L905 804 Q990 700 935 612 Z", O);
    d.circulo(708, 706, 67, G); d.circulo(708, 706, 49, M); d.circulo(708, 706, 15, O); d.circulo(861, 706, 52, G); d.circulo(861, 706, 33, "#757f85");
    d.linea([[590, 797], [668, 797]], M, 18); d.linea([[818, 615], [925, 588]], N, 18);
    d.trazoLinea("M1045 560 Q1072 640 1032 716 Q985 790 898 798", N, 18);
    // Costado y maleta
    d.figura([[408, 512], [616, 518], [603, 638], [488, 620]], O);
    d.linea([[70, 412], [280, 418]], O, 18); d.linea([[98, 418], [142, 466]], O, 17);
    d.curva("M195 437 Q320 405 452 425 Q480 485 555 488 Q620 485 678 431 L689 517 L610 528 L400 528 L340 513 L170 465 Q160 450 175 448 L205 452 Z", N);
    d.trazoLinea("M218 442 Q330 417 440 433 Q475 495 555 494 Q615 490 660 455", A, 8);
    d.curva("M53 462 L346 473 L328 676 L135 676 Q92 672 88 640 Z", M); d.figura([[327, 472], [346, 473], [328, 676], [310, 676]], MS); d.curva("M88 640 L90 654 L330 654 L328 676 L135 676 Q92 672 88 640 Z", MS);
    for (const [a, b] of [[[113, 546], [132, 645]], [[199, 550], [206, 648]], [[285, 553], [272, 648]]]) d.linea([a, b], G, 14);
    d.linea([[58, 516], [340, 526]], O, 9); d.figura([[169, 498], [224, 498], [224, 538], [169, 538]], N); d.figura([[15, 424], [58, 424], [67, 455], [22, 455]], "#e6372e");
    // Tanque
    d.curva("M634 462 Q640 320 775 277 Q850 268 935 292 L960 480 L925 545 L690 512 Z", "#fff");
    d.figura([[641, 437], [808, 461], [910, 510], [898, 558], [750, 527], [686, 505], [689, 490]], A); d.numero(745, 377, 50, "1250");
    // Guardabarro alto, vidrio y carenado
    d.curva("M1095 372 Q1230 385 1308 460 Q1200 440 1095 448 Z", A); d.curva("M1095 432 Q1200 428 1283 440 L1308 460 Q1200 440 1095 448 Z", AO);
    d.curva("M965 65 Q990 40 1022 48 L1088 222 L990 235 Z", "rgba(226,246,252,.7)"); d.trazoLinea("M975 53 Q1000 35 1023 50 L1088 222", "#fff", 8);
    d.figura([[837, 345], [1050, 226], [1075, 350], [1112, 440], [1080, 520], [1020, 602], [922, 632], [922, 497], [813, 447]], A);
    d.figura([[922, 610], [1000, 575], [1062, 500], [1090, 500], [1020, 602], [922, 632]], AO);
    d.figura([[899, 388], [1060, 328], [1096, 364], [920, 443]], "#fff"); d.figura([[929, 473], [1045, 441], [1040, 505], [942, 552]], N);
    d.figura([[1052, 210], [1162, 295], [1143, 380], [1063, 350]], N); d.figura([[1082, 253], [1147, 302], [1137, 338], [1082, 314]], "#fff3cc");
    // Horquilla y guardabarro de la llanta
    d.linea([[1100, 530], [dx, dy]], M, 34); d.circulo(dx, dy, 33, O);
    d.linea([[955, 217], [1103, 538]], ORO, 40); d.linea([[945, 242], [1083, 540]], "#efc979", 8);
    c.save(); c.translate(dx - 1263, dy - 804); d.trazoLinea("M1115 617 Q1247 493 1452 657", N, 26); d.linea([[1112, 545], [1168, 645]], N, 17); c.restore();
    d.circulo(1070, 486, 25, N); d.circulo(1070, 486, 15, "#fff3cc");
    // Manubrio y espejo
    d.linea([[942, 200], [953, 230]], O, 18); d.linea([[930, 70], [915, 145]], N, 12); d.figura([[880, 20], [953, 13], [960, 68], [892, 75]], N);
    d.curva("M825 137 Q925 124 953 185 L930 228 Q905 186 870 190 L818 201 Q803 200 803 185 Q803 170 825 170 Z", N);
  },

  "La Cien"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, gris: G, oscuro: O, cafe: K, verde: V, metalSombra: MS } = COLOR, KO = "#4b3a30", CREMA = "#f2e7d5", c = d.c;
    // Guardabarro de atrás, brazo y chasis
    d.trazoLinea("M76 705 Q110 525 300 525 Q390 530 440 575", N, 27); d.linea([[72, 705], [54, 768]], N, 22);
    d.linea([[tx + 30, ty - 28], [610, 686]], N, 66); d.linea([[tx + 40, ty - 32], [594, 677]], COLOR.brillo, 9);
    d.linea([[572, 560], [592, 650]], N, 24); d.linea([[885, 420], [845, 590]], N, 26); d.linea([[370, 438], [480, 430]], N, 22); d.figura([[593, 523], [691, 523], [691, 585], [593, 585]], N);
    // Cilindro y motor
    d.figura([[726, 425], [831, 425], [831, 460], [726, 460]], G); d.figura([[719, 455], [839, 455], [839, 602], [719, 602]], O);
    for (let y = 452; y <= 584; y += 22) d.linea([[705, y], [853, y]], M, 12);
    d.trazoLinea("M845 535 Q912 555 906 655 Q900 780 780 780 L540 776", M, 32); d.trazoLinea("M851 543 Q904 570 892 685", "#fff", 8);
    d.curva("M607 690 Q612 600 720 600 L820 600 Q876 605 876 670 Q870 750 760 752 Q650 745 607 710 Z", G); d.curva("M840 603 Q876 612 876 670 Q870 750 760 752 Q690 748 640 728 Q850 760 862 660 Q864 625 840 603 Z", "#757f85");
    d.circulo(691, 676, 49, M); d.circulo(691, 676, 32, G); d.circulo(804, 676, 42, M); d.circulo(804, 676, 14, O);
    d.linea([[643, 670], [705, 760], [750, 752]], M, 14); d.linea([[600, 753], [670, 753]], N, 28);
    // Mofle y amortiguador
    d.linea([[382, 445], [tx + 12, ty - 40]], M, 20);
    for (let i = 0; i < 7; i++) { const f = .18 + i * .1, x = 382 + (tx + 12 - 382) * f, y = 445 + (ty - 40 - 445) * f; d.linea([[x - 26, y - 6], [x + 26, y + 6]], M, 10); }
    d.figura([[95, 706], [550, 740], [545, 808], [92, 768], [75, 740], [80, 718]], M); d.figura([[78, 743], [548, 788], [545, 808], [92, 768]], MS); d.linea([[124, 722], [515, 757]], "#fff", 9);
    // Costado, asiento y parrilla
    d.curva("M475 425 L662 418 L657 537 Q590 570 523 550 Z", K); d.curva("M645 420 L662 418 L657 537 Q590 570 523 550 L518 536 Q590 552 640 518 Z", KO); d.numero(580, 478, 54, "100", "#fff");
    d.figura([[82, 396], [137, 386], [151, 433], [92, 441]], "#e6372e"); d.circulo(158, 452, 21, "#ffb13d");
    d.curva("M145 353 Q330 330 470 360 Q570 380 656 369 L656 416 L380 431 L165 405 Z", N); d.linea([[165, 393], [378, 414], [645, 399]], CREMA, 6);
    d.trazoLinea("M230 325 L95 312 Q85 370 200 375 L370 389", M, 17);
    // Tanque
    d.curva("M628 375 Q650 245 810 242 Q900 245 960 290 L968 375 L950 402 Q800 445 635 422 Z", K);
    d.curva("M642 362 Q780 322 950 336 L960 368 Q800 355 640 392 Z", CREMA); d.curva("M656 402 Q800 370 965 382 L952 402 Q800 388 656 417 Z", V); d.curva("M656 417 Q800 388 952 402 Q800 445 635 422 Z", KO);
    d.trazoLinea("M698 284 Q740 262 812 258", "rgba(255,255,255,.4)", 10); d.circulo(817, 238, 20, M);
    // Horquilla y guardabarro de adelante
    c.save(); c.translate(dx - 1164, dy - 753); d.trazoLinea("M984 614 Q1155 423 1362 640", K, 30); c.restore();
    d.linea([[1040, 490], [dx - 8, dy - 40]], M, 32); d.linea([[1000, 378], [1045, 488]], O, 44); d.linea([[1028, 480], [1070, 463]], N, 14);
    // Farola, direccional y manubrio
    d.linea([[937, 235], [912, 180], [885, 180]], M, 17); d.linea([[905, 175], [928, 90]], M, 10); d.circulo(930, 60, 37, N); d.circulo(926, 60, 25, "#c9eef6"); d.linea([[797, 193], [867, 179]], N, 31);
    d.curva("M1045 237 Q1108 240 1108 295 Q1105 350 1036 353 Z", M); d.curva("M1055 250 Q1092 255 1092 295 Q1088 335 1048 340 Z", "#fff3cc");
    d.curva("M918 235 Q980 195 1045 237 L1036 368 Q985 380 937 345 Z", K); d.curva("M937 345 Q985 372 1037 354 L1036 368 Q985 380 937 345 Z", KO); d.linea([[937, 235], [925, 208]], M, 17); d.circulo(985, 389, 21, "#ffb13d");
  },

  // Enduro clásica de dos tiempos: tanque anguloso rojo, asiento largo, guardabarros blancos altos y mofle arriba.
  "La Mocha"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, gris: G, oscuro: O, metalSombra: MS } = COLOR, R = "#d8322b", RO = "#a8231f", c = d.c;
    // Guardabarro de atrás, stop y mofle alto
    d.curva("M280 322 Q160 340 58 392 L84 436 Q170 408 262 404 Z", "#fff"); d.curva("M72 414 L84 436 Q170 408 262 404 L262 388 Q160 392 72 414 Z", COLOR.sombraBlanco);
    d.figura([[18, 318], [62, 316], [66, 392], [24, 396]], "#e6372e"); d.linea([[66, 356], [120, 362]], N, 18); d.circulo(236, 420, 17, "#ffb13d");
    // Brazo, amortiguador, chasis
    d.figura([[tx - 6, ty - 24], [600, 612], [616, 664], [tx + 6, ty + 22]], M); d.figura([[tx, ty + 6], [614, 648], [616, 664], [tx + 6, ty + 22]], MS);
    c.setLineDash([12, 14]); d.linea([[tx, ty - 70], [610, 604]], "#757f85", 8); d.linea([[tx, ty + 72], [610, 676]], "#757f85", 8); c.setLineDash([]);
    d.circulo(tx, ty, 26, O); d.circulo(tx, ty, 13, M);
    d.linea([[470, 520], [tx + 96, ty - 6]], G, 24); d.linea([[600, 520], [650, 690]], N, 24); d.linea([[985, 372], [868, 640], [650, 694]], N, 24);
    // Cilindro con aletas, motor y tubo del exhosto
    d.figura([[742, 452], [888, 470], [866, 586], [728, 570]], "#23272c"); for (let i = 0; i < 5; i++) d.linea([[736 - i * 2, 474 + i * 22], [886 - i * 4, 490 + i * 22]], O, 10);
    d.trazoLinea("M872 520 Q940 560 860 610 Q740 560 640 540 Q520 500 420 488", N, 30);
    d.curva("M640 600 Q650 566 730 562 L812 568 Q850 590 846 640 Q830 696 730 696 Q640 690 640 600 Z", "#30353a"); d.circulo(770, 632, 45, O); d.circulo(770, 632, 28, "#30353a"); d.circulo(682, 634, 26, O);
    d.linea([[430, 480], [106, 484]], N, 50); d.linea([[420, 470], [120, 474]], COLOR.brillo, 8); d.circulo(92, 484, 13, O);
    d.linea([[620, 706], [676, 706]], M, 20);
    // Tapa lateral
    d.figura([[696, 452], [418, 456], [440, 508], [646, 532]], R); d.figura([[440, 508], [646, 532], [660, 512], [434, 490]], RO);
    d.figura([[678, 456], [650, 456], [612, 520], [636, 524]], "#fff"); d.numero(536, 484, 38, "175", "#fff");
    // Asiento
    d.curva("M676 318 Q500 318 340 276 Q264 270 256 322 Q250 384 296 412 Q400 450 664 446 Z", N); d.trazoLinea("M664 336 Q500 334 344 294", COLOR.brillo, 8);
    // Tanque
    d.curva("M676 314 Q820 282 938 266 Q990 300 994 356 L890 440 L664 446 Q656 370 676 314 Z", R); d.curva("M994 356 L890 440 L664 446 L662 420 L880 410 L986 326 Z", RO);
    d.figura([[916, 322], [876, 326], [786, 424], [830, 426]], "#fff"); d.figura([[862, 328], [840, 330], [752, 426], [776, 426]], "#fff"); d.linea([[868, 262], [900, 258]], N, 20);
    // Guardabarro de adelante, con su faldón
    d.curva("M1046 330 Q1180 270 1330 334 Q1200 330 1100 366 Z", "#fff"); d.curva("M1070 354 Q1200 312 1330 334 Q1200 330 1100 366 Z", COLOR.sombraBlanco);
    d.curva("M1050 336 L1096 362 Q1020 440 1002 600 L950 596 Q960 440 1012 356 Z", "#fff"); for (let y = 500; y < 590; y += 22) d.linea([[966, y], [1000, y + 3]], COLOR.sombraBlanco, 7);
    // Horquilla con fuelles
    d.linea([[1010, 196], [1086, 376]], O, 30); d.linea([[1150, 520], [dx, dy]], M, 32); d.linea([[1084, 366], [1156, 536]], N, 44);
    for (let i = 0; i < 6; i++) { const x = 1090 + i * 12, y = 382 + i * 28; d.linea([[x - 19, y + 8], [x + 19, y - 8]], COLOR.brillo, 6); }
    d.circulo(dx, dy, 30, O); d.circulo(dx, dy, 14, M);
    // Farola, relojes, manubrio y espejo
    d.curva("M1040 166 L1104 160 Q1140 206 1112 262 L1050 256 Z", N); d.curva("M1104 170 Q1130 208 1110 252 Q1096 210 1104 170 Z", "#fff3cc"); d.circulo(1040, 280, 15, "#ffb13d");
    d.circulo(1006, 150, 27, N); d.circulo(1004, 146, 17, "#e8e8e6");
    d.linea([[1010, 200], [930, 176], [800, 172]], N, 13); d.linea([[1030, 160], [1056, 84]], N, 8); d.circulo(1062, 48, 36, N); d.circulo(1059, 48, 25, "#c9eef6"); d.linea([[734, 172], [806, 172]], N, 29);
  },

  // Scooter moderna: cuerpo blanco y gris, vidrio oscuro, asiento de dos niveles y llantas pequeñas de aspas.
  "La del Pueblo"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, oscuro: O } = COLOR, B = "#fbfbf9", BS = "#cfd3d6", GR = "#74797d", GO = "#5a5f63", c = d.c;
    // Portaplaca, motor, amortiguador y mofle
    d.figura([[130, 440], [300, 470], [200, 560], [96, 672], [50, 662]], "#2b3036"); d.figura([[44, 600], [84, 600], [80, 630], [40, 630]], "#e6372e");
    d.curva("M380 560 L640 560 L660 720 Q560 770 430 742 L" + tx + " " + (ty + 36) + " L" + (tx - 10) + " " + (ty - 36) + " Z", O); for (let i = 0; i < 4; i++) d.linea([[500 + i * 26, 610], [512 + i * 26, 690]], "#2b3036", 10);
    d.linea([[262, 470], [tx + 24, ty - 50]], N, 30); d.linea([[260, 470], [266, 530]], "#d9a92f", 26);
    d.circulo(tx, ty, 30, O); d.circulo(tx, ty, 14, M);
    d.curva("M70 556 Q60 520 112 520 L190 546 L500 690 Q530 730 480 748 Q420 760 330 730 L130 640 Q82 610 70 556 Z", "#1b1e23"); d.curva("M112 542 L196 568 L440 684 L380 690 L150 610 Z", COLOR.brillo); d.circulo(100, 556, 15, O);
    // Piso y túnel central
    d.curva("M500 560 Q640 640 780 676 Q880 670 930 540 L1030 590 L950 770 L640 780 Q520 700 500 560 Z", N);
    d.curva("M440 490 L620 456 Q720 500 800 474 Q880 440 900 380 L990 470 L920 640 Q850 700 770 680 Q600 640 500 580 Z", GR); d.curva("M500 580 L470 530 Q640 610 780 624 Q880 610 950 560 L920 640 Q850 700 770 680 Q600 640 500 580 Z", GO);
    d.curva("M700 776 Q860 760 985 610 L1046 640 L962 800 L740 806 Z", B); d.curva("M740 806 L730 790 Q880 780 1000 660 L1046 640 L962 800 Z", BS);
    // Asiento, cola y stop
    d.curva("M130 356 Q250 312 390 346 Q440 396 530 398 Q610 402 650 452 L600 480 L240 420 Z", N); d.trazoLinea("M170 356 Q270 332 384 360 Q440 412 530 414", COLOR.brillo, 7);
    d.trazoLinea("M96 366 Q110 330 180 326 L270 330", M, 20);
    d.curva("M56 372 Q90 350 170 362 Q400 398 610 474 L470 512 L160 492 Q70 460 56 372 Z", B); d.curva("M70 424 Q300 470 540 494 L470 512 L160 492 Q96 474 70 424 Z", BS);
    d.figura([[56, 374], [196, 396], [150, 436], [72, 424]], "#e6372e"); d.figura([[440, 432], [606, 474], [490, 484]], "#2b3036"); d.linea([[300, 440], [410, 460]], COLOR.azul, 9);
    // Horquilla y guardabarro: siguen a la llanta
    d.linea([[1090, 520], [dx, dy]], N, 34); d.circulo(dx, dy, 26, O);
    c.save(); c.translate(dx - 1200, dy - 700); d.curva("M1046 600 Q1090 500 1200 500 Q1340 520 1392 640 Q1300 570 1220 556 L1206 660 L1172 660 L1160 560 Q1100 560 1046 600 Z", B); d.curva("M1206 660 L1220 556 Q1300 570 1392 640 Q1300 548 1200 540 L1190 660 Z", BS); c.restore();
    // Frente: escudo por dentro, carenado, farola y vidrio
    d.curva("M870 262 L960 226 L1060 520 L1010 640 L930 640 L950 470 Z", N);
    d.curva("M940 236 L1060 214 Q1190 330 1252 478 L1214 562 L1120 584 L1024 560 Q960 400 940 236 Z", B); d.curva("M1024 560 Q1000 500 984 440 Q1090 540 1240 500 L1214 562 L1120 584 Z", BS);
    d.figura([[1120, 420], [1236, 452], [1240, 500], [1160, 492]], N); d.figura([[1142, 436], [1226, 460], [1228, 474], [1160, 460]], "#fff3cc"); d.linea([[1010, 476], [1050, 530]], COLOR.azul, 9); d.figura([[1046, 540], [1084, 560], [1066, 596]], "#ffb13d");
    d.curva("M1016 226 Q1030 130 1096 88 Q1166 190 1206 344 Q1130 270 1016 226 Z", "rgba(35,42,50,.88)"); d.trazoLinea("M1096 104 Q1146 184 1178 280", "rgba(255,255,255,.35)", 7);
    // Manubrio y espejo
    d.curva("M876 160 Q940 160 1030 214 L1000 250 L896 236 Z", "#2b3036"); d.linea([[930, 170], [956, 70]], N, 9); d.curva("M926 66 Q930 14 966 0 Q996 20 978 78 Z", N); d.linea([[806, 170], [884, 180]], N, 30);
  },

  // Multipropósito amarilla: pico largo sobre la farola, tanque alto, vidrio, parrilla y rines de aspas delgadas.
  // Medidas calcadas de una foto de lado.
  "La Abeja"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, metalSombra: MS, gris: G, oscuro: O, brillo: B } = COLOR, Y = "#ffd91a", YO = "#dcae08", P = "#24282d", Z = "#2546d8", c = d.c;
    // Portaplaca, stop y direccional
    d.figura([[70, 232], [168, 290], [112, 318], [84, 412], [48, 456], [26, 458], [66, 340], [56, 300]], N); d.linea([[74, 344], [44, 436]], B, 6);
    d.figura([[46, 214], [70, 222], [74, 246], [52, 238]], "#e6372e"); d.linea([[92, 297], [66, 300]], N, 9); d.curva("M46 294 Q56 286 72 292 L72 308 Q56 312 46 304 Z", "#ffb13d");
    // Brazo, cadena y amortiguador
    d.linea([[tx, ty], [475, 566]], N, 34); d.linea([[tx + 20, ty - 7], [470, 556]], B, 6); c.setLineDash([9, 10]); d.linea([[tx, ty + 46], [470, 596]], "#757f85", 6); c.setLineDash([]);
    d.linea([[455, 400], [392, 500]], N, 26); for (let i = 0; i < 5; i++) d.linea([[436 - i * 11, 412 + i * 17], [458 - i * 11, 424 + i * 17]], "#c9ced1", 6);
    d.circulo(tx, ty, 21, O); d.circulo(tx, ty, 11, M); d.linea([[318, 415], [356, 462], [470, 470]], N, 10); d.linea([[322, 412], [356, 438]], MS, 9);
    // Motor: cilindro parado y tapas color bronce
    d.figura([[596, 386], [716, 370], [752, 440], [742, 536], [700, 590], [566, 590], [556, 470]], "#23272b"); d.figura([[640, 398], [704, 388], [724, 470], [652, 480]], "#3a4046"); for (let i = 0; i < 4; i++) d.linea([[644 + i * 3, 412 + i * 18], [710 + i * 4, 402 + i * 18]], "#5b646b", 6);
    d.trazoLinea("M728 420 Q768 470 742 530 Q706 586 620 594 L470 594", "#30353a", 20);
    d.curva("M562 500 Q566 448 616 446 Q650 448 664 478 L712 492 Q722 530 700 562 Q640 584 574 572 Q560 540 562 500 Z", "#6a6152"); d.curva("M574 572 Q640 584 700 562 Q716 536 713 512 Q690 552 574 556 Z", "#4d463b");
    d.circulo(608, 500, 41, "#857a67"); d.circulo(608, 500, 30, "#6a6152"); d.linea([[590, 500], [626, 500]], "#857a67", 7); d.circulo(684, 522, 23, "#857a67"); d.circulo(684, 522, 13, "#4d463b");
    // Protector del motor
    d.figura([[432, 596], [664, 594], [760, 534], [754, 566], [690, 606], [560, 616], [444, 616]], N); d.figura([[688, 572], [742, 548], [720, 578], [694, 590]], O);
    // Mofle corto y negro
    d.curva("M498 602 Q440 604 396 594 L286 572 Q266 562 268 542 L290 482 Q300 468 326 470 L352 498 L440 548 Q490 572 498 602 Z", N); d.curva("M300 486 Q310 478 324 480 L344 502 L318 560 L284 552 Z", O); d.linea([[362, 516], [440, 560]], B, 8); d.circulo(284, 556, 9, G);
    // Tubos, placa gris del chasis y talonera
    d.figura([[600, 408], [640, 398], [552, 470], [560, 576], [528, 576], [496, 470]], "#70787d"); d.figura([[596, 420], [540, 466], [546, 560], [532, 560], [508, 474]], "#565d62");
    d.figura([[434, 482], [476, 470], [512, 508], [486, 532], [456, 520]], M); d.figura([[456, 520], [486, 532], [512, 508], [500, 500], [480, 518]], MS); d.linea([[462, 546], [516, 548]], G, 13);
    // Cola y costado
    d.curva("M44 212 L152 226 L300 270 L430 326 L600 350 L606 398 L500 470 L470 478 Q420 440 372 384 Q300 326 168 292 Z", N); d.curva("M372 340 L560 346 L600 366 L500 452 Q440 410 372 340 Z", P);
    d.curva("M226 276 L322 306 L372 366 L350 362 Q306 320 236 296 Z", Y); d.linea([[318, 316], [350, 352]], Z, 8);
    // Parrilla y asiento de dos niveles
    d.linea([[50, 210], [150, 224], [152, 246], [104, 238]], M, 11); d.linea([[54, 207], [148, 220]], "#fff", 4);
    d.curva("M170 222 Q180 210 236 212 Q304 218 338 262 Q300 276 232 264 Z", N); d.trazoLinea("M190 220 Q276 218 318 250", B, 6);
    d.curva("M246 278 Q330 262 400 284 Q470 292 528 258 L540 300 Q490 338 420 338 Q330 326 246 278 Z", "#14171a"); d.trazoLinea("M276 280 Q340 274 398 294 Q470 304 522 274", B, 6);
    // Tanque, con la zona de agarre de las rodillas
    d.figura([[476, 330], [596, 286], [716, 326], [716, 396], [560, 372]], P); for (let i = 0; i < 4; i++) d.linea([[560 + i * 36, 322 + i * 3], [578 + i * 36, 342 + i * 3]], B, 5);
    d.curva("M476 330 Q516 306 526 262 Q560 212 622 192 L760 202 L772 330 L716 332 L596 288 Z", Y); d.trazoLinea("M560 236 Q590 212 630 206", "rgba(255,255,255,.65)", 9); d.linea([[612, 190], [654, 193]], N, 9);
    // Horquilla: la parte de abajo sigue a la llanta
    d.linea([[846, 296], [898, 396]], M, 20); d.linea([[884, 372], [dx, dy]], N, 36); d.linea([[888, 392], [dx - 14, dy - 24]], B, 6); d.circulo(dx, dy, 22, O); d.circulo(dx, dy, 11, M);
    // Guardabarro de adelante: sigue a la llanta
    c.save(); c.translate(dx - 987, dy - 565); d.curva("M868 388 Q960 352 1084 394 Q1010 396 948 432 L966 470 L936 456 L898 402 Q858 440 836 500 L814 556 L798 552 Q808 440 868 388 Z", P); d.trazoLinea("M890 388 Q970 366 1050 388", O, 6); c.restore();
    d.circulo(892, 462, 13, "#ff8a1f");
    // Flanco: baja en punta hasta el motor
    d.figura([[790, 262], [852, 284], [838, 330], [792, 424], [772, 396]], P); for (let i = 0; i < 4; i++) d.linea([[806, 304 + i * 24], [830 - i * 6, 312 + i * 22]], B, 5);
    d.figura([[690, 236], [764, 206], [846, 262], [796, 300], [790, 352], [780, 458], [738, 426], [706, 326]], Y); d.figura([[738, 426], [706, 326], [714, 326], [746, 418], [782, 442], [780, 458]], YO);
    d.figura([[738, 318], [782, 326], [781, 334], [746, 328], [782, 404], [780, 420]], N); d.figura([[758, 336], [766, 337], [786, 376], [784, 392]], Z); d.numero(738, 284, 44, "250");
    // Farola, pico y vidrio
    d.figura([[826, 96], [872, 104], [914, 138], [904, 186], [940, 262], [880, 246], [822, 204]], P); d.figura([[886, 182], [922, 204], [948, 268], [906, 246]], "#fff3cc");
    d.curva("M742 204 L846 196 Q886 206 916 240 L1002 306 L884 292 L836 268 Z", Y); d.figura([[836, 268], [884, 292], [1002, 306], [980, 290], [886, 276], [800, 240]], YO); d.linea([[866, 228], [930, 268]], N, 7);
    d.curva("M836 8 Q850 12 862 40 L916 138 L866 100 Z", "rgba(214,238,246,.72)"); d.trazoLinea("M838 10 Q852 16 864 42 L916 136", "#fff", 5); d.linea([[884, 170], [904, 176]], N, 8); d.circulo(908, 177, 10, "#ffb13d");
    // Manubrio, cubremanos y espejo
    d.linea([[756, 152], [796, 176], [818, 214]], N, 15); d.linea([[742, 138], [736, 84]], N, 7); d.curva("M714 92 Q710 48 720 38 Q738 40 738 62 L734 88 Z", N); d.linea([[682, 156], [738, 150]], N, 25); d.curva("M698 142 Q740 128 766 140 L758 162 L708 174 Z", P);
  },

  // Doble propósito grande y clásica: asiento largo, tapas blancas, mofle plateado alto, fuelles y guardabarro alto.
  "La Tomba"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, metalSombra: MS, gris: G, oscuro: O, brillo: B, sombraBlanco: SB } = COLOR, W = "#fff", Z = "#2350b8", ZO = "#183a8a", c = d.c;
    // Portaplaca, guardabarro de atrás, stop y direccional
    d.figura([[62, 500], [118, 506], [98, 586], [46, 578]], N); d.curva("M66 478 Q160 456 280 468 L330 528 L150 520 Z", W); d.curva("M66 478 L150 520 L330 528 L316 510 Q170 508 66 478 Z", SB);
    d.figura([[58, 436], [100, 434], [106, 484], [64, 486]], "#e6372e"); d.figura([[100, 446], [126, 448], [126, 476], [104, 476]], "#ffb13d"); d.linea([[126, 446], [250, 450], [290, 486]], M, 11);
    // Brazo de aluminio y cadena
    d.figura([[tx - 14, ty - 24], [478, 696], [500, 712], [498, 752], [tx - 4, ty + 26]], M); d.figura([[tx - 6, ty + 10], [498, 736], [498, 752], [tx - 4, ty + 26]], MS); c.setLineDash([10, 11]); d.linea([[tx, ty - 58], [490, 690]], "#757f85", 7); d.linea([[tx, ty + 60], [490, 772]], "#757f85", 7); c.setLineDash([]);
    d.circulo(tx + 4, ty, 20, O); d.circulo(tx + 4, ty, 10, M); d.linea([[470, 560], [400, 690]], N, 30); for (let i = 0; i < 5; i++) d.linea([[446 - i * 11, 582 + i * 20], [470 - i * 11, 592 + i * 20]], G, 7);
    // Chasis
    d.linea([[812, 470], [776, 700], [720, 818], [540, 822]], O, 18); d.linea([[572, 556], [506, 716], [528, 812]], G, 30); d.linea([[566, 566], [504, 712]], M, 10); for (const [x, y] of [[518, 700], [510, 736], [518, 772]]) d.circulo(x, y, 8, O);
    // Cilindro grande con aletas
    d.figura([[598, 562], [738, 566], [728, 694], [604, 690]], "#3a4046"); for (let i = 0; i < 6; i++) d.linea([[602, 578 + i * 18], [738 - i * 2, 584 + i * 18]], G, 8); d.figura([[628, 552], [712, 552], [706, 576], [634, 576]], O);
    // Motor plateado
    d.curva("M544 730 Q548 676 612 670 L700 684 Q748 700 744 756 Q734 808 668 818 L566 816 Q540 790 544 730 Z", "#9aa3a8"); d.curva("M544 760 Q560 800 640 798 Q716 796 744 748 Q738 808 668 818 L566 816 Q544 794 544 760 Z", "#757f85");
    d.circulo(604, 746, 50, M); d.circulo(604, 746, 38, "#b9c1c5"); d.circulo(690, 750, 31, M); d.circulo(690, 750, 19, "#9aa3a8"); d.linea([[528, 812], [586, 814]], N, 17);
    // Exhosto: sale adelante, da la vuelta y sube al mofle
    d.trazoLinea("M728 604 Q800 716 752 728 Q712 690 640 676 Q540 660 440 636 L280 580", "#6b625c", 24); d.trazoLinea("M724 700 Q690 682 624 672", M, 26); for (const x of [648, 700]) d.circulo(x, x === 648 ? 678 : 690, 5, O);
    d.linea([[112, 528], [290, 580]], MS, 62); d.linea([[114, 520], [292, 572]], M, 46); d.linea([[118, 508], [286, 558]], W, 8); d.linea([[86, 520], [98, 524]], O, 40); for (let i = 0; i < 3; i++) d.linea([[196 + i * 22, 566 + i * 6], [222 + i * 22, 536 + i * 6]], N, 7);
    // Tapa lateral y asiento largo
    d.curva("M238 556 L306 502 L524 552 L536 580 Q470 622 404 644 Q350 646 318 628 Z", W); d.curva("M238 556 L318 628 Q350 646 404 644 Q470 622 536 580 L528 566 Q440 612 390 620 Q330 622 238 556 Z", SB); d.linea([[438, 606], [488, 584]], N, 9); d.numero(392, 576, 44, "650", Z);
    d.curva("M262 464 Q400 490 500 474 Q580 442 640 374 L676 384 Q640 490 566 562 Q420 530 296 508 Q264 496 262 464 Z", "#23272c"); d.trazoLinea("M284 478 Q410 504 508 488 Q590 456 644 394", B, 7);
    // Radiador de aceite y tanque con su rayo azul
    d.figura([[774, 520], [826, 486], [822, 596], [784, 648], [758, 600]], N); d.linea([[800, 530], [796, 610]], B, 7);
    d.curva("M652 388 Q704 366 764 374 Q808 414 820 482 L800 546 Q762 572 690 568 L556 554 Q616 484 652 388 Z", W); d.curva("M820 482 L800 546 Q762 572 690 568 L556 554 L570 538 Q700 556 768 540 Q800 520 808 452 Z", N);
    d.figura([[606, 500], [706, 452], [700, 482], [798, 430], [806, 470], [716, 526], [716, 500], [640, 530]], Z); d.figura([[640, 530], [716, 500], [716, 526], [806, 470], [808, 482], [708, 542], [708, 518]], ZO); d.linea([[690, 370], [730, 366]], N, 14);
    // Horquilla con fuelles: lo de abajo sigue a la llanta
    d.linea([[800, 366], [868, 540]], M, 26); d.linea([[806, 420], [842, 408]], N, 16); d.linea([[828, 474], [864, 462]], N, 16);
    d.linea([[930, 646], [dx, dy]], M, 32); d.linea([[926, 652], [dx - 10, dy - 6]], W, 7); d.linea([[866, 524], [932, 654]], N, 42); for (let i = 0; i < 7; i++) d.linea([[852 + i * 10, 544 + i * 19], [888 + i * 10, 528 + i * 19]], B, 5);
    d.circulo(dx, dy, 24, O); d.circulo(dx, dy, 12, M);
    // Guardabarro alto
    d.figura([[822, 506], [872, 520], [866, 566], [836, 632], [812, 610]], W); d.figura([[812, 610], [836, 632], [866, 566], [858, 560], [832, 604]], SB);
    d.curva("M836 508 Q880 478 950 488 Q1060 506 1120 584 Q1080 580 1010 556 Q940 540 872 552 Z", W); d.curva("M850 530 Q950 512 1034 540 Q1090 560 1120 584 Q1080 580 1010 556 Q940 540 872 552 Z", SB);
    // Farola con su careta
    d.curva("M806 322 L856 306 Q900 346 916 408 L904 478 L846 494 L820 430 Z", W); d.curva("M904 478 L846 494 L838 474 L892 456 L904 380 L916 408 Z", SB); d.figura([[858, 392], [908, 392], [906, 454], [866, 460]], N); d.figura([[870, 402], [906, 400], [902, 446], [876, 450]], "#fff3cc"); d.linea([[838, 340], [872, 372]], Z, 9);
    d.linea([[826, 474], [850, 482]], N, 9); d.circulo(842, 482, 13, "#ffb13d");
    // Relojes, manubrio y espejo
    d.curva("M786 338 Q790 306 826 304 L846 328 L816 362 Z", N); d.linea([[812, 384], [784, 340], [720, 318]], N, 13); d.linea([[738, 316], [756, 236]], N, 7); d.curva("M736 236 Q730 190 756 172 Q782 182 776 226 L764 244 Z", N); d.curva("M746 228 Q742 200 756 184 Q770 194 766 222 Z", "#c9eef6"); d.linea([[648, 312], [722, 318]], N, 27);
  },
};
