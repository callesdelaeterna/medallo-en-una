/* MOTOS 3: La Nipona (doble propósito japonesa de los noventa) y La Candela (la 125 de motocross).
   Calcadas de fotos, sin marcas ni logos. El eje de atrás va en (300,700) y el de adelante en (1200,700).
   Lo mismo que en motos.js: ESTILO_MOTOS dice cómo son las llantas y dónde se sienta el piloto. */

Object.assign(ESTILO_MOTOS, {
  "La Nipona":  { eje: [300, 700], px: 900 / 1.45,  tacos: true, aro: "#dfe3e4", cadera: [.33, .73], mano: [.86, .82], pie: [.51, .0] },
  "La Candela": { eje: [300, 700], px: 900 / 1.443, tacos: true, aro: "#23272c", cadera: [.33, .76], mano: [.83, .88], pie: [.50, .07] }
});

Object.assign(DIBUJO_MOTOS, {
  /* ---------- La Nipona: blanca con rojo y morado, dos tiempos ---------- */
  "La Nipona"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, metalSombra: MS, gris: G, oscuro: O, brillo: B } = COLOR, W = "#fafbfa", WS = "#d3d8db", R = "#d42a3c", RO = "#9c1b2b", L = "#4b3f96", S = "#cf2438", SO = "#a11a2a", c = d.c;
    // Portaplaca, stop y direccionales
    d.curva("M150 330 L268 334 L262 350 L206 356 Q176 396 150 452 L104 468 L98 456 L132 436 Q146 390 150 330 Z", N); d.figura([[126, 332], [150, 332], [150, 356], [126, 356]], "#e6372e"); d.figura([[186, 322], [202, 322], [204, 348], [188, 348]], "#ffb13d");
    // Mofle negro, escondido detrás de la tapa
    d.linea([[262, 420], [360, 440]], O, 46); d.linea([[250, 410], [350, 430]], G, 8); d.linea([[360, 440], [520, 520]], O, 26);
    // Cola blanca con su raya
    d.curva("M164 324 Q270 304 384 334 L620 446 L604 470 L358 384 Q340 356 268 342 Z", W); d.curva("M268 342 Q340 356 358 384 L604 470 L612 458 L380 366 Q330 334 200 326 Z", WS); d.curva("M190 322 Q290 316 390 350 L384 362 Q290 328 190 322 Z", R); d.curva("M300 332 Q346 338 386 356 L378 366 Q340 346 300 332 Z", L);
    d.circulo(376, 368, 8, O);
    // Brazo de aluminio y cadena
    d.figura([[tx - 14, ty - 22], [tx + 60, ty - 36], [572, 636], [604, 650], [598, 688], [tx, ty + 24]], M); d.figura([[tx, ty + 8], [598, 672], [598, 688], [tx, ty + 24]], MS); cadena(d, tx, ty, 600, 668, 32); d.circulo(tx, ty, 23, O); d.circulo(tx, ty, 11, M); d.linea([[256, 640], [430, 622]], N, 14);
    // Caja del filtro y amortiguador
    d.curva("M488 500 L640 452 L700 480 L660 560 L540 596 Q520 560 488 500 Z", "#23272c"); d.linea([[510, 506], [514, 596]], N, 18); resorte(d, 640, 486, 606, 582, 40, O, B, 7);
    // Chasis blanco
    d.linea([[520, 516], [544, 578], [590, 600]], W, 20); d.linea([[676, 484], [622, 600], [614, 668]], W, 26); d.linea([[684, 488], [631, 602], [624, 668]], WS, 6);
    // Motor de dos tiempos
    d.figura([[700, 512], [812, 512], [816, 604], [696, 604]], "#3a4046"); for (let i = 0; i < 5; i++) d.linea([[704, 528 + i * 16], [812, 528 + i * 16]], G, 6); d.figura([[716, 494], [798, 494], [812, 520], [702, 520]], G);
    d.curva("M650 640 Q650 584 716 582 L806 592 Q836 640 812 686 Q740 714 672 696 Q650 676 650 640 Z", "#7d878d"); d.curva("M652 662 Q730 702 824 654 Q822 672 812 686 Q740 714 672 696 Q654 682 652 662 Z", "#4b5359"); d.circulo(718, 640, 45, MS); d.circulo(718, 640, 38, M); d.circulo(718, 640, 13, MS); d.circulo(792, 634, 20, G); d.circulo(666, 604, 15, G);
    // La barriga del exhosto: baja por delante del motor
    d.trazoLinea("M740 510 Q850 500 862 590", "#1d2125", 58); d.trazoLinea("M862 584 Q872 632 854 664", "#1d2125", 66); d.trazoLinea("M786 506 Q866 516 878 604", B, 7); for (let i = 0; i < 4; i++) d.linea([[846 + i * 3, 590 + i * 18], [880 - i * 3, 586 + i * 18]], O, 5);
    // Pedal y estribera
    d.linea([[552, 700], [588, 738], [642, 712]], MS, 13); d.linea([[576, 716], [640, 716]], N, 12); d.trazoLinea("M650 664 Q700 712 780 706", G, 10);
    // Costado blanco con sus rayas
    d.curva("M612 446 Q720 392 800 330 L858 296 Q900 330 960 352 Q972 400 934 460 Q912 520 908 572 L886 574 Q858 540 846 496 L806 484 L640 456 Z", W); d.curva("M908 572 L886 574 Q858 540 846 496 L806 484 L640 456 L650 446 L812 468 Q850 474 866 508 Q880 540 900 552 Z", WS);
    d.curva("M706 414 L832 432 L872 486 L856 494 L826 462 L804 484 L720 470 Z", R); d.curva("M664 432 L704 408 L838 428 L876 484 L862 488 L826 442 L700 426 L684 446 Z", L); d.curva("M784 342 L806 338 L838 408 L812 412 L700 400 Q748 376 784 342 Z", R); d.curva("M800 334 L814 328 L846 412 L826 414 Z", L); d.circulo(772, 470, 9, O); d.circulo(882, 494, 9, O);
    d.numero(886, 402, 46, "200", "#d42a3c");
    // Asiento rojo, largo y alto adelante
    d.curva("M386 330 Q400 320 430 328 Q540 362 628 360 Q690 354 750 312 Q800 284 850 288 Q858 300 838 316 Q730 380 636 446 Q600 446 540 420 L402 360 Z", S); d.curva("M402 360 L540 420 Q600 446 636 446 Q730 380 838 316 L826 312 Q720 372 634 424 Q590 424 540 400 L392 344 Z", SO); d.trazoLinea("M424 342 Q540 376 630 374 Q700 368 760 324", "#e8606f", 6); d.linea([[812, 288], [846, 285]], N, 12);
    // Horquilla roja arriba y blanca abajo
    d.linea([[930, 270], [dx - 134, dy - 170]], R, 34); d.linea([[920, 278], [dx - 146, dy - 172]], RO, 8); d.linea([[958, 384], [1000, 368]], M, 16); d.linea([[902, 268], [946, 254]], M, 14); d.linea([[dx - 142, dy - 160], [dx - 112, dy - 172]], M, 17);
    d.trazoLinea(`M962 396 Q950 520 ${dx - 176} ${dy - 134} L${dx - 60} ${dy - 40}`, N, 6);
    d.figura([[dx - 142, dy - 160], [dx - 100, dy - 176], [dx - 26, dy - 64], [dx + 18, dy - 12], [dx + 8, dy + 22], [dx - 26, dy + 16], [dx - 80, dy - 60]], W); d.figura([[dx - 142, dy - 160], [dx - 126, dy - 166], [dx - 62, dy - 58], [dx - 8, dy + 20], [dx - 26, dy + 16], [dx - 80, dy - 60]], WS); d.circulo(dx, dy, 15, G); d.circulo(dx, dy, 7, M);
    // Guardabarro alto, blanco con el borde rojo
    d.curva("M930 366 Q960 344 1040 350 Q1190 346 1284 430 Q1200 396 1110 382 L1016 378 L966 400 Z", W); d.curva("M966 400 L1016 378 L1110 382 Q1200 396 1284 430 Q1190 380 1110 368 L1010 366 L940 384 Z", WS); d.curva("M1040 350 Q1130 344 1206 374 Q1130 358 1036 360 Z", R);
    // Careta con su farola, reloj, manubrio y espejo
    d.curva("M952 208 L978 204 Q1000 250 1012 300 L1040 346 L1006 360 L958 304 Q944 250 952 208 Z", W); d.curva("M1040 346 L1006 360 L958 304 L952 284 L1004 336 Z", WS); d.figura([[976, 206], [990, 220], [1010, 296], [996, 286]], R); d.figura([[996, 296], [1014, 304], [1032, 338], [1008, 340]], "#fff3cc"); d.circulo(976, 246, 12, "#ffb13d");
    d.figura([[944, 206], [968, 204], [962, 262], [936, 256]], N); d.linea([[926, 260], [908, 214], [876, 202]], N, 13); d.trazoLinea("M940 200 Q924 160 940 154 Q956 176 942 200", N, 5); d.linea([[878, 196], [874, 128]], N, 6); d.curva("M856 128 Q854 84 868 64 Q882 84 878 120 Z", N); d.linea([[828, 206], [886, 202]], N, 27);
  },

  /* ---------- La Candela: la 125 de motocross, azul ---------- */
  "La Candela"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, metalSombra: MS, gris: G, oscuro: O, brillo: B } = COLOR, A = "#1c46d8", AO = "#122f99", W = "#fbfcfb", WS = "#d3d8db", F = "#aab2b7", c = d.c;
    // Mofle corto de aluminio
    d.linea([[352, 470], [508, 500]], MS, 46); d.linea([[352, 462], [506, 491]], M, 26); d.circulo(342, 468, 19, N);
    // Brazo de aluminio y cadena
    d.figura([[tx - 16, ty - 22], [tx + 60, ty - 44], [560, 590], [606, 600], [606, 654], [tx + 4, ty + 24]], "#e4e9eb"); d.figura([[tx + 4, ty + 8], [606, 636], [606, 654], [tx + 4, ty + 24]], F); cadena(d, tx, ty, 604, 628, 32); d.circulo(tx - 6, ty, 24, O); d.circulo(tx - 6, ty, 12, "#e3b23c");
    // Subchasis, caja del filtro y amortiguador
    d.linea([[404, 336], [560, 520]], M, 16); d.linea([[440, 452], [566, 520]], M, 14); d.figura([[482, 352], [640, 380], [606, 500], [560, 500]], "#23272c"); resorte(d, 640, 404, 596, 540, 44, M, A, 7);
    // Chasis de aluminio
    d.figura([[552, 516], [614, 516], [616, 590], [588, 640], [558, 604]], "#e4e9eb"); d.figura([[604, 516], [614, 516], [616, 590], [588, 640], [580, 630], [604, 584]], F); d.linea([[880, 470], [816, 560], [800, 650], [620, 662]], AO, 18); d.linea([[664, 454], [608, 540]], M, 20);
    // Motor de dos tiempos: cilindro y tapa del clutch
    d.figura([[690, 470], [790, 474], [806, 566], [686, 560]], "#c3cace"); for (let i = 0; i < 4; i++) d.linea([[696, 490 + i * 18], [796, 494 + i * 18]], MS, 5); d.figura([[704, 450], [778, 454], [792, 480], [692, 476]], G);
    d.curva("M626 596 Q628 548 690 546 L800 552 Q826 600 800 640 Q730 666 656 650 Q628 632 626 596 Z", "#aab2b7"); d.curva("M628 614 Q710 656 812 606 Q812 624 800 640 Q730 666 656 650 Q632 636 628 614 Z", "#7d878d"); d.circulo(690, 592, 46, "#7d878d"); d.circulo(690, 592, 39, "#d5dbde"); d.circulo(690, 592, 14, "#aab2b7"); d.circulo(770, 566, 21, "#7d878d"); d.circulo(770, 566, 13, M);
    // El exhosto: la barriga de la 125, color acero
    d.trazoLinea("M700 498 Q800 470 852 516", "#6f6a63", 44); d.trazoLinea("M842 508 Q896 560 880 618", "#6f6a63", 66); d.trazoLinea("M880 612 Q866 650 820 640", "#6f6a63", 40); d.trazoLinea("M712 486 Q806 458 862 508 Q900 550 896 604", "#a59f95", 10); d.trazoLinea("M720 478 Q800 454 856 492", "#d6d1c8", 5);
    d.linea([[552, 650], [616, 652]], M, 14); d.trazoLinea("M620 616 Q600 640 660 654", M, 11);
    // Guardabarro de atrás y placa del número
    d.curva("M176 324 Q290 306 392 318 L470 372 L440 396 Q340 340 176 324 Z", A); d.curva("M176 324 Q340 340 440 396 L454 384 Q350 324 220 319 Z", AO);
    d.curva("M278 348 Q340 344 396 322 L426 318 L484 366 L564 430 Q560 462 474 472 L420 492 Q360 478 318 432 Q290 392 278 348 Z", W); d.curva("M278 348 Q290 392 318 432 Q360 478 420 492 L474 472 Q560 462 564 430 L552 424 Q530 452 470 458 L420 474 Q366 462 332 424 Q306 390 296 347 Z", WS); d.numero(424, 412, 88, "125", COLOR.negro);
    // Tanque y costados azules
    d.curva("M630 384 Q700 330 784 292 Q820 270 872 268 L900 300 L984 316 Q1000 340 986 372 Q936 430 926 500 L892 518 Q850 500 836 462 L760 476 L694 448 Z", A); d.curva("M892 518 Q850 500 836 462 L760 476 L694 448 L686 434 L760 452 L846 436 Q866 480 900 490 Q914 420 974 366 L986 372 Q936 430 926 500 Z", AO);
    d.curva("M690 398 L800 352 L952 340 Q972 344 958 360 L916 412 L838 430 L760 440 Z", W); d.curva("M760 440 L838 430 L916 412 L906 440 L842 452 L764 456 Z", N); d.curva("M796 300 L886 296 L950 322 L830 330 Z", AO); d.figura([[854, 372], [930, 362], [902, 398], [840, 408]], "#111d52");
    // Asiento negro
    d.curva("M388 316 Q500 340 600 326 Q700 306 790 286 L820 284 Q826 300 790 312 Q700 340 634 384 L590 380 Q500 372 440 336 Z", "#23272c"); d.trazoLinea("M424 328 Q520 350 610 338 Q700 320 778 298", B, 7);
    // Horquilla invertida
    d.linea([[902, 200], [1036, 516]], M, 36); d.linea([[892, 208], [1024, 520]], MS, 8); d.linea([[930, 318], [984, 296]], "#e4e9eb", 20); d.linea([[888, 218], [936, 198]], "#e4e9eb", 17); d.linea([[1028, 506], [dx - 14, dy - 14]], MS, 24);
    d.circulo(dx, dy, 26, O); d.circulo(dx, dy, 13, "#e3b23c"); d.figura([[dx - 178, dy - 178], [dx - 132, dy - 194], [dx - 50, dy - 70], [dx + 16, dy - 6], [dx + 2, dy + 22], [dx - 34, dy + 10], [dx - 104, dy - 66]], W); d.figura([[dx - 178, dy - 178], [dx - 162, dy - 184], [dx - 86, dy - 64], [dx - 14, dy + 16], [dx - 34, dy + 10], [dx - 104, dy - 66]], WS); d.circulo(dx - 4, dy + 2, 9, G);
    // Guardabarro de adelante
    d.curva("M930 372 Q960 330 1040 322 Q1210 300 1340 402 Q1322 412 1270 404 Q1170 366 1060 372 L986 392 Z", A); d.curva("M930 372 L986 392 L1060 372 Q1170 366 1270 404 Q1322 412 1340 402 Q1200 344 1060 352 L976 374 Z", AO);
    // Placa de adelante, manubrio y puño
    d.curva("M888 196 L966 184 Q1000 236 1018 316 L948 326 Q906 260 888 196 Z", W); d.curva("M1018 316 L948 326 Q940 316 932 300 L1006 296 Z", WS); d.numero(954, 250, 46, "125", COLOR.negro);
    d.linea([[908, 206], [890, 168], [856, 158]], M, 14); d.linea([[884, 172], [928, 160]], "#23272c", 20); d.linea([[806, 156], [868, 156]], N, 28);
  }
});
