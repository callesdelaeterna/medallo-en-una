/* MOTOS 2: La Veterana, La Parcera, La Rana, La Patrona y La Llorona (el cuatrimoto).
   Calcadas de fotos, sin marcas ni logos. El eje de atrás va en (300,700) y el de adelante en (1200,700).
   Lo mismo que en motos.js: ESTILO_MOTOS dice cómo son las llantas y dónde se sienta el piloto. */

Object.assign(ESTILO_MOTOS, {
  "La Veterana": { eje: [300, 700], px: 900 / 1.42, tacos: true,  aro: "#d2d9dc", cadera: [.32, .65], mano: [.83, .80], pie: [.47, -.02] },
  "La Parcera":  { eje: [300, 700], px: 900 / 1.27, tacos: false, aro: "#2b3036", cadera: [.22, .64], mano: [.72, .68], pie: [.48, .02] },
  "La Rana":     { eje: [300, 700], px: 900 / 1.39, tacos: true,  aro: "#dfe3e4", cadera: [.31, .73], mano: [.83, .79], pie: [.50, .02] },
  "La Patrona":  { eje: [300, 700], px: 900 / 1.59, tacos: false, aro: "#d2d9dc", cadera: [.34, .65], mano: [.77, .86], pie: [.84, -.02] },
  "La Llorona":  { eje: [300, 700], px: 900 / 1.28, gorda: true, cuatro: true, aro: "#d2d9dc", cadera: [.30, .70], mano: [.71, .79], pie: [.44, .0] }
});

// Amortiguador con su resorte, de un punto a otro.
function resorte(d, x1, y1, x2, y2, ancho, fondo, color, vueltas = 7) {
  const l = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / l * ancho / 2, ny = (x2 - x1) / l * ancho / 2;
  d.linea([[x1, y1], [x2, y2]], fondo, ancho * .5);
  for (let i = 1; i < vueltas; i++) { const f = i / vueltas, x = x1 + (x2 - x1) * f, y = y1 + (y2 - y1) * f; d.linea([[x - nx, y - ny - 4], [x + nx, y + ny + 4]], color, ancho * .2); }
}
function cadena(d, tx, ty, x, y, r = 40) { const c = d.c; c.setLineDash([11, 12]); d.linea([[tx, ty - 60], [x, y - r]], "#757f85", 7); d.linea([[tx, ty + 60], [x, y + r]], "#757f85", 7); c.setLineDash([]); }

Object.assign(DIBUJO_MOTOS, {
  /* ---------- La Veterana: la quinientos setentera ---------- */
  "La Veterana"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, metalSombra: MS, gris: G, oscuro: O, brillo: B } = COLOR, W = "#fbfaf6", WS = "#d6d3ca", R = "#c9252f", RO = "#931a22";
    // Guardabarro de atrás, agarradera y mofle corto
    d.curva("M140 468 Q240 420 336 430 L476 486 L440 508 Q300 446 140 468 Z", W); d.curva("M140 468 Q300 436 452 500 L440 508 Q300 446 140 468 Z", WS);
    d.linea([[236, 418], [300, 442], [372, 484]], N, 13); d.linea([[284, 522], [392, 524]], N, 46); d.linea([[290, 508], [386, 510]], B, 7); d.linea([[392, 526], [480, 528]], O, 26);
    // Brazo, cadena y amortiguadores
    d.linea([[tx, ty], [560, 736]], "#2b3036", 32); d.linea([[tx, ty - 8], [556, 727]], B, 6); cadena(d, tx, ty, 560, 720); d.circulo(tx, ty, 26, O); d.circulo(tx, ty, 12, M); resorte(d, 470, 526, tx + 62, ty - 22, 44, N, G, 9);
    // Chasis
    d.trazoLinea("M906 476 L884 600 Q870 740 760 772 L560 778 Q500 770 480 716", N, 24); d.linea([[470, 500], [552, 744]], N, 20);
    // Motor grande con aletas
    d.figura([[722, 486], [856, 486], [840, 626], [738, 626]], "#23272c"); for (let i = 0; i < 9; i++) d.linea([[724 + i * 1.5, 500 + i * 13], [852 - i * 1.5, 500 + i * 13]], i % 2 ? M : G, 5); d.figura([[744, 470], [838, 470], [844, 494], [736, 494]], O);
    d.curva("M600 660 Q640 610 720 618 L826 628 Q850 690 812 742 L640 758 Q590 720 600 660 Z", "#2b3036"); d.circulo(692, 688, 58, N); d.circulo(692, 688, 47, B); d.circulo(692, 688, 38, "#23272c"); d.circulo(786, 672, 27, O); d.circulo(786, 672, 14, G);
    d.trazoLinea("M842 540 Q914 548 894 632 Q872 744 770 782 L600 784", "#33393f", 25); d.trazoLinea("M846 534 Q904 540 886 620", G, 6); d.figura([[664, 500], [716, 506], [712, 566], [660, 566]], O); d.linea([[596, 734], [664, 740]], M, 13);
    // Parrilla negra del exhosto
    d.figura([[470, 576], [492, 582], [548, 742], [486, 738], [434, 650]], "#23272c"); for (let i = 0; i < 6; i++) d.linea([[458 + i * 5, 626 + i * 17], [498 + i * 6, 626 + i * 17]], O, 5);
    // Tapa lateral: óvalo negro con marco blanco
    d.curva("M456 490 L658 484 Q668 584 614 630 Q552 652 512 598 Q498 530 456 490 Z", W); d.curva("M500 552 Q512 494 576 494 Q648 496 648 556 Q640 626 576 628 Q520 622 500 552 Z", N); d.circulo(530, 604, 9, M);
    // Tanque: blanco con su franja roja
    d.curva("M656 424 Q750 366 876 334 Q934 342 944 392 Q940 436 906 482 L666 484 Q648 452 656 424 Z", W); d.curva("M666 484 L664 468 Q800 476 912 450 L906 482 Z", WS);
    d.curva("M670 428 Q770 380 904 372 Q932 382 924 408 L892 446 L668 462 Z", R); d.curva("M668 462 L669 450 Q800 446 906 428 L892 446 Z", RO); d.figura([[800, 390], [874, 377], [850, 451], [780, 455]], N); d.numero(828, 418, 38, "500", "#fff");
    d.linea([[848, 340], [884, 334]], N, 16);
    // Asiento largo
    d.curva("M282 420 Q292 366 320 364 Q480 404 656 407 Q674 410 664 440 L652 488 L410 490 Q340 474 282 432 Z", "#23272c"); d.trazoLinea("M306 384 Q470 422 650 424", B, 8);
    // Horquilla larga
    d.linea([[914, 256], [1086, 520]], M, 27); d.linea([[908, 262], [1080, 526]], MS, 6); d.linea([[904, 296], [954, 272]], N, 19); d.linea([[972, 402], [1020, 372]], N, 19); d.linea([[1084, 518], [dx, dy]], MS, 38); d.linea([[1080, 520], [dx - 8, dy - 6]], M, 16); d.circulo(1084, 518, 21, N); d.circulo(dx, dy, 30, N); d.circulo(dx, dy, 13, M);
    // Guardabarro alto adelante
    d.curva("M900 598 Q916 478 1000 420 Q1096 360 1256 388 Q1140 392 1052 430 Q966 478 924 594 Z", W); d.curva("M912 596 Q946 474 1040 420 Q1130 376 1256 388 Q1140 392 1052 430 Q966 478 924 594 Z", WS);
    d.linea([[932, 278], [896, 218], [860, 204]], M, 13); d.trazoLinea("M812 344 Q800 240 890 214", N, 5); d.linea([[816, 192], [872, 196]], N, 28);
  },

  /* ---------- La Parcera: la del trabajo, la que todos han tenido ---------- */
  "La Parcera"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, metalSombra: MS, gris: G, oscuro: O, brillo: B } = COLOR, P = "#34303e", PO = "#201d27", A = "#8f55c9";
    // Guardabarro, stop y agarradera
    d.curva("M104 410 L210 424 Q170 512 96 566 L44 548 Q86 480 104 410 Z", "#23272c"); d.figura([[62, 390], [112, 392], [118, 424], [72, 424]], "#e6372e"); d.linea([[92, 440], [66, 446]], N, 9); d.circulo(60, 447, 13, "#ffb13d"); d.trazoLinea("M250 392 Q120 376 92 342 Q98 326 150 330 L230 344", N, 13);
    // Brazo, cadena y amortiguadores dobles
    d.linea([[tx, ty], [556, 690]], "#2b3036", 32); d.linea([[tx, ty - 8], [552, 681]], B, 6); cadena(d, tx, ty, 556, 690, 34); resorte(d, 258, 444, tx - 14, ty - 26, 40, N, O, 9); d.circulo(tx, ty, 23, O); d.circulo(tx, ty, 11, M);
    // Chasis
    d.trazoLinea("M896 400 L852 560 Q830 700 780 742 L560 748", N, 22); d.linea([[470, 440], [556, 740]], N, 20);
    // Motor
    d.figura([[640, 466], [786, 476], [772, 604], [650, 600]], "#2b3036"); for (let i = 0; i < 8; i++) d.linea([[640 + i * 1.5, 482 + i * 15], [784 - i * 1.5, 490 + i * 14]], i % 2 ? G : O, 5); d.figura([[660, 448], [772, 456], [782, 484], [644, 478]], O);
    d.curva("M498 650 Q506 586 600 582 L770 594 Q806 650 772 712 L580 732 Q504 716 498 650 Z", O); d.curva("M498 660 Q560 716 770 684 Q790 690 772 712 L580 732 Q504 716 498 660 Z", "#30353a"); d.circulo(574, 654, 48, "#30353a"); d.circulo(574, 654, 37, "#5c666c"); d.circulo(700, 650, 30, "#30353a"); d.circulo(700, 650, 18, "#5c666c"); d.figura([[588, 510], [640, 514], [636, 566], [586, 562]], G);
    // Exhosto con su mofle cromado
    d.trazoLinea("M786 512 Q868 540 838 660 Q806 770 660 768 L420 742", "#33393f", 25); d.linea([[62, 676], [400, 738]], O, 54); d.linea([[62, 664], [392, 725]], M, 32); d.linea([[72, 657], [380, 713]], "#fff", 6); d.linea([[556, 754], [612, 754]], N, 15);
    // Tapa lateral
    d.curva("M286 426 L566 436 L546 566 Q506 586 440 546 Q370 498 286 426 Z", P); d.curva("M286 426 Q370 498 440 546 Q506 586 546 566 L549 546 Q500 556 450 524 Q380 480 320 428 Z", PO); d.figura([[318, 442], [388, 446], [430, 480], [376, 474]], A); d.numero(500, 494, 38, "125", "#fff");
    // Asiento
    d.curva("M100 380 Q104 350 200 350 Q330 344 420 372 Q500 394 572 372 L570 432 L300 432 Q180 420 100 396 Z", "#23272c"); d.trazoLinea("M124 366 Q320 352 420 386 Q500 406 566 388", B, 8);
    // Tanque
    d.curva("M546 430 Q552 336 684 296 Q800 272 884 300 Q912 340 886 398 Q864 440 800 446 L560 446 Z", P); d.curva("M546 432 Q700 440 820 414 Q870 400 900 350 Q900 380 886 398 Q864 440 800 446 L560 446 Z", PO); d.trazoLinea("M610 346 Q690 304 800 298", "rgba(255,255,255,.35)", 8);
    d.curva("M566 420 Q690 408 790 344 L866 330 Q800 408 700 428 Z", A); d.linea([[740, 290], [788, 284]], M, 13);
    // Horquilla
    d.linea([[934, 326], [1072, 520]], M, 26); d.linea([[1066, 512], [dx, dy]], "#23272c", 38); d.linea([[1064, 520], [dx - 10, dy - 6]], B, 7); d.circulo(dx, dy, 23, O); d.circulo(dx, dy, 11, M);
    // Guardabarro: va con la llanta
    const c = d.c; c.save(); c.translate(dx - 1200, dy - 700); d.curva("M976 604 Q1020 466 1186 454 Q1340 456 1412 572 Q1310 494 1190 490 Q1070 498 1006 612 Z", P); d.curva("M990 608 Q1050 480 1190 474 Q1320 476 1412 572 Q1310 494 1190 490 Q1070 498 1006 612 Z", PO); c.restore();
    // Farola redonda, relojes, manubrio y espejo
    d.linea([[930, 336], [1000, 334]], N, 20); d.linea([[944, 404], [962, 410]], N, 9); d.circulo(968, 410, 14, "#ffb13d"); d.circulo(1012, 334, 62, N); d.curva("M1022 276 Q1084 290 1082 338 Q1078 384 1024 392 Q1048 334 1022 276 Z", "#fff3cc"); d.trazoLinea("M1022 276 Q1084 290 1082 338 Q1078 384 1024 392", M, 7);
    d.circulo(956, 260, 30, N); d.circulo(960, 254, 18, O); d.linea([[930, 322], [906, 250], [846, 222]], N, 13); d.linea([[884, 236], [872, 146]], N, 7); d.curva("M806 128 Q816 92 870 96 Q904 110 888 140 Q850 156 806 128 Z", N); d.linea([[790, 222], [850, 222]], N, 27);
  },

  /* ---------- La Rana: dos tiempos, verde y brincona ---------- */
  "La Rana"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, metalSombra: MS, gris: G, oscuro: O, brillo: B } = COLOR, V = "#5fae2e", VO = "#437f1f", L = "#5b58ab", LO = "#403e80", W = "#fff", c = d.c;
    // Portaplaca largo, stop y parrilla
    d.curva("M122 318 L226 324 Q160 420 132 500 L78 612 L58 602 Q78 440 122 318 Z", N); d.figura([[90, 322], [128, 322], [128, 370], [90, 370]], "#e6372e"); d.figura([[148, 288], [168, 288], [168, 322], [148, 322]], "#ffb13d"); d.trazoLinea("M178 306 L190 268 L306 266 L322 316", M, 10);
    d.linea([[250, 396], [350, 410]], MS, 34); d.linea([[252, 388], [346, 402]], M, 14); d.circulo(248, 395, 12, N);
    d.curva("M122 306 Q230 288 320 316 L420 364 L340 396 Q260 332 122 322 Z", V); d.curva("M122 322 Q250 320 352 386 L340 396 Q260 332 122 322 Z", VO);
    // Brazo de aluminio y cadena
    d.figura([[tx - 14, ty - 22], [610, 616], [640, 640], [636, 680], [tx, ty + 26]], M); d.figura([[tx, ty + 8], [636, 664], [636, 680], [tx, ty + 26]], MS); cadena(d, tx, ty, 620, 660, 34); d.circulo(tx, ty, 22, O); d.circulo(tx, ty, 10, M); d.linea([[250, 612], [440, 606]], N, 16);
    // Chasis verde
    d.linea([[486, 486], [604, 640]], V, 24); d.linea([[486, 520], [480, 590], [560, 640]], V, 15); d.trazoLinea("M900 480 L846 640 Q820 700 760 702 L640 700", VO, 20);
    // Motor de dos tiempos y su barriga
    d.figura([[704, 462], [830, 462], [838, 580], [700, 570]], "#3a4046"); for (let i = 0; i < 6; i++) d.linea([[706, 480 + i * 16], [830, 480 + i * 16]], G, 6);
    d.curva("M636 620 Q650 560 726 560 L838 580 Q850 640 820 684 Q740 716 656 696 Q630 670 636 620 Z", "#5c666c"); d.curva("M638 650 Q720 700 834 646 Q832 668 820 684 Q740 716 656 696 Q638 676 638 650 Z", O); d.circulo(708, 630, 44, G); d.circulo(708, 630, 32, M); d.circulo(792, 628, 26, G);
    d.trazoLinea("M836 520 Q900 560 876 640", "#23272c", 36); d.trazoLinea("M876 636 Q850 700 780 690", "#23272c", 26); d.linea([[572, 714], [640, 716]], M, 13); d.linea([[684, 424], [606, 612], [622, 690]], V, 24); d.linea([[690, 428], [614, 612]], VO, 6);
    // Tapa negra y tapa blanca
    d.figura([[546, 398], [664, 424], [612, 560], [530, 540], [482, 488]], "#23272c"); d.linea([[560, 452], [606, 464]], O, 6); d.linea([[552, 480], [598, 492]], O, 6);
    d.curva("M310 446 Q340 384 382 358 L564 402 L486 506 Q400 502 332 474 Z", W); d.curva("M310 446 L332 474 Q400 502 486 506 L500 488 Q400 482 310 446 Z", "#d8dadb"); d.figura([[366, 430], [452, 446], [430, 468], [350, 450]], L); d.circulo(420, 392, 7, O);
    // Asiento morado
    d.curva("M318 306 Q322 274 356 288 Q480 344 600 344 Q690 334 746 296 L716 372 Q650 410 560 402 L392 360 L318 326 Z", L); d.curva("M392 360 L560 402 Q650 410 716 372 L728 342 Q650 384 560 376 Q450 362 330 316 L318 326 Z", "#2b2f36"); d.trazoLinea("M352 302 Q480 358 600 358", "#7d7ac9", 6);
    // Tanque y costados
    d.curva("M650 432 Q680 366 742 292 Q790 248 856 254 L912 284 Q946 340 940 400 L912 484 Q780 470 650 432 Z", V); d.curva("M650 432 L664 408 Q780 446 924 446 L912 484 Q780 470 650 432 Z", VO); d.figura([[846, 470], [914, 478], [902, 580], [852, 546]], "#23272c");
    d.curva("M846 330 Q884 296 922 318 Q960 346 948 404 L908 470 Q930 384 846 330 Z", L); d.curva("M846 330 Q930 384 908 470 L894 462 Q904 392 832 344 Z", W); d.linea([[784, 254], [840, 250]], N, 12); d.numero(764, 388, 44, "125", "#ffe14d");
    // Horquilla con fuelle morado
    d.linea([[924, 216], [1012, 392]], M, 27); d.linea([[944, 262], [984, 246]], N, 16); d.linea([[1084, 524], [dx, dy]], W, 38); d.linea([[1094, 534], [dx + 10, dy - 6]], "#d8dadb", 9); d.linea([[1006, 380], [1088, 534]], L, 44); for (let i = 0; i < 9; i++) d.linea([[992 + i * 9.4, 402 + i * 17], [1032 + i * 9.4, 382 + i * 17]], LO, 5);
    // Tapa blanca del disco: sigue a la llanta
    d.circulo(dx, dy, 90, W); d.circulo(dx, dy, 78, "#eceeee"); for (let i = 0; i < 4; i++) d.linea([[dx - 24 + i * 20, dy - 62], [dx - 14 + i * 20, dy - 36]], O, 8); d.circulo(dx, dy, 15, G);
    // Guardabarro alto
    d.curva("M898 584 Q912 480 1000 402 L1040 432 Q960 490 924 578 Z", V); d.curva("M924 578 Q960 490 1040 432 L1026 420 Q944 482 912 580 Z", VO); d.curva("M1012 410 Q1090 336 1200 344 Q1300 362 1342 428 Q1230 386 1130 384 Q1070 386 1030 436 Z", V); d.curva("M1030 436 Q1070 386 1130 384 Q1230 386 1342 428 Q1230 366 1120 368 Q1060 374 1020 422 Z", VO);
    // Careta con farola
    d.curva("M930 178 Q1000 168 1052 246 L1048 296 L1004 320 L948 300 Q918 240 930 178 Z", V); d.curva("M1048 296 L1004 320 L948 300 L942 284 L1000 300 L1050 270 Z", VO); d.figura([[1006, 214], [1046, 250], [1044, 286], [1006, 292]], "#fff3cc"); d.figura([[940, 176], [980, 184], [1000, 212], [958, 220]], N); d.circulo(990, 240, 13, "#ffb13d");
    d.linea([[930, 226], [900, 196], [870, 192]], N, 13); d.linea([[876, 188], [852, 100]], N, 7); d.curva("M826 86 Q820 20 846 6 Q866 30 862 96 L848 108 Z", N); d.linea([[822, 194], [880, 192]], N, 27);
  },

  /* ---------- La Patrona: la clásica de dos pistones, pa'l pique ---------- */
  "La Patrona"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, metalSombra: MS, gris: G, oscuro: O, brillo: B } = COLOR, W = "#f7f3ea", WS = "#cfc9ba", R = "#cf2a30", A = "#2746a8", c = d.c;
    // Chasis
    d.trazoLinea("M914 440 L880 690 Q872 786 820 796 L520 800 Q470 780 456 640", N, 22); d.linea([[tx, ty], [540, 716]], N, 30);
    // Amortiguador cromado
    resorte(d, 404, 530, tx + 22, ty - 24, 46, O, M, 10); d.circulo(tx, ty, 24, G);
    // Los dos cilindros en V, con sus aletas
    for (const [x, y, g] of [[668, 566, -.4], [802, 566, .4]]) {
      c.save(); c.translate(x, y); c.rotate(g); d.figura([[-52, -96], [52, -96], [46, 82], [-46, 82]], "#23272c"); for (let i = 0; i < 8; i++) d.linea([[-50, -52 + i * 17], [50, -52 + i * 17]], i % 2 ? M : G, 6); d.figura([[-56, -104], [56, -104], [60, -62], [-60, -62]], M); d.linea([[-50, -92], [50, -92]], "#fff", 6); c.restore();
    }
    // Cárter, caja y tapas cromadas
    d.curva("M498 706 Q520 654 600 656 L800 650 Q864 670 864 726 Q850 786 780 788 L560 786 Q500 766 498 706 Z", "#5c666c"); d.curva("M500 730 Q600 772 864 730 Q850 786 780 788 L560 786 Q506 770 500 730 Z", O);
    d.curva("M654 684 Q670 636 734 640 Q800 654 790 694 Q760 730 700 724 Q660 716 654 684 Z", M); d.curva("M656 694 Q720 716 790 692 Q762 730 700 724 Q662 716 656 694 Z", MS); d.circulo(712, 680, 14, O); d.circulo(546, 704, 38, G); d.circulo(546, 704, 26, M); d.circulo(812, 728, 40, MS); d.circulo(812, 728, 29, M);
    for (const [x1, y1, x2, y2] of [[668, 536, 706, 650], [696, 530, 722, 648], [812, 536, 752, 650], [784, 530, 738, 648]]) d.linea([[x1, y1], [x2, y2]], "#eef2f3", 9);
    // Exhosto largo
    d.trazoLinea("M856 560 Q900 620 850 670 Q770 740 690 742 L330 740", M, 23); d.trazoLinea("M650 610 Q600 650 540 700 L430 736", MS, 19); d.linea([[74, 736], [340, 740]], MS, 40); d.linea([[74, 730], [340, 733]], M, 24); d.linea([[84, 724], [330, 727]], "#fff", 5); d.circulo(70, 736, 13, N); d.linea([[770, 752], [840, 752]], N, 15);
    // Filtro de aire redondo
    d.circulo(716, 500, 56, MS); d.circulo(716, 500, 48, M); d.circulo(716, 500, 26, G); d.circulo(716, 500, 17, M);
    // Tanque de aceite
    d.figura([[468, 534], [544, 524], [540, 600], [474, 610]], M); d.figura([[468, 584], [542, 576], [540, 600], [474, 610]], MS); d.linea([[482, 548], [532, 542]], "#fff", 6);
    // Cola en punta, con sus rayas
    d.curva("M140 520 Q150 466 262 404 L280 456 L430 476 L424 536 Q380 548 340 526 Q240 508 146 534 Z", W); d.curva("M140 520 Q280 488 426 514 L424 536 Q380 548 340 526 Q240 508 146 534 Z", WS); d.curva("M164 468 Q214 440 262 404 L272 452 Q214 454 164 468 Z", A); d.linea([[156, 492], [290, 478], [404, 482]], R, 8); d.figura([[132, 498], [152, 492], [154, 526], [138, 530]], "#e6372e");
    d.curva("M424 484 Q540 520 648 456 L650 478 Q540 542 424 520 Z", W); d.figura([[420, 516], [456, 522], [488, 652], [456, 658]], W);
    // Asiento con respaldo bajito
    d.curva("M254 408 Q340 390 430 408 Q470 440 540 434 Q600 424 650 400 L654 444 Q560 492 456 488 L300 462 L264 450 Z", "#23272c"); d.trazoLinea("M270 420 Q360 404 424 422 Q470 454 540 450 Q600 440 646 418", B, 8);
    // Tanque gota
    d.curva("M640 454 Q720 366 862 334 Q924 340 934 396 Q934 442 906 464 Q780 444 640 454 Z", W); d.curva("M640 454 L654 440 Q790 424 930 420 Q926 448 906 464 Q780 444 640 454 Z", WS); d.curva("M688 412 Q756 354 842 352 Q776 372 688 412 Z", A); d.curva("M676 432 Q770 402 846 398 L822 420 Z", R); d.numero(790, 388, 30, "74", N); d.linea([[836, 334], [872, 326]], M, 14);
    // Horquilla y farola
    d.linea([[966, 256], [1090, 474]], M, 30); d.linea([[960, 262], [1082, 476]], "#fff", 6); d.linea([[952, 276], [1002, 252]], O, 17); d.linea([[1006, 376], [1056, 350]], O, 17);
    d.circulo(1036, 306, 46, MS); d.curva("M1042 262 Q1086 270 1084 310 Q1078 346 1044 350 Q1062 306 1042 262 Z", "#fff3cc"); d.trazoLinea("M984 278 Q1020 246 1076 262", M, 12);
    // Guardabarro adelante: va con la llanta
    c.save(); c.translate(dx - 1200, dy - 700); d.curva("M974 726 Q966 580 1070 510 Q1210 440 1352 536 L1336 548 Q1204 474 1096 546 Q1006 610 1000 726 Z", W); d.curva("M988 726 Q986 596 1086 528 Q1210 456 1352 536 L1336 548 Q1204 474 1096 546 Q1006 610 1000 726 Z", WS); c.restore();
    d.linea([[1086, 468], [dx, dy]], MS, 42); d.linea([[1082, 474], [dx - 10, dy - 6]], M, 20); d.figura([[1104, 512], [1122, 506], [1136, 542], [1118, 550]], "#ff8a1f"); d.circulo(dx, dy, 34, M); d.circulo(dx, dy, 17, G);
    // Manubrio alto y espejo
    d.trazoLinea("M962 262 Q900 160 846 146 Q820 150 776 184", M, 14); d.linea([[822, 152], [776, 112]], M, 7); d.circulo(756, 92, 32, MS); d.circulo(756, 92, 24, "#c9eef6"); d.linea([[718, 230], [776, 186]], N, 27);
  },

  /* ---------- La Llorona: el cuatrimoto de dos tiempos que chilla ---------- */
  "La Llorona"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, metalSombra: MS, gris: G, oscuro: O, brillo: B } = COLOR, Z = "#2140cf", ZO = "#152a92", W = "#fff";
    // Mofles que salen por la cola
    d.linea([[96, 452], [270, 486]], O, 40); d.linea([[96, 444], [266, 477]], M, 22); d.circulo(92, 450, 11, N);
    // Eje de atrás, brazo y cadena
    d.linea([[tx, ty], [600, 690]], MS, 34); d.linea([[tx, ty - 8], [596, 680]], M, 12); cadena(d, tx, ty, 610, 680, 34); d.circulo(tx, ty, 30, O); d.circulo(tx, ty, 14, M);
    // Brazos de adelante, amortiguador y defensa
    d.linea([[930, 706], [dx, dy + 6]], MS, 19); d.linea([[950, 650], [dx, dy - 22]], M, 15); d.trazoLinea("M960 716 L1280 640 Q1420 610 1424 540 L1376 520", MS, 17); d.linea([[1290, 624], [1410, 556]], M, 26);
    // Motor de dos cilindros, chasis plateado y exhostos
    d.figura([[640, 470], [840, 470], [850, 640], [630, 640]], "#23272c"); for (let i = 0; i < 5; i++) d.linea([[668, 500 + i * 17], [800, 500 + i * 17]], G, 6);
    d.curva("M590 650 Q600 596 690 598 L846 610 Q870 670 830 716 L640 728 Q590 706 590 650 Z", "#5c666c"); d.curva("M592 668 Q700 710 850 668 Q850 694 830 716 L640 728 Q594 708 592 668 Z", O); d.circulo(676, 660, 40, G); d.circulo(676, 660, 28, M); d.circulo(776, 660, 30, G); d.circulo(776, 660, 18, "#5c666c");
    d.trazoLinea("M830 510 Q960 520 930 620 Q880 710 760 690", "#8f9aa1", 40); d.trazoLinea("M836 500 Q940 508 918 604", M, 10); d.trazoLinea("M600 540 Q480 540 380 500 L262 482", "#8f9aa1", 30);
    d.trazoLinea("M880 436 L760 462 Q700 480 660 560 L588 712", M, 23); d.linea([[588, 736], [960, 736]], M, 21); d.linea([[588, 743], [960, 743]], MS, 7); d.linea([[960, 736], [990, 470]], M, 19);
    // Estribo con su talonera
    d.figura([[470, 600], [560, 590], [576, 736], [452, 748]], "#23272c"); for (let i = 0; i < 4; i++) d.linea([[482, 626 + i * 28], [556, 620 + i * 28]], O, 7); d.linea([[572, 716], [660, 720]], M, 17);
    // Guardabarro y cola de atrás
    d.curva("M30 330 Q190 332 320 366 L560 416 L600 452 Q520 474 506 560 L488 636 L436 622 Q400 500 290 446 Q170 400 34 350 Z", Z); d.curva("M34 350 Q170 400 290 446 Q400 500 436 622 L456 626 Q430 490 320 430 Q190 372 30 330 Z", ZO); d.figura([[150, 356], [310, 392], [430, 440], [330, 416], [210, 384]], W); d.figura([[24, 326], [50, 328], [52, 354], [28, 350]], "#e6372e");
    // Asiento
    d.curva("M236 356 Q330 312 460 340 Q610 366 752 258 L806 286 Q748 420 580 432 Q400 404 236 356 Z", "#23272c"); d.trazoLinea("M276 352 Q350 330 456 356 Q620 384 760 274", B, 8);
    // Tanque y trompa
    d.curva("M742 276 Q810 226 930 218 L1000 236 L1046 436 Q940 474 860 452 L690 428 Q760 370 742 276 Z", Z); d.curva("M690 428 Q800 430 1036 398 L1046 436 Q940 474 860 452 Z", ZO); d.figura([[770, 330], [920, 288], [896, 322], [936, 316], [800, 392], [832, 352], [766, 370]], W); d.numero(866, 412, 40, "350", W);
    // Persianas del radiador, inclinadas
    d.figura([[936, 214], [1000, 226], [1072, 420], [1004, 438]], N); for (let i = 0; i < 8; i++) d.linea([[954 + i * 7.6, 242 + i * 24], [1004 + i * 8, 250 + i * 21]], O, 7);
    // Amortiguador y guardabarro de adelante
    resorte(d, 1040, 470, dx - 70, dy - 30, 50, MS, W, 8);
    d.curva("M806 632 Q820 480 960 434 Q1110 392 1330 432 L1416 468 Q1250 486 1130 484 Q960 492 886 646 L838 656 Z", Z); d.curva("M838 656 L886 646 Q960 492 1130 484 Q1250 486 1416 468 L1380 452 Q1240 466 1110 462 Q930 472 856 650 Z", ZO); d.figura([[1130, 428], [1290, 440], [1240, 456], [1110, 452]], W);
    // Farolas redondas
    d.linea([[1066, 420], [1110, 396]], N, 15); d.circulo(1126, 380, 40, N); d.curva("M1132 344 Q1168 352 1166 384 Q1160 412 1134 416 Q1150 380 1132 344 Z", "#fff3cc");
    d.circulo(dx, dy, 22, O); d.circulo(dx, dy, 10, M);
    // Manubrio
    d.linea([[928, 222], [892, 160], [846, 144]], M, 14); d.linea([[884, 196], [936, 176]], N, 22); d.linea([[770, 146], [838, 142]], N, 28);
  }
});
