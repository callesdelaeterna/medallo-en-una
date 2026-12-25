/* MOTOS: los dibujos de La Gigante y La Cien, calcados de referencias/juego-5-motos.png.
   (La 450 está en dibujo.js.) ESTILO_MOTOS dice dónde quedan los ejes del dibujo,
   cómo son las llantas y dónde se sienta y se agarra el piloto (en metros desde el eje trasero). */

const ESTILO_MOTOS = {
  "La 450":     { eje: [300, 664], px: 904 / 1.475, tacos: true,  aro: "#d2d9dc", cadera: [.30, .87], mano: [.88, 1.0], pie: [.60, .13] },
  "La Gigante": { eje: [297, 804], px: 966 / 1.575, tacos: true,  aro: "#c79a3a", cadera: [.38, .74], mano: [.88, 1.03], pie: [.55, .10] },
  "La Cien":    { eje: [299, 753], px: 865 / 1.235, tacos: false, aro: "#d2d9dc", cadera: [.24, .74], mano: [.75, .82], pie: [.50, .07] },
};

// d: el Dibujo. (tx,ty) y (dx,dy): centros de las llantas en las medidas de la imagen.
const DIBUJO_MOTOS = {
  "La Gigante"(d, tx, ty, dx, dy) {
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
    d.figura([[641, 437], [808, 461], [910, 510], [898, 558], [750, 527], [686, 505], [689, 490]], A); d.numero(745, 377, 50, "1100");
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
};
