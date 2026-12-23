/* L'entrée de la maison, première pièce du cauchemar du dentiste. Les spectres visent la porte du fond, qui mène à l'intérieur. */
(() => {
  const { rnd, R, disc, lueur } = NM.dessin;
  const BW = 640, BH = 360, ombre = NM.ombreSol;

  function lumiere() {
    R(0, 0, BW, BH, '#9490c8');
    lueur(320, 70, 130, '#c87830', .8); lueur(560, 190, 130, '#3870a0', .8); lueur(220, 230, 180, '#805870', .7);
  }

  function fond(q) {
    const ciel = q.createRadialGradient(320, 190, 60, 320, 190, 390); ciel.addColorStop(0, '#2c2270'); ciel.addColorStop(1, '#07041a'); q.fillStyle = ciel; q.fillRect(0, 0, BW, BH);
    for (let i = 0; i < 300; i++) R(rnd() * BW, rnd() * BH, 1, 1, rnd() > .8 ? '#fff' : '#6a78c8');
    R(20, 336, 600, 14, '#1c0e2c');
    R(20, 28, 600, 76, '#8a5058'); for (let x = 24; x < 616; x += 14) R(x, 28, 6, 70, '#96606a');
    R(20, 28, 600, 4, '#c89060'); R(20, 80, 600, 24, '#5a3440'); R(20, 80, 600, 2, '#c08880');
    /* tomettes */
    for (let y = 104, r = 0; y < 336; y += 18, r++) for (let x = 20 - (r % 2) * 14; x < 620; x += 28) {
      const a = Math.max(x, 20), w = Math.min(x + 28, 620) - a; if (w <= 0) continue;
      const h = Math.min(18, 336 - y); R(a, y, w, h, ['#a05844', '#945040', '#ac644c', '#8a4a3c'][rnd() * 4 | 0]); R(a, y, w, 1, '#4a2430'); R(a, y, 1, h, '#4a2430');
    }
    for (const x of [20, 617]) R(x, 28, 3, 308, '#2c1430');
    /* porte d'entrée, fermée à clé, avec le courrier */
    R(96, 30, 50, 76, '#3a1c24'); R(100, 34, 42, 72, '#3f6a5a'); R(105, 40, 32, 24, '#508068'); R(105, 72, 32, 28, '#508068'); disc(134, 70, 2, 2, '#ffe0a0'); R(112, 68, 16, 4, '#c89858'); disc(121, 50, 5, 5, '#16246a');
    /* le rendez-vous affiché au mur : une dent entourée en rouge */
    R(236, 40, 34, 40, '#f4ecd8'); R(236, 40, 34, 7, '#3f8a9a'); disc(253, 62, 8, 7, '#ffffff'); R(247, 62, 5, 11, '#ffffff'); R(254, 62, 5, 11, '#ffffff');
    q.strokeStyle = '#e0303c'; q.lineWidth = 2; q.beginPath(); q.arc(253, 63, 14, 0, 7); q.stroke();
    for (const [x, c] of [[408, '#4ab0a0'], [440, '#e8902e']]) { R(x, 42, 22, 28, '#2a1430'); R(x + 2, 44, 18, 24, '#e8d8b8'); disc(x + 11, 58, 6, 6, c); }
    /* long tapis de passage */
    q.save(); q.translate(320, 222); q.rotate(.03); R(-210, -34, 420, 68, '#d8a058'); R(-204, -29, 408, 58, '#2c4a7a'); R(-190, -18, 380, 36, '#7a3060'); for (let x = -180; x < 190; x += 28) disc(x, 0, 5, 7, '#f0c070'); for (let y = -30; y < 34; y += 5) { R(-219, y, 9, 2, '#e8d8b8'); R(210, y, 9, 2, '#e8d8b8'); } q.restore();
    /* prospectus et brosse à dents oubliée */
    for (const [x, y] of [[130, 140], [500, 290], [200, 310]]) { q.save(); q.translate(x, y); q.rotate(rnd() * 6); R(-4, -5, 8, 10, '#f0ecf8'); disc(0, -1, 2.5, 2, '#60b0c8'); R(-2, 2, 4, 1, '#7a70a0'); q.restore(); }
    R(470, 170, 20, 3, '#40c0d8'); R(487, 167, 6, 3, '#fff');
  }

  const MEUBLES = {
    portemanteau: { pied: 444, obstacle: [96, 390, 192, 444], dessin() {
      ombre(48, 149, 20); R(46, 60, 5, 88, '#8a5444'); R(36, 144, 26, 5, '#5a3034'); R(34, 66, 30, 4, '#8a5444');
      R(28, 70, 20, 42, '#b04a6c'); R(28, 70, 5, 42, '#d06888'); R(50, 70, 18, 34, '#3f7a9a'); disc(48, 58, 12, 7, '#4a3044'); R(36, 58, 24, 4, '#2a1430');
    } },
    chaussures: { pied: 414, obstacle: [1590, 330, 1824, 414], dessin() {
      ombre(569, 139, 40); R(530, 104, 78, 34, '#3a1c24'); R(533, 107, 72, 28, '#8a5444'); R(528, 100, 82, 7, '#b07850'); R(568, 107, 2, 28, '#3a1c24'); R(556, 120, 7, 3, '#e0b060'); R(575, 120, 7, 3, '#e0b060');
      for (const [x, c] of [[540, '#c04a54'], [552, '#c04a54'], [586, '#5a6ac0'], [598, '#5a6ac0']]) { disc(x, 141, 6, 3, '#2a1030'); disc(x, 140, 5, 2.5, c); }
      R(544, 84, 12, 16, '#4ab0a0'); disc(550, 80, 9, 7, '#62b070'); R(580, 92, 18, 8, '#e8d8b8');
    } },
    porte: { pied: 312, dessin() {
      R(496, 30, 46, 76, '#3a1c24'); R(500, 34, 38, 72, '#1c2050'); R(500, 34, 16, 72, '#f0b060'); R(516, 34, 22, 72, '#8a5040'); R(519, 40, 16, 26, '#a06850'); R(519, 72, 16, 28, '#a06850'); disc(520, 70, 2, 2, '#ffe0a0');
    } },
    banc: { pied: 750, obstacle: [648, 672, 960, 750], places: [[0, 0], [-180, 60], [270, -30], [120, -180]], dessin() {
      ombre(268, 250, 56); R(216, 226, 104, 14, '#3a1c24'); R(219, 228, 98, 9, '#c08058'); R(219, 228, 98, 2, '#e8b080'); for (const x of [222, 308]) R(x, 240, 6, 11, '#3a1c24');
      R(230, 215, 34, 13, '#3f8a7a'); R(232, 210, 20, 8, '#62b0a0'); disc(292, 222, 12, 8, '#c89858'); R(284, 214, 16, 3, '#8a5a38');
    } },
    parapluies: { pied: 690, obstacle: [1500, 648, 1566, 690], places: [[0, 0], [60, 180], [-150, -120]], dessin() {
      ombre(511, 229, 13); for (const [x, c] of [[505, '#c04a54'], [511, '#5a6ac0'], [517, '#f0c070']]) { R(x, 180, 3, 30, c); R(x - 3, 178, 6, 3, '#2a1430'); }
      R(501, 204, 21, 25, '#3a3458'); R(503, 206, 17, 21, '#9a96b8'); R(501, 204, 21, 4, '#c4c0d8');
    } },
    plante: { pied: 906, obstacle: [132, 876, 204, 906], places: [[0, 0], [60, -330], [1500, -30]], dessin() {
      ombre(56, 302, 16); R(46, 286, 20, 17, '#b06048'); R(44, 283, 24, 4, '#d08060'); for (let i = 0; i < 40; i++) { const a = rnd() * 6.283, d = rnd() * 17; disc(56 + Math.cos(a) * d, 266 + Math.sin(a) * d, 4, 3, rnd() > .5 ? '#3f8a5a' : '#62b070'); }
    } },
    carton: { pied: 912, obstacle: [1356, 858, 1470, 912], places: [[0, 0], [240, -60], [-570, 0]], dessin() {
      ombre(471, 304, 22); R(452, 280, 38, 24, '#8a5a38'); R(452, 280, 38, 5, '#c89858'); R(468, 280, 6, 24, '#e8d8b8'); R(456, 270, 14, 11, '#c89858');
    } },
  };

  NM.decors.entree = NM.fabriquerDecor({
    graine: 41, lumiere, fond, meubles: MEUBLES,
    limites: { x0: 90, x1: 1830, y0: 335, y1: 985 },
    depart: { x: 420, y: 660 },
    lampe: { x: 960, y: 200 },
    cible: 'porte',
    lit: { x: 1557, y: 250, places: [[1557, 345], [1480, 355], [1540, 440], [1600, 450], [1450, 430], [1380, 370], [1440, 480]] },
    apparitions: [[360, 360], [660, 380], [960, 360], [130, 560], [130, 800], [300, 950], [660, 960], [1080, 960], [1620, 960], [1780, 840], [1780, 560]],
  });
})();
