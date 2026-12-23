/* La cuisine, première pièce du cauchemar de l'examen. Les spectres foncent vers la porte, au fond, qui mène à la chambre. */
(() => {
  const { rnd, R, disc, lueur, E, sculpter } = NM.dessin;
  const BW = 640, BH = 360, ombre = NM.ombreSol;

  function lumiere() {
    R(0, 0, BW, BH, '#8f94cc');
    lueur(470, 70, 120, '#c87830', .9); lueur(360, 200, 190, '#806050', .7); lueur(110, 120, 150, '#3858a0', .9);
  }

  function fond(q) {
    const ciel = q.createRadialGradient(320, 190, 60, 320, 190, 390); ciel.addColorStop(0, '#2c2270'); ciel.addColorStop(1, '#07041a'); q.fillStyle = ciel; q.fillRect(0, 0, BW, BH);
    for (let i = 0; i < 300; i++) R(rnd() * BW, rnd() * BH, 1, 1, rnd() > .8 ? '#fff' : '#6a78c8');
    R(20, 336, 600, 14, '#1c0e2c');
    /* mur peint et faïence */
    R(20, 28, 600, 76, '#3c5a68'); R(20, 28, 600, 4, '#c89060');
    for (let y = 62; y < 100; y += 10) for (let x = 20; x < 620; x += 14) { R(x, y, 13, 9, (x / 14 + y / 10) % 2 < 1 ? '#8fb4b0' : '#7aa0a4'); R(x, y, 13, 1, '#c4dcd4'); }
    R(20, 100, 600, 4, '#4a3044');
    /* carrelage en damier */
    for (let y = 104, r = 0; y < 336; y += 22, r++) for (let x = 20, c = 0; x < 620; x += 30, c++) {
      const w = Math.min(30, 620 - x), h = Math.min(22, 336 - y);
      R(x, y, w, h, (r + c) % 2 ? '#8a5c58' : '#d8b890'); R(x, y, w, 1, '#4a2c38'); R(x, y, 1, h, '#4a2c38');
      for (let i = 0; i < 3; i++) R(x + rnd() * w, y + rnd() * h, 2, 1, 'rgba(60,20,30,.25)');
    }
    for (const x of [20, 617]) R(x, 28, 3, 308, '#2c1430');
    /* fenêtre au-dessus de l'évier */
    R(84, 34, 58, 40, '#8a5a60'); R(88, 38, 50, 32, '#16246a');
    for (let i = 0; i < 12; i++) R(89 + rnd() * 47, 39 + rnd() * 29, 1, 1, '#cfe0ff');
    R(112, 38, 2, 32, '#8a5a60'); disc(127, 47, 5, 5, '#fff3c8');
    /* casseroles suspendues */
    R(300, 36, 90, 2, '#c89858');
    for (const [x, r, c] of [[312, 8, '#c87850'], [336, 11, '#9aa0b8'], [362, 9, '#c87850'], [380, 6, '#9aa0b8']]) { R(x, 38, 1, 8, '#c89858'); disc(x, 46 + r, r, r * .8, c); disc(x, 44 + r, r * .8, r * .35, '#3a2438'); R(x - 1, 42, 3, 8, '#2a1430'); }
    /* horloge et calendrier de l'examen */
    disc(258, 48, 11, '#2a1430'); disc(258, 48, 9, '#f4ecd8'); R(257, 41, 2, 8, '#2a1430'); R(258, 47, 6, 2, '#2a1430');
    R(406, 40, 28, 32, '#f4ecd8'); R(406, 40, 28, 7, '#c04a54');
    for (let i = 0; i < 12; i++) R(409 + (i % 4) * 6, 51 + (i / 4 | 0) * 6, 3, 3, '#9a90b8');
    q.strokeStyle = '#e0303c'; q.lineWidth = 1.5; q.beginPath(); q.arc(422, 64, 5, 0, 7); q.stroke();
    /* gamelles, miettes et copies notées 0 */
    for (const [x, c] of [[206, '#e06878'], [224, '#4ab0a0']]) { disc(x, 286, 8, 5, '#2a1030'); disc(x, 285, 7, 4, c); disc(x, 284, 4, 2, '#7a4a30'); }
    for (const [x, y] of [[170, 170], [470, 300], [300, 320]]) { q.save(); q.translate(x, y); q.rotate(rnd() * 6); R(-4, -5, 8, 10, '#f0ecf8'); R(-3, -2, 5, 1, '#7a70a0'); R(-2, 1, 3, 2, '#e0303c'); q.restore(); }
  }

  const tabouret = (x, y) => { ombre(x, y + 2, 12); for (const d of [-7, 5]) R(x + d, y - 12, 2, 14, '#3a1c24'); disc(x, y - 13, 11, 5, '#3a1c24'); disc(x, y - 14, 10, 4, '#c08058'); };

  const MEUBLES = {
    /* plan de travail avec l'évier, puis le fourneau */
    evier: { pied: 396, obstacle: [90, 300, 510, 396], dessin() {
      ombre(100, 133, 74); R(30, 92, 140, 40, '#3a1c24'); R(33, 96, 134, 34, '#8a5444'); for (const x of [40, 74, 108]) { R(x, 100, 28, 26, '#9a6250'); R(x, 100, 28, 1, '#c08468'); R(x + 11, 104, 6, 2, '#e0b060'); }
      R(28, 86, 144, 9, '#d8d0e0'); R(28, 86, 144, 2, '#ffffff'); R(92, 88, 40, 6, '#6a708c'); R(108, 76, 3, 12, '#c8c8e0'); R(108, 76, 12, 3, '#c8c8e0');
      for (let i = 0; i < 4; i++) disc(45 + i * 3, 84 - i * 4, 11, 3, i % 2 ? '#e8e0f0' : '#b8b0d0'); R(142, 72, 14, 14, '#e06878'); disc(149, 72, 7, 3, '#f8a0a8');
    } },
    fourneau: { pied: 396, obstacle: [1260, 300, 1458, 396], dessin() {
      ombre(453, 133, 36); R(420, 88, 66, 44, '#2a1430'); R(423, 91, 60, 38, '#c4c0d8'); R(429, 101, 48, 22, '#2a1430'); R(433, 105, 40, 14, '#ff9a40'); R(437, 110, 32, 7, '#ffd070');
      for (let i = 0; i < 4; i++) disc(433 + i * 13, 96, 3, 2.5, '#5a3a50'); R(420, 84, 66, 7, '#3a3050'); disc(437, 85, 9, 3, '#1c1030'); disc(468, 85, 9, 3, '#1c1030');
      R(428, 72, 18, 13, '#c87850'); R(446, 75, 10, 3, '#c87850'); disc(437, 72, 9, 3, '#e8a878');
    } },
    frigo: { pied: 444, obstacle: [1656, 300, 1830, 444], dessin() {
      ombre(580, 149, 34); R(552, 46, 58, 102, '#3a3458'); R(555, 49, 52, 96, '#dcdcf0'); R(555, 84, 52, 3, '#7a74a0'); R(560, 62, 3, 16, '#6a6490'); R(560, 92, 3, 24, '#6a6490');
      for (const [x, y, c] of [[576, 58, '#e06878'], [590, 68, '#4ab0a0'], [580, 96, '#ffd060']]) R(x, y, 7, 7, c); R(584, 104, 14, 18, '#f8f4ff'); R(586, 108, 10, 2, '#7a70a0'); R(588, 114, 5, 4, '#e0303c');
    } },
    porte: { pied: 312, dessin() {
      R(496, 30, 46, 76, '#3a1c24'); R(500, 34, 38, 72, '#1c2050'); R(500, 34, 16, 72, '#f0b060'); R(516, 34, 22, 72, '#8a5040'); R(519, 40, 16, 26, '#a06850'); R(519, 72, 16, 28, '#a06850'); disc(520, 70, 2, 2, '#ffe0a0');
    } },
    table: { pied: 762, obstacle: [720, 672, 1020, 762], places: [[0, 0], [-210, -60], [240, 40], [330, -90]], dessin() {
      ombre(290, 253, 58); for (const x of [242, 334]) R(x, 232, 5, 22, '#3a1c24'); R(232, 222, 116, 18, '#3a1c24'); R(235, 219, 110, 17, '#c08058'); R(235, 219, 110, 2, '#e8b080');
      disc(262, 224, 10, 4, '#e8e0f0'); disc(262, 223, 5, 2, '#d8a040'); R(296, 210, 8, 14, '#4ab0a0'); disc(322, 224, 11, 4, '#8a5a38'); disc(318, 220, 4, 4, '#e0505c'); disc(326, 221, 4, 4, '#f0b040');
    } },
    tabouret1: { pied: 876, obstacle: [396, 846, 462, 876], places: [[0, 0], [180, 40], [90, -300]], dessin() { tabouret(143, 290); } },
    tabouret2: { pied: 678, obstacle: [1446, 648, 1512, 678], places: [[0, 0], [-60, 210], [120, -60]], dessin() { tabouret(493, 224); } },
    poubelle: { pied: 930, obstacle: [1680, 876, 1758, 930], places: [[0, 0], [-180, 20], [30, -360]], dessin() {
      ombre(573, 309, 17); R(560, 280, 27, 29, '#3a3458'); R(562, 282, 23, 25, '#9a96b8'); for (let x = 566; x < 584; x += 6) R(x, 285, 2, 20, '#6a6490'); disc(573, 280, 15, 5, '#c4c0d8'); disc(579, 275, 5, 4, '#f0ecf8');
    } },
    cageot: { pied: 570, obstacle: [120, 522, 222, 570], places: [[0, 0], [0, 270], [30, 120]], dessin() {
      ombre(57, 189, 22); R(40, 168, 36, 22, '#8a5a38'); for (let y = 171; y < 188; y += 6) R(40, y, 36, 2, '#c89858'); for (const [x, c] of [[48, '#f0b040'], [58, '#e0505c'], [68, '#80b850']]) disc(x, 167, 6, 5, c);
    } },
  };

  NM.decors.cuisine = NM.fabriquerDecor({
    graine: 23, lumiere, fond, meubles: MEUBLES,
    limites: { x0: 90, x1: 1830, y0: 335, y1: 985 },
    depart: { x: 420, y: 700 },
    lampe: { x: 1360, y: 300 },
    cible: 'porte',
    lit: { x: 1557, y: 250, places: [[1557, 345], [1480, 355], [1630, 355], [1520, 430], [1600, 435], [1440, 440], [1665, 450]] },
    apparitions: [[340, 430], [660, 400], [960, 360], [130, 560], [130, 800], [240, 950], [660, 960], [1060, 960], [1480, 965], [1780, 840], [1780, 560]],
  });
})();
