/* Le coin des vieux jouets : un tapis usé, un cheval à bascule, des cubes, un théâtre de marionnettes et un train.
   La porte redescend vers la chambre. */
(() => {
  const { rnd, R, disc, lueur } = NM.dessin;
  const BW = 640, BH = 360, ombre = NM.ombreSol;

  function lumiere() {
    R(0, 0, BW, BH, '#847cac');
    lueur(130, 70, 150, '#5870b0', .9); lueur(520, 90, 130, '#c87830', .8); lueur(320, 220, 200, '#705060', .6);
  }

  function fond(q) {
    const ciel = q.createRadialGradient(320, 190, 60, 320, 190, 390); ciel.addColorStop(0, '#2c1e60'); ciel.addColorStop(1, '#06031a'); q.fillStyle = ciel; q.fillRect(0, 0, BW, BH);
    R(20, 336, 600, 14, '#1c0e1c');
    R(20, 28, 600, 76, '#3c3060');
    for (let x = 28; x < 612; x += 26) { R(x, 28, 10, 76, '#483a70'); for (let y = 40; y < 96; y += 26) disc(x + 18, y, 2.5, 2.5, '#c8a0d0'); }
    R(20, 100, 600, 4, '#241030');
    for (let y = 104, r = 0; y < 336; y += 14, r++) for (let x = 20 - (r % 4) * 23; x < 620; x += 92) {
      const a = Math.max(20, x), w = Math.min(x + 92, 620) - a, h = Math.min(14, 336 - y); if (w <= 0) continue;
      R(a, y, w, h, ['#6e4a44', '#63403c', '#79524a'][rnd() * 3 | 0]); R(a, y, w, 1, '#341c24'); R(a, y, 1, h, '#341c24');
    }
    /* le tapis rond */
    disc(320, 228, 170, 78, '#3a1434'); disc(320, 228, 164, 74, '#8a3050'); disc(320, 228, 130, 58, '#c89858'); disc(320, 228, 122, 54, '#38507a'); disc(320, 228, 64, 28, '#8a3050');
    for (const x of [20, 617]) R(x, 28, 3, 308, '#1c0c18');
    /* une étagère de peluches sans yeux et une fenêtre */
    R(80, 40, 74, 46, '#2a1430'); R(84, 44, 66, 38, '#14205a'); disc(136, 56, 7, 7, '#fff3c8'); R(116, 44, 2, 38, '#2a1430');
    R(200, 74, 190, 5, '#2a1418'); for (let i = 0; i < 5; i++) { const x = 216 + i * 40, c = ['#a8744c', '#e8a0b0', '#8ab0d0', '#c8b070', '#9a78b8'][i]; disc(x, 64, 9, 10, c); disc(x, 50, 8, 7, c); disc(x - 6, 45, 3, 3, c); disc(x + 6, 45, 3, 3, c); R(x - 4, 49, 2, 2, '#140c18'); R(x + 3, 49, 2, 2, '#140c18'); }
    /* petits jouets éparpillés */
    for (let i = 0; i < 40; i++) { const x = 40 + rnd() * 560, y = 115 + rnd() * 210; disc(x, y, 3, 2.5, ['#e05050', '#f0d040', '#50a0e0', '#60c070'][rnd() * 4 | 0]); R(x - 1, y - 2, 1, 1, '#fff'); }
  }

  const MEUBLES = {
    porte: { pied: 312, dessin() {
      R(496, 30, 46, 76, '#2a1430'); R(500, 34, 38, 72, '#140c1c'); R(500, 34, 16, 72, '#f0b060'); R(516, 34, 22, 72, '#8a5440'); R(519, 40, 16, 26, '#a06850'); R(519, 72, 16, 28, '#a06850'); disc(520, 70, 2, 2, '#ffe0a0');
    } },
    cubes: { pied: 462, obstacle: [120, 378, 360, 462], places: [[0, 0], [0, 390], [330, 0]], dessin() {
      ombre(80, 154, 40);
      const cube = (x, y, c) => { R(x, y, 28, 28, '#2a1418'); R(x + 2, y + 2, 24, 24, c); R(x + 6, y + 6, 16, 16, '#f4e9c8'); R(x + 10, y + 10, 8, 8, c); };
      cube(42, 126, '#e05050'); cube(72, 128, '#50a0e0'); cube(56, 99, '#60c070');
    } },
    theatre: { pied: 420, obstacle: [1590, 312, 1830, 420], dessin() {
      ombre(570, 141, 40); R(532, 50, 76, 90, '#2a1430'); R(536, 66, 68, 70, '#3a1434'); R(536, 54, 68, 14, '#e8c048'); for (const x of [536, 584]) { R(x, 68, 20, 50, '#c83850'); R(x + 6, 68, 3, 50, '#8a2038'); R(x + 14, 68, 3, 50, '#8a2038'); } disc(570, 96, 9, 9, '#f4d8c0'); R(562, 104, 16, 18, '#4a78c0'); R(566, 94, 2, 2, '#140c18'); R(573, 94, 2, 2, '#140c18'); R(536, 118, 68, 18, '#8a5434');
    } },
    cheval: { pied: 768, obstacle: [1500, 690, 1710, 768], places: [[0, 0], [-1140, -90], [-540, 180]], dessin() {
      ombre(535, 256, 40); q_bascule(); R(516, 214, 36, 20, '#f4e9c8'); R(544, 194, 12, 26, '#f4e9c8'); R(550, 192, 16, 11, '#f4e9c8'); R(560, 196, 2, 2, '#140c18'); R(540, 192, 5, 24, '#c83850'); R(512, 216, 5, 18, '#c83850'); R(526, 210, 16, 6, '#4a78c0'); for (const x of [520, 544]) R(x, 232, 5, 20, '#d8c8a8');
    } },
    train: { pied: 906, obstacle: [120, 852, 390, 906], places: [[0, 0], [1230, 0], [0, -330]], dessin() {
      ombre(85, 302, 46);
      for (const [x, c] of [[42, '#c83850'], [72, '#60c070'], [102, '#f0c040']]) { R(x, 282, 26, 16, '#2a1418'); R(x + 2, 284, 22, 12, c); disc(x + 6, 299, 5, 5, '#3a3458'); disc(x + 20, 299, 5, 5, '#3a3458'); }
      R(46, 270, 8, 14, '#3a3458'); R(60, 274, 10, 10, '#c83850');
    } },
  };
  /* Les patins du cheval à bascule */
  function q_bascule() { for (let i = 0; i < 70; i++) { const x = 500 + i, y = 254 - ((i - 35) ** 2) / 120; R(x, y, 1, 4, '#8a5434'); } }

  NM.decors.jouets = NM.fabriquerDecor({
    graine: 97, lumiere, fond, meubles: MEUBLES,
    limites: { x0: 90, x1: 1830, y0: 335, y1: 985 },
    depart: { x: 960, y: 700 },
    lampe: { x: 1530, y: 120 },
    cible: 'porte',
    lit: { x: 1557, y: 250, places: [[1557, 345], [1480, 355], [1630, 355], [1520, 430], [1600, 500], [1440, 440], [1665, 500]] },
    apparitions: [[900, 370], [560, 400], [1160, 360], [130, 560], [130, 760], [480, 950], [660, 960], [1060, 960], [1420, 965], [1780, 760], [1780, 580]],
  });
})();
