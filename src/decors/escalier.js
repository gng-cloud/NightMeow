/* L'escalier de la cave : des marches qui descendent le long du mur, des tonneaux, du charbon. La porte du fond mène à la réserve. */
(() => {
  const { rnd, R, disc, lueur } = NM.dessin;
  const BW = 640, BH = 360, ombre = NM.ombreSol;

  function lumiere() {
    R(0, 0, BW, BH, '#8a84ac');
    lueur(120, 70, 140, '#c89040', .8); lueur(520, 90, 120, '#c87830', .8); lueur(320, 230, 190, '#506078', .6);
  }

  function fond(q) {
    const ciel = q.createRadialGradient(320, 190, 60, 320, 190, 390); ciel.addColorStop(0, '#2c2270'); ciel.addColorStop(1, '#07041a'); q.fillStyle = ciel; q.fillRect(0, 0, BW, BH);
    for (let i = 0; i < 300; i++) R(rnd() * BW, rnd() * BH, 1, 1, rnd() > .8 ? '#fff' : '#6a78c8');
    R(20, 336, 600, 14, '#1c0e2c');
    /* mur de vieilles pierres */
    R(20, 28, 600, 76, '#3a3048');
    for (let y = 29, r = 0; y < 100; y += 12, r++) for (let x = 20 - (r % 2) * 14; x < 620; x += 29) {
      const a = Math.max(20, x), w = Math.min(x + 27, 620) - a; if (w <= 0) continue;
      R(a, y, w, 10, ['#6c5c70', '#5e5068', '#766478'][rnd() * 3 | 0]); R(a, y, w, 1, '#9a88a0');
    }
    R(20, 100, 600, 4, '#241830');
    /* sol de terre battue et dalles */
    for (let y = 104, r = 0; y < 336; y += 20, r++) for (let x = 20 - (r % 3) * 11; x < 620; x += 34) {
      const a = Math.max(20, x), w = Math.min(x + 34, 620) - a, h = Math.min(20, 336 - y); if (w <= 0) continue;
      R(a, y, w, h, ['#6a5450', '#5e4a4a', '#735c54'][rnd() * 3 | 0]); R(a, y, w, 1, '#3a2830'); R(a, y, 1, h, '#3a2830');
    }
    for (let i = 0; i < 260; i++) R(22 + rnd() * 592, 106 + rnd() * 226, 1 + rnd() * 2, 1, rnd() > .5 ? '#8a7268' : '#3a2830');
    for (const x of [20, 617]) R(x, 28, 3, 308, '#1c0e24');
    /* l'escalier contre le mur, sa rampe et l'ampoule qui pend */
    for (let i = 0; i < 8; i++) { const x = 60 + i * 17, y = 34 + i * 10; R(x, y, 26, 104 - y, '#4a2c28'); R(x, y, 26, 5, '#b07850'); R(x, y + 5, 26, 2, '#6a3c38'); }
    q.strokeStyle = '#c89858'; q.lineWidth = 3; q.beginPath(); q.moveTo(58, 16); q.lineTo(196, 88); q.stroke();
    R(319, 0, 1, 40, '#14080c'); disc(319, 44, 5, 6, '#ffe8a0'); R(316, 36, 7, 4, '#6c6894');
    /* toiles d'araignée dans les coins */
    q.strokeStyle = 'rgba(230,230,255,.55)'; q.lineWidth = 1;
    for (const [x, sx] of [[23, 1], [617, -1]]) {
      for (let i = 0; i <= 4; i++) { q.beginPath(); q.moveTo(x, 29); q.lineTo(x + sx * Math.cos(i * .39) * 46, 29 + Math.sin(i * .39) * 46); q.stroke(); }
      for (const r of [14, 26, 38]) { q.beginPath(); q.arc(x, 29, r, sx > 0 ? 0 : Math.PI / 2, sx > 0 ? Math.PI / 2 : Math.PI); q.stroke(); }
    }
    /* quelques boulets et un vieux journal */
    for (let i = 0; i < 14; i++) disc(540 + rnd() * 40, 300 + rnd() * 18, 3, 2, '#140c18');
    q.save(); q.translate(250, 280); q.rotate(.4); R(-9, -6, 18, 12, '#d8d0c0'); for (let y = -3; y < 5; y += 3) R(-7, y, 14, 1, '#7a7488'); q.restore();
  }

  const MEUBLES = {
    porte: { pied: 312, dessin() {
      R(496, 30, 46, 76, '#3a1c24'); R(500, 34, 38, 72, '#140c1c'); R(500, 34, 16, 72, '#f0b060'); R(516, 34, 22, 72, '#7a4a38'); for (let x = 522; x < 536; x += 7) R(x, 34, 1, 72, '#4a2c28'); R(516, 46, 22, 4, '#3a3458'); R(516, 88, 22, 4, '#3a3458'); disc(520, 70, 2, 2, '#ffe0a0');
    } },
    tonneaux: { pied: 462, obstacle: [90, 342, 420, 462], dessin() {
      ombre(85, 154, 58);
      for (const x of [34, 80]) { disc(x + 22, 130, 24, 26, '#2a1410'); disc(x + 22, 130, 21, 24, '#8a5434'); for (const y of [116, 130, 144]) R(x + 2, y, 40, 3, '#3a3458'); R(x + 10, 110, 4, 40, '#a86c48'); }
    } },
    caisses: { pied: 414, obstacle: [1650, 318, 1830, 414], dessin() {
      ombre(580, 139, 32);
      const caisse = (x, y, w, h) => { R(x, y, w, h, '#3a1c24'); R(x + 2, y + 2, w - 4, h - 4, '#a8744c'); R(x + 2, y + h / 2, w - 4, 2, '#6a3c28'); R(x + w / 2 - 1, y + 2, 2, h - 4, '#6a3c28'); };
      caisse(552, 102, 34, 36); caisse(584, 112, 28, 26); caisse(562, 78, 28, 26);
    } },
    charbon: { pied: 918, obstacle: [1500, 840, 1710, 918], places: [[0, 0], [0, -300], [-1200, -30]], dessin() {
      ombre(535, 306, 36); R(503, 286, 64, 20, '#4a2c28'); R(506, 289, 58, 15, '#7a4a38');
      for (let i = 0; i < 24; i++) disc(510 + rnd() * 50, 280 + rnd() * 10, 6, 5, rnd() > .5 ? '#1c1024' : '#2c1c34');
      for (let i = 0; i < 6; i++) R(510 + rnd() * 50, 278 + rnd() * 8, 2, 1, '#8a80b8');
      R(558, 256, 3, 28, '#c89858'); R(553, 282, 13, 8, '#9c98c0');
    } },
    tabouret: { pied: 702, obstacle: [1230, 660, 1320, 702], places: [[0, 0], [150, 180], [-540, -150]], dessin() {
      ombre(425, 233, 15); for (const x of [414, 434]) R(x, 214, 3, 19, '#3a1c24'); R(409, 209, 32, 8, '#3a1c24'); R(411, 210, 28, 5, '#c08058'); R(419, 196, 12, 13, '#6c6894'); R(421, 199, 8, 7, '#ffd870'); R(422, 192, 6, 4, '#3a3458');
    } },
    seau: { pied: 750, obstacle: [552, 708, 636, 750], places: [[0, 0], [360, -90], [-240, -240]], dessin() {
      ombre(198, 249, 17); R(186, 228, 24, 20, '#2a2448'); R(188, 230, 20, 16, '#9c98c0'); R(188, 236, 20, 2, '#6c6894'); disc(198, 229, 12, 4, '#3a3458'); disc(198, 229, 9, 2.5, '#60a0c0');
    } },
  };

  NM.decors.escalier = NM.fabriquerDecor({
    graine: 71, lumiere, fond, meubles: MEUBLES,
    limites: { x0: 90, x1: 1830, y0: 335, y1: 985 },
    depart: { x: 640, y: 700 },
    lampe: { x: 957, y: 135 },
    cible: 'porte',
    lit: { x: 1557, y: 250, places: [[1557, 345], [1480, 355], [1630, 355], [1520, 430], [1600, 500], [1440, 440], [1665, 500]] },
    apparitions: [[900, 370], [560, 400], [1160, 360], [130, 560], [130, 760], [420, 950], [660, 960], [1060, 960], [1420, 965], [1780, 760], [1780, 580]],
  });
})();
