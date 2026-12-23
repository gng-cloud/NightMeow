/* L'escalier du grenier : une volée de marches raides, les poutres sous le toit, une lucarne et la trappe de lumière.
   La petite porte du fond mène au coin des vieux jouets. */
(() => {
  const { rnd, R, disc, lueur } = NM.dessin;
  const BW = 640, BH = 360, ombre = NM.ombreSol;

  function lumiere() {
    R(0, 0, BW, BH, '#807ca4');
    lueur(320, 60, 170, '#5870b0', .9); lueur(520, 90, 120, '#c87830', .8); lueur(320, 240, 190, '#605070', .6);
  }

  function fond(q) {
    const ciel = q.createRadialGradient(320, 190, 60, 320, 190, 390); ciel.addColorStop(0, '#241a58'); ciel.addColorStop(1, '#06031a'); q.fillStyle = ciel; q.fillRect(0, 0, BW, BH);
    R(20, 336, 600, 14, '#1c0e1c');
    /* le mur de planches sous le toit */
    R(20, 28, 600, 76, '#4a2c2c');
    for (let x = 20; x < 620; x += 18) { R(x, 28, 17, 76, ['#6a4034', '#5e3830', '#764a3a'][rnd() * 3 | 0]); R(x, 28, 1, 76, '#2a1418'); R(x + 4 + rnd() * 8, 40 + rnd() * 50, 2, 2, '#2a1418'); }
    R(20, 100, 600, 4, '#241018');
    /* le parquet */
    for (let y = 104, r = 0; y < 336; y += 14, r++) for (let x = 20 - (r % 4) * 23; x < 620; x += 92) {
      const a = Math.max(20, x), w = Math.min(x + 92, 620) - a, h = Math.min(14, 336 - y); if (w <= 0) continue;
      R(a, y, w, h, ['#7a5040', '#6e4638', '#855a46'][rnd() * 3 | 0]); R(a, y, w, 1, '#3a2024'); R(a, y, 1, h, '#3a2024');
    }
    for (const x of [20, 617]) R(x, 28, 3, 308, '#1c0c18');
    /* la lucarne ronde sur la nuit */
    disc(320, 58, 30, 26, '#2a1418'); disc(320, 58, 25, 21, '#14205a'); disc(330, 52, 7, 7, '#fff3c8'); for (let i = 0; i < 14; i++) R(302 + rnd() * 36, 44 + rnd() * 28, 1, 1, '#cfe0ff'); R(319, 36, 2, 44, '#2a1418'); R(294, 57, 52, 2, '#2a1418');
    /* les poutres en biais */
    q.strokeStyle = '#2a1418'; q.lineWidth = 9; for (const [a, b, c, d] of [[20, 70, 150, 18], [620, 70, 490, 18], [150, 18, 490, 18]]) { q.beginPath(); q.moveTo(a, b); q.lineTo(c, d); q.stroke(); }
    /* l'escalier raide d'où l'on vient, à gauche */
    R(36, 296, 92, 40, '#1c0c18');
    for (let i = 0; i < 5; i++) { R(40 + i * 3, 300 + i * 7, 84 - i * 6, 6, '#a06c48'); R(40 + i * 3, 305 + i * 7, 84 - i * 6, 2, '#4a2c28'); }
    /* toiles et poussière */
    q.strokeStyle = 'rgba(230,230,255,.45)'; q.lineWidth = 1;
    for (const [x, sx] of [[23, 1], [617, -1]]) for (let i = 0; i <= 4; i++) { q.beginPath(); q.moveTo(x, 29); q.lineTo(x + sx * Math.cos(i * .39) * 50, 29 + Math.sin(i * .39) * 50); q.stroke(); }
    for (let i = 0; i < 220; i++) R(22 + rnd() * 592, 106 + rnd() * 226, 1, 1, 'rgba(220,210,240,.5)');
  }

  const MEUBLES = {
    porte: { pied: 312, dessin() {
      R(496, 40, 46, 66, '#2a1418'); R(500, 44, 38, 62, '#140c1c'); R(500, 44, 16, 62, '#f0b060'); R(516, 44, 22, 62, '#8a5440'); for (let x = 522; x < 536; x += 7) R(x, 44, 1, 62, '#4a2c28'); disc(520, 76, 2, 2, '#ffe0a0');
    } },
    malle: { pied: 462, obstacle: [120, 372, 372, 462], places: [[0, 0], [0, 390], [330, 0]], dessin() {
      ombre(82, 154, 44); R(40, 122, 84, 32, '#2a1418'); R(43, 125, 78, 26, '#3f6a6a'); disc(82, 124, 42, 9, '#2a1418'); disc(82, 123, 39, 7, '#5a9090'); for (const x of [58, 104]) R(x, 118, 5, 34, '#c89858'); R(78, 134, 8, 8, '#f0d070');
    } },
    carton: { pied: 414, obstacle: [1620, 320, 1830, 414], dessin() {
      ombre(575, 139, 36);
      const carton = (x, y, w, h) => { R(x, y, w, h, '#3a2418'); R(x + 2, y + 2, w - 4, h - 4, '#b88c58'); R(x + w / 2 - 3, y + 2, 6, h - 4, '#e0c088'); R(x + 2, y + 2, w - 4, 3, '#8a6438'); };
      carton(548, 104, 36, 34); carton(586, 112, 28, 26); carton(560, 78, 32, 26);
    } },
    lampadaire: { pied: 792, obstacle: [1530, 750, 1626, 792], places: [[0, 0], [-1200, -90], [-540, 150]], dessin() {
      ombre(526, 264, 17); R(524, 190, 4, 74, '#c89858'); disc(526, 262, 14, 4, '#6a4028'); R(512, 174, 28, 22, '#3a1c24'); R(514, 176, 24, 18, '#d0586c'); R(514, 192, 24, 3, '#ffe0a0');
    } },
    rouleaux: { pied: 894, obstacle: [150, 846, 330, 894], places: [[0, 0], [1260, 0], [0, -330]], dessin() {
      ombre(80, 298, 34); for (const [y, c] of [[290, '#7a3c50'], [278, '#3f5a8a']]) { R(50, y - 7, 60, 13, '#1c0c18'); R(52, y - 6, 56, 11, c); disc(108, y, 6, 6, '#e0c088'); disc(108, y, 2.5, 2.5, '#3a2418'); }
    } },
  };

  NM.decors.combles = NM.fabriquerDecor({
    graine: 83, lumiere, fond, meubles: MEUBLES,
    limites: { x0: 90, x1: 1830, y0: 335, y1: 985 },
    depart: { x: 640, y: 700 },
    lampe: { x: 1578, y: 555 },
    cible: 'porte',
    lit: { x: 1557, y: 250, places: [[1557, 345], [1480, 355], [1630, 355], [1520, 430], [1600, 500], [1440, 440], [1665, 500]] },
    apparitions: [[900, 370], [560, 400], [1160, 360], [130, 560], [130, 760], [420, 950], [660, 960], [1060, 960], [1420, 965], [1780, 760], [1780, 580]],
  });
})();
