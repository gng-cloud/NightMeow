/* La chambre du dormeur, reprise de la maquette fond-chambre. Dessinée en 640 x 360, affichée 3 fois plus grande.
   Chaque meuble est une image à part, pour que le chat passe devant ou derrière. */
(() => {
  const { toile, semer, rnd, cible, R, disc, lueur, E, P, sculpter } = NM.dessin;
  const BW = 640, BH = 360, Z = 3;
  const ombre = (x, y, rx) => disc(x, y, rx, rx * .2, 'rgba(16,0,26,.45)');

  function lumiere() {
    const [c, g] = toile(BW, BH); cible(g);
    R(0, 0, BW, BH, '#9c92d0');
    lueur(375, 86, 90, '#c87830', .9); lueur(420, 190, 150, '#8a6050', .8); lueur(220, 120, 170, '#3048a0', .9);
    return c;
  }
  /* Assombrit en bleu violet et réchauffe près de la lampe, sans toucher à la transparence (ombres portées) */
  function eclairer(c, carte) {
    const g = c.getContext('2d'), im = g.getImageData(0, 0, BW, BH), d = im.data, l = carte.getContext('2d').getImageData(0, 0, BW, BH).data;
    for (let i = 0; i < d.length; i++) if (i % 4 < 3) d[i] = d[i] * l[i] / 255;
    g.putImageData(im, 0, 0);
  }
  function rogner(c) {
    const d = c.getContext('2d').getImageData(0, 0, BW, BH).data;
    let x0 = BW, y0 = BH, x1 = 0, y1 = 0;
    for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) if (d[(y * BW + x) * 4 + 3]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const [o, g] = toile(x1 - x0 + 1, y1 - y0 + 1); g.drawImage(c, -x0, -y0);
    return { canvas: o, x: x0 * Z, y: y0 * Z };
  }

  function fond(q) {
    const ciel = q.createRadialGradient(320, 190, 60, 320, 190, 390); ciel.addColorStop(0, '#2c2270'); ciel.addColorStop(1, '#07041a'); q.fillStyle = ciel; q.fillRect(0, 0, BW, BH);
    for (let i = 0; i < 300; i++) R(rnd() * BW, rnd() * BH, 1, 1, rnd() > .8 ? '#fff' : '#6a78c8');
    R(20, 336, 600, 14, '#1c0e2c');
    /* mur et papier peint */
    R(20, 28, 600, 76, '#4a3a78');
    for (let x = 26; x < 616; x += 16) { R(x, 28, 5, 70, '#554286'); for (let y = 36; y < 94; y += 14) { R(x + 10, y, 1, 3, '#8a70b0'); R(x + 9, y + 1, 3, 1, '#8a70b0'); } }
    R(20, 28, 600, 4, '#b07868'); R(20, 98, 600, 6, '#6a3450'); R(20, 98, 600, 1, '#c08880');
    /* parquet */
    const LAMES = ['#7a4a3c', '#704234', '#855242', '#683c32'];
    for (let y = 104, r = 0; y < 336; y += 12, r++) {
      for (let x = 20 - (r % 4) * 19; x < 620; x += 76) {
        const a = Math.max(x, 20), w = Math.min(x + 76, 620) - a; if (w <= 0) continue;
        const h = Math.min(12, 336 - y); R(a, y, w, h, LAMES[rnd() * 4 | 0]); R(a, y, 1, h, '#3a1c24');
        for (let i = 0; i < 5; i++) R(a + rnd() * w, y + 2 + rnd() * 8, 3 + rnd() * 9, 1, 'rgba(40,8,20,.22)');
      }
      R(20, y, 600, 1, '#3a1c24');
    }
    for (const x of [20, 617]) R(x, 28, 3, 308, '#2c1430');
    /* fenêtre */
    R(190, 36, 60, 52, '#8a5a60'); R(194, 40, 52, 44, '#16246a');
    for (let i = 0; i < 14; i++) R(195 + rnd() * 49, 41 + rnd() * 40, 1, 1, '#cfe0ff');
    R(219, 40, 3, 44, '#8a5a60'); R(194, 61, 52, 2, '#8a5a60');
    for (const cx of [181, 247]) for (let i = 0; i < 12; i++) R(cx + i, 34, 1, 60, i % 4 < 2 ? '#b04a6c' : '#7e2f58');
    R(178, 32, 84, 3, '#c89858'); disc(235, 51, 7, 7, '#fff3c8');
    /* cadres */
    for (const [x, c, y] of [[292, '#e8902e', 38], [318, '#4ab0a0', 56]]) { R(x, y, 24, 28, '#2a1430'); R(x + 2, y + 2, 20, 24, '#e8d8b8'); R(x + 7, y + 12, 10, 9, c); R(x + 7, y + 9, 3, 3, c); R(x + 14, y + 9, 3, 3, c); }
    /* tapis en biais */
    q.save(); q.translate(352, 224); q.rotate(-.16); q.translate(-320, -200);
    disc(320, 200, 150, 66, '#d8a058'); disc(320, 200, 145, 63, '#6a2a58'); disc(320, 200, 126, 52, '#a84a6a'); disc(320, 200, 104, 42, '#d8a058'); disc(320, 200, 100, 40, '#7a3060');
    for (let i = 0; i < 44; i++) { const a = i / 44 * 6.283; R(320 + Math.cos(a) * 135 - 1, 200 + Math.sin(a) * 58 - 1, 3, 3, ['#f0c070', '#4ab0a0', '#e06878'][i % 3]); }
    q.restore();
    /* pantoufles et copies notées 0 */
    for (const x of [446, 460]) { disc(x, 200, 7, 4, '#2a1030'); disc(x, 199, 6, 3, '#d0586c'); disc(x + 3, 198, 2, 2, '#f8d0c8'); }
    for (const [x, y] of [[520, 228], [505, 296], [488, 190], [150, 150], [210, 318]]) { q.save(); q.translate(x, y); q.rotate(rnd() * 6); R(-4, -5, 8, 10, '#f0ecf8'); R(-3, -2, 5, 1, '#7a70a0'); R(-2, 1, 3, 2, '#e0303c'); q.restore(); }
  }

  const MEUBLES = {
    armoire: [450, () => {
      ombre(70, 151, 44); R(32, 48, 76, 102, '#3a1c24'); R(35, 52, 70, 94, '#8a5444'); R(69, 52, 2, 94, '#3a1c24');
      for (const x of [40, 75]) { R(x, 58, 25, 36, '#9a6250'); R(x, 100, 25, 40, '#9a6250'); R(x, 58, 25, 1, '#c08468'); R(x, 100, 25, 1, '#c08468'); }
      R(63, 96, 4, 8, '#e0b060'); R(73, 96, 4, 8, '#e0b060'); R(30, 45, 80, 6, '#b07050');
    }],
    bibliotheque: [438, () => {
      ombre(575, 146, 42); R(540, 50, 70, 96, '#3a1c24');
      const livres = ['#c04a54', '#3f8a7a', '#d8a040', '#5a6ac0', '#8a4a9a', '#e0d0b0'];
      for (let r = 0; r < 3; r++) {
        const y = 56 + r * 30; R(544, y, 62, 26, '#5a3034'); let x = 546;
        while (x < 600) { const w = 3 + rnd() * 4 | 0, h = 14 + rnd() * 10 | 0; R(x, y + 26 - h, w, h, livres[rnd() * 6 | 0]); R(x, y + 26 - h, 1, h, 'rgba(255,255,255,.3)'); x += w + 1; }
        R(542, y + 26, 66, 3, '#b07050');
      }
    }],
    lit: [562, q => {
      const PEAU = ['#48203c', '#7a3a40', '#ae5e4c', '#d88a66', '#f2b286', '#ffd4a8', '#ffeccc'], CHEVEUX = ['#0c0814', '#1c0e22', '#321a28', '#52282a', '#7a4230', '#a4663a'];
      const COUETTE = ['#0c0a30', '#161650', '#1e2c74', '#264a98', '#306cb4', '#4a94cc', '#7cc0dc', '#bce8e8'];
      const tete = sculpter(46, 42, [E(23, 22, 15, 15, PEAU), E(8, 24, 3, 4, PEAU), E(22, 11, 18, 10, CHEVEUX), E(10, 17, 6, 9, CHEVEUX, { a: .3 }), E(36, 16, 6, 9, CHEVEUX, { a: -.4 }), E(18, 13, 8, 6, CHEVEUX, { a: .5 })]);
      const oreiller = sculpter(70, 34, [E(35, 19, 33, 13, ['#5d5a86', '#8f8cb4', '#c3bfda', '#e9e5f2', '#ffffff'])]);
      const couette = sculpter(150, 66, [P([[8, 18], [40, 8], [138, 10], [147, 26], [147, 62], [4, 62]], COUETTE, .5), E(40, 28, 36, 20, COUETTE), E(82, 30, 40, 20, COUETTE, { a: .12 }), E(122, 30, 28, 22, COUETTE), E(58, 46, 42, 9, COUETTE, { a: -.18 }), E(108, 48, 38, 9, COUETTE, { a: .15 }), P([[6, 18], [40, 6], [46, 15], [10, 29]], ['#8f8cb4', '#c3bfda', '#e9e5f2', '#ffffff'], .75)]);
      q.save(); q.translate(122, 0);
      disc(320, 184, 52, 12, 'rgba(16,0,26,.5)'); R(276, 66, 88, 32, '#3a1c24'); R(279, 69, 82, 28, '#8a5040'); R(279, 69, 82, 3, '#c08060'); R(274, 92, 92, 94, '#3a1c24'); R(278, 94, 84, 86, '#e8e0f0');
      q.drawImage(oreiller, 292, 96, 56, 27); q.drawImage(tete, 301, 95, 38, 35); R(312, 112, 6, 1, '#2a1020'); R(324, 112, 6, 1, '#2a1020'); q.drawImage(couette, 276, 115, 89, 66); R(276, 180, 88, 8, '#8a5040');
      q.restore();
    }],
    chevet: [385, () => {
      const x = 362; ombre(x + 13, 130, 18); R(x, 100, 26, 28, '#6a3c38'); R(x, 100, 26, 5, '#b07850'); R(x + 4, 110, 18, 7, '#8a5444'); R(x + 11, 113, 4, 2, '#e0b060'); R(x + 12, 90, 2, 10, '#c89858');
      for (let i = 0; i < 10; i++) R(x + 8 - i * .5, 82 + i, 10 + i, 1, i < 2 ? '#ffe0a0' : '#ffb860');
    }],
    bureau: [432, q => {
      q.save(); q.translate(-352, -154); ombre(566, 296, 40); R(532, 262, 70, 20, '#b87850'); R(532, 262, 70, 2, '#e0a870'); R(532, 282, 70, 5, '#6a3c38'); R(536, 287, 4, 12, '#3a1c24'); R(594, 287, 4, 12, '#3a1c24');
      R(540, 265, 18, 12, '#f6f1e4'); q.fillStyle = '#e0303c'; q.font = 'bold 9px monospace'; q.fillText('0', 546, 275); R(566, 266, 20, 4, '#5a6ac0'); R(568, 270, 18, 4, '#c04a54'); R(590, 258, 3, 10, '#c89858'); R(586, 254, 11, 5, '#4ab0a0'); q.restore();
    }],
    chaise: [530, q => { q.save(); q.translate(-312, -136); ombre(528, 312, 12); R(520, 292, 16, 5, '#8a5444'); R(518, 300, 20, 7, '#a86848'); R(520, 307, 3, 7, '#3a1c24'); R(533, 307, 3, 7, '#3a1c24'); q.restore(); }],
    coffre: [918, q => { q.save(); q.translate(468, 12); ombre(76, 297, 34); R(48, 268, 56, 28, '#3a1c24'); R(50, 276, 52, 18, '#3f8a7a'); R(50, 270, 52, 7, '#6ac0a8'); R(73, 276, 6, 6, '#e0b060'); disc(60, 265, 5, 5, '#e06878'); disc(92, 266, 6, 5, '#f0c070'); q.restore(); }],
    pouf: [830, () => { ombre(166, 276, 20); disc(166, 266, 19, 13, '#2a1030'); disc(166, 265, 17, 11, '#c8607a'); disc(160, 260, 7, 4, '#e890a0'); }],
    panier: [642, q => { q.save(); q.translate(-430, -70); ombre(470, 285, 16); R(456, 258, 28, 26, '#c89858'); for (let y = 262; y < 284; y += 5) R(456, y, 28, 1, '#8a5a38'); disc(466, 257, 9, 5, '#e8e0f0'); disc(477, 256, 7, 5, '#6a92d2'); q.restore(); }],
    arbre: [858, q => { q.save(); q.translate(8, 86); ombre(100, 200, 20); R(86, 192, 30, 8, '#a86848'); R(97, 164, 8, 30, '#d8b888'); for (let y = 167; y < 194; y += 4) R(97, y, 8, 1, '#8a6a48'); R(84, 158, 34, 8, '#a86848'); disc(120, 178, 3, 3, '#e06878'); R(119, 166, 1, 10, '#e8e0f0'); q.restore(); }],
  };

  NM.decors.chambre = {
    echelle: Z,
    dessiner() {
      semer(11);
      const carte = lumiere(), [f, g] = toile(BW, BH); cible(g); fond(g); eclairer(f, carte);
      const meubles = Object.entries(MEUBLES).map(([nom, [pied, dessin]]) => { const [c, q] = toile(BW, BH); cible(q); dessin(q); eclairer(c, carte); return { nom, pied, ...rogner(c) }; });
      return { fond: f, meubles };
    },
    /* Positions en pixels d'écran. Les obstacles arrêtent le chat ; les spectres passent au travers. */
    limites: { x0: 90, x1: 1830, y0: 335, y1: 985 },
    obstacles: [[90, 300, 324, 450], [540, 300, 750, 432], [618, 498, 678, 530], [1086, 300, 1164, 385], [1188, 300, 1464, 562], [1620, 300, 1830, 438], [1550, 862, 1714, 918], [446, 780, 550, 828], [284, 836, 372, 858], [78, 590, 162, 642]],
    depart: { x: 900, y: 760 },
    lampe: { x: 1125, y: 262 },
    lit: { x: 1326, y: 330, places: [[1140, 470], [1150, 560], [1240, 620], [1330, 625], [1420, 620], [1505, 550], [1512, 460]] },
    /* D'où sortent les spectres : fenêtre, armoire, bords de la pièce */
    apparitions: [[660, 350], [340, 470], [130, 540], [130, 760], [180, 950], [600, 960], [1000, 960], [1400, 965], [1780, 950], [1790, 700], [1780, 500]],
  };
})();
