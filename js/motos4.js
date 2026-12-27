/* MOTOS 4: las legendarias, que solo se ganan aguantando en una rueda.
   La Berraca (doble propósito 660) y La Fiera (cuatrimoto 700). Calcadas de fotos, sin marcas ni logos.
   El eje de atrás va en (300,700) y el de adelante en (1200,700). Lo mismo que en motos.js. */

Object.assign(ESTILO_MOTOS, {
  "La Berraca": { eje: [300, 700], px: 900 / 1.505, tacos: true, aro: "#23272c", cadera: [.40, .74], mano: [.87, .82], pie: [.46, -.02] },
  "La Fiera":   { eje: [300, 700], px: 900 / 1.28, gorda: true, cuatro: true, aro: "#dfe4e6", cadera: [.32, .81], mano: [.83, .89], pie: [.45, .10] }
});

Object.assign(DIBUJO_MOTOS, {
  /* ---------- La Berraca: la 660 de un solo pistón, azul ---------- */
  "La Berraca"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, metalSombra: MS, gris: G, oscuro: O, brillo: B } = COLOR, A = "#2450e2", AO = "#1737a4", W = "#eef1f3", K = "#23272c", C = "#8a6a4c";
    // Portaplaca, stop y direccional
    d.curva("M196 380 L232 376 L170 470 L132 506 L84 494 Q130 430 196 380 Z", K); d.figura([[168, 306], [196, 300], [200, 330], [174, 332]], "#e6372e"); d.linea([[120, 402], [168, 396]], K, 8); d.circulo(114, 402, 12, "#ffb13d");
    // Brazo de atrás
    cadena(d, tx, ty, 560, 690, 36); d.figura([[tx - 72, ty - 6], [520, 652], [540, 660], [540, 702], [tx - 70, ty + 34]], M); d.figura([[tx - 72, ty + 20], [540, 688], [540, 702], [tx - 70, ty + 34]], MS); d.circulo(tx, ty + 4, 22, O); d.circulo(tx, ty + 4, 11, M);
    // Mofle que sube por el lado
    d.linea([[440, 596], [500, 640]], C, 30); d.linea([[226, 404], [408, 566]], MS, 66); d.linea([[232, 394], [416, 556]], M, 44); d.linea([[242, 386], [424, 546]], "#fff", 7); d.linea([[212, 392], [222, 400]], K, 58); d.linea([[404, 560], [420, 576]], K, 52);
    // Radiador, chasis y amortiguador
    d.figura([[880, 400], [986, 404], [960, 520], [914, 604], [860, 560]], K); for (let i = 0; i < 6; i++) d.linea([[900, 430 + i * 24], [960 - i * 6, 432 + i * 24]], O, 5);
    d.linea([[440, 480], [604, 626]], K, 20); d.linea([[690, 420], [596, 616]], K, 26); d.linea([[888, 560], [850, 700], [790, 760], [560, 742]], K, 20);
    // Motor de un pistón grande
    d.figura([[668, 446], [820, 452], [828, 600], [660, 598]], "#5c666c"); d.figura([[684, 430], [806, 436], [816, 476], [676, 470]], "#8f9aa1"); for (let i = 0; i < 4; i++) d.linea([[676, 496 + i * 22], [816, 500 + i * 22]], O, 6); d.linea([[640, 474], [690, 520]], N, 26); d.circulo(770, 470, 17, M);
    d.curva("M604 690 Q600 622 668 612 L800 604 Q840 660 812 730 Q720 768 640 748 Q606 730 604 690 Z", "#a7b0b5"); d.curva("M606 706 Q700 748 826 690 Q824 714 812 730 Q720 768 640 748 Q608 732 606 706 Z", "#7a858b"); d.circulo(660, 690, 56, "#7a858b"); d.circulo(660, 690, 49, "#d3d9dc"); d.circulo(660, 690, 20, "#a7b0b5"); d.circulo(744, 642, 27, "#7a858b"); d.circulo(744, 642, 19, M); d.circulo(768, 704, 29, "#7a858b"); d.circulo(768, 704, 20, M);
    // Los dos tubos del exhosto bajan juntos y pasan por debajo
    for (const [s, k] of [[0, "#6f5239"], [-22, C]]) d.trazoLinea(`M${850 + s} 470 Q${918 + s} 500 ${884 + s} 620 Q${840 + s} 748 ${720 + s} 764 L560 762 Q500 740 470 640`, k, 24); d.trazoLinea("M838 480 Q884 520 852 622 Q808 736 700 754", "#c09c78", 5);
    // Lámina plateada y estribera
    d.figura([[496, 626], [566, 622], [584, 648], [560, 704], [506, 686]], M); d.figura([[516, 642], [556, 640], [540, 678]], K); d.linea([[540, 742], [610, 744]], N, 18); d.trazoLinea("M640 742 Q690 772 748 752", MS, 10);
    // Tapa negra debajo del asiento
    d.curva("M318 372 L500 440 L650 396 L770 424 Q640 470 520 556 L440 500 Q392 430 318 392 Z", "#2b3036"); d.curva("M440 500 Q470 480 520 530 Q640 456 770 424 L776 434 Q640 480 520 556 Z", K);
    // Cola y asiento largo, azules
    d.curva("M176 292 L300 304 L372 384 L330 392 L236 352 Z", A); d.curva("M176 292 L236 352 L330 392 L372 384 L352 368 L250 334 Z", AO);
    d.curva("M282 304 Q420 350 520 374 Q604 388 650 340 L708 288 L716 330 L650 412 L506 456 Q428 440 350 378 Z", A); d.curva("M506 456 Q428 440 350 378 L340 366 Q430 420 510 434 L642 392 L712 312 L716 330 L650 412 Z", AO); d.trazoLinea("M290 306 Q420 352 520 375 Q604 388 652 340 L704 292", K, 10); d.trazoLinea("M232 308 L288 326 L322 396", K, 14);
    // Tanque: lomo negro y tapas azules que bajan a los lados
    d.curva("M700 306 Q740 252 820 254 Q890 266 960 340 L900 352 L770 300 Z", K); d.trazoLinea("M742 276 Q800 254 862 284", B, 8);
    d.curva("M698 322 Q760 272 862 292 Q940 320 1004 384 L970 414 Q950 520 910 614 Q840 540 770 438 L690 402 L642 412 Z", A); d.curva("M970 414 Q950 520 910 614 Q840 540 770 438 L690 402 L700 390 L786 420 Q850 512 900 572 Q930 480 950 400 L1004 384 Z", AO);
    d.figura([[782, 406], [958, 410], [918, 524], [858, 486]], W); d.figura([[736, 392], [820, 378], [918, 384], [806, 404]], K); d.figura([[700, 372], [762, 330], [742, 366], [830, 318], [770, 372]], W); d.numero(884, 446, 50, "660", K);
    // Horquilla, con su guarda negra
    d.linea([[968, 236], [1116, 540]], M, 30); d.linea([[958, 242], [1104, 544]], MS, 7); d.linea([[1108, 530], [dx, dy]], MS, 40); d.linea([[1112, 528], [dx + 4, dy - 4]], M, 26);
    d.curva("M1006 214 Q1050 250 1062 340 L1120 470 L1172 580 L1136 556 L1072 420 L1026 330 Z", K); d.linea([[946, 262], [1000, 236]], M, 20); d.linea([[1010, 398], [1058, 376]], M, 20); d.circulo(dx, dy, 22, O); d.circulo(dx, dy, 11, M);
    // Guardabarro negro pegado a la llanta y pico azul arriba
    d.curva(`M${dx - 222} ${dy - 36} Q${dx - 206} ${dy - 172} ${dx - 92} ${dy - 206} L${dx - 40} ${dy - 210} L${dx - 78} ${dy - 158} Q${dx - 172} ${dy - 132} ${dx - 222} ${dy - 36} Z`, K);
    d.curva("M1070 372 Q1186 350 1290 476 Q1230 486 1150 448 L1090 416 Z", A); d.curva("M1090 416 L1150 448 Q1230 486 1290 476 L1272 456 Q1210 456 1150 424 L1080 394 Z", AO);
    // Careta, farola y direccional
    d.curva("M1006 196 Q1068 226 1080 318 L1066 366 L1034 312 Q1026 246 1006 196 Z", A); d.figura([[1056, 246], [1074, 284], [1078, 330], [1056, 316]], "#fff3cc"); d.linea([[1000, 224], [1030, 228]], N, 8); d.circulo(1036, 230, 13, "#ffb13d");
    // Manubrio, puño y espejo
    d.linea([[960, 236], [900, 232], [852, 212]], M, 14); d.linea([[930, 218], [962, 196]], N, 26); d.linea([[866, 216], [858, 150]], N, 7); d.curva("M832 146 Q826 98 856 84 Q884 96 878 140 L862 156 Z", N); d.linea([[788, 212], [850, 212]], N, 27);
  },

  /* ---------- La Fiera: el cuatrimoto 700 ---------- */
  "La Fiera"(d, tx, ty, dx, dy) {
    const { negro: N, metal: M, metalSombra: MS, gris: G, oscuro: O, brillo: B } = COLOR, A = "#1f3fe0", AO = "#142a9c", S = "#2a20b4", SO = "#1b1480", W = "#f7f9fa", WS = "#cfd6da", K = "#23272c", Z = "#1b9cf0";
    // El guardabarro del otro lado
    d.curva("M274 122 Q340 158 424 190 L500 214 L430 238 L316 216 Q320 160 274 122 Z", AO); d.curva("M274 122 Q340 158 424 190 L470 204 L400 206 Q330 176 274 122 Z", A);
    // Eje, brazo y cadena
    d.linea([[tx, ty], [620, 566]], MS, 40); d.linea([[tx + 6, ty - 10], [620, 556]], M, 14); cadena(d, tx, ty, 620, 566, 34); d.linea([[450, 440], [600, 560]], K, 30); for (let i = 0; i < 4; i++) d.linea([[474 + i * 28, 436 + i * 24], [452 + i * 28, 466 + i * 24]], G, 7);
    // Mofle grande
    d.linea([[208, 316], [448, 404]], K, 92); d.linea([[222, 296], [456, 382]], B, 12); d.linea([[186, 306], [196, 310]], M, 76); d.circulo(176, 304, 20, O);
    // Suspensión de adelante: brazos, tijeras y amortiguador
    d.linea([[950, 590], [dx, dy + 4]], MS, 20); d.linea([[980, 520], [dx, dy - 26]], M, 15); d.linea([[1090, 372], [930, 590]], MS, 26); d.linea([[1094, 368], [936, 584]], M, 12); d.linea([[1180, 390], [1220, 540]], MS, 17); resorte(d, 1136, 376, dx - 40, dy - 90, 54, K, M, 8);
    // Motor de un pistón
    d.figura([[770, 296], [930, 306], [940, 470], [700, 470], [700, 380]], K); d.figura([[790, 320], [880, 322], [890, 390], [786, 388]], G); d.circulo(838, 356, 28, O); d.circulo(838, 356, 18, M); for (let i = 0; i < 3; i++) d.linea([[710, 440 + i * 16], [900, 444 + i * 16]], O, 6);
    d.curva("M650 540 Q650 472 726 464 L880 480 Q910 540 880 596 L700 612 Q654 592 650 540 Z", "#98a2a8"); d.curva("M652 560 Q760 600 898 552 Q896 576 880 596 L700 612 Q658 594 652 560 Z", "#6d787e"); d.circulo(724, 544, 60, "#6d787e"); d.circulo(724, 544, 52, "#ccd3d7"); d.circulo(724, 544, 20, "#98a2a8"); d.circulo(842, 552, 30, "#6d787e"); d.circulo(842, 552, 20, M);
    // Tubo del exhosto con su protector blanco
    d.trazoLinea("M880 420 Q1000 420 1000 440 Q980 470 940 450", K, 22); d.curva("M706 414 L744 382 L910 398 L990 440 L900 438 L716 434 Z", W); d.curva("M716 434 L900 438 L990 440 L970 430 L890 424 L710 422 Z", WS); for (const x of [722, 786, 894]) d.circulo(x, x === 894 ? 418 : 408, 6, G);
    // Chasis de aluminio, estribo y defensa
    d.trazoLinea("M806 282 Q760 296 640 440 L618 600", M, 32); d.trazoLinea("M816 294 Q772 306 654 446 L632 600", MS, 9); d.linea([[560, 616], [860, 618], [1046, 596]], M, 18); d.linea([[560, 624], [860, 626], [1046, 604]], MS, 6);
    d.curva("M520 520 L548 514 Q548 590 580 604 L668 606 L664 628 Q560 652 530 606 Z", K); d.circulo(626, 536, 13, O); d.linea([[596, 602], [668, 604]], O, 15);
    d.figura([[1226, 420], [1256, 436], [1296, 470], [1270, 480], [1268, 530], [1244, 520]], K);
    // Tapa blanca debajo del asiento
    d.curva("M508 352 Q590 330 700 356 L640 432 L560 392 Z", W); d.curva("M508 352 L560 392 L640 432 L654 414 L570 374 Z", WS); d.circulo(668, 366, 8, O);
    // Guardabarro y cola de atrás
    d.curva("M146 174 Q220 214 300 236 Q430 270 500 340 L520 380 L532 478 L508 440 Q470 400 440 340 Q380 290 270 264 L206 232 Z", A); d.curva("M146 174 L206 232 L270 264 Q380 290 440 340 Q470 400 508 440 L532 478 L526 420 Q490 390 462 334 Q390 274 280 246 Z", AO); d.trazoLinea("M250 230 Q400 262 474 322", Z, 7); d.linea([[186, 238], [220, 250]], G, 12); d.circulo(166, 248, 20, "#e6372e");
    // Costado y tanque azules
    d.curva("M592 328 L720 238 Q790 180 880 178 Q960 186 1000 232 L952 318 L812 280 Q760 292 702 356 L512 350 Z", A); d.curva("M702 356 L512 350 L540 340 L690 340 Q750 270 812 262 L960 302 L952 318 L812 280 Q760 292 702 356 Z", AO); d.curva("M736 254 L810 200 L990 238 L960 300 L816 262 Z", Z); d.numero(886, 250, 58, "700", W);
    // Asiento
    d.curva("M280 218 Q360 206 440 226 Q540 248 600 236 Q690 214 762 172 L720 240 Q650 304 590 328 Q470 330 390 280 Z", S); d.curva("M390 280 Q470 330 590 328 Q650 304 720 240 L734 218 Q650 284 584 304 Q480 304 340 248 Z", SO); d.trazoLinea("M320 222 Q430 226 500 244 Q600 250 724 200", "#5148dc", 6);
    // Trompa blanca, guardabarro de adelante, persiana y farola
    d.curva("M770 176 Q870 150 1000 184 L1092 174 Q1160 214 1206 276 L1260 392 L1230 380 L1090 250 L980 224 Q880 170 770 176 Z", W); d.curva("M1092 174 Q1160 214 1206 276 L1260 392 L1244 386 L1190 296 Q1140 226 1080 200 Z", WS);
    d.curva("M960 226 Q1090 230 1176 306 L1260 412 Q1190 386 1140 330 Q1070 264 1004 260 Q962 340 936 466 L922 372 Z", A); d.curva("M1260 412 Q1190 386 1140 330 Q1070 264 1004 260 Q962 340 936 466 L930 420 Q956 300 994 244 Q1090 246 1160 318 Z", AO);
    d.figura([[1096, 246], [1150, 256], [1200, 306], [1236, 376], [1180, 314]], N); for (let i = 0; i < 4; i++) d.linea([[1124 + i * 26, 256 + i * 26], [1134 + i * 24, 272 + i * 23]], O, 5); d.figura([[1116, 318], [1160, 328], [1196, 372], [1140, 372]], "#fff3cc"); d.circulo(1226, 418, 14, "#ffb13d");
    d.circulo(dx, dy, 22, O); d.circulo(dx, dy, 10, M);
    // Manubrio
    d.linea([[996, 188], [956, 110], [910, 84]], K, 18); d.trazoLinea("M1012 186 Q1006 120 976 92", N, 7); d.linea([[928, 74], [966, 74]], MS, 28); d.linea([[846, 76], [908, 78]], N, 28);
  }
});
