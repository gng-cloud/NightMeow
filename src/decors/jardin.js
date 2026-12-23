/* Le jardin de nuit : la pelouse sous la lune, la haie, l'allée et le portillon qui mène au potager. */
(() => {
  const { rnd, R, disc, lueur } = NM.dessin;
  const BW = 640, BH = 360, ombre = NM.ombreSol;

  function lumiere() {
    R(0, 0, BW, BH, '#8c90c8');
    lueur(130, 40, 190, '#6080c0', .9); lueur(470, 90, 120, '#c87830', .8); lueur(320, 240, 200, '#506080', .6);
  }

  function fond(q) {
    const ciel = q.createLinearGradient(0, 0, 0, 110); ciel.addColorStop(0, '#0a0830'); ciel.addColorStop(1, '#342a6c'); q.fillStyle = ciel; q.fillRect(0, 0, BW, BH);
    for (let i = 0; i < 200; i++) R(rnd() * BW, rnd() * 80, 1, 1, rnd() > .8 ? '#fff' : '#6a78c8');
    disc(96, 36, 17, 17, '#fff3c8'); disc(89, 32, 4, 4, '#e0d0a0'); disc(102, 42, 3, 3, '#e0d0a0');
    /* La haie et la clôture */
    for (let x = 0; x < BW + 20; x += 17) disc(x + rnd() * 6, 80 + rnd() * 9, 15, 17, rnd() > .5 ? '#164038' : '#1c4a3c');
    for (let x = 24; x < 616; x += 13) { R(x, 76, 8, 30, '#a89cc0'); R(x + 2, 72, 4, 4, '#a89cc0'); R(x, 76, 2, 30, '#d8d0ec'); }
    R(20, 84, 600, 4, '#7a6c98'); R(20, 97, 600, 4, '#7a6c98');
    /* La pelouse */
    R(20, 104, 600, 232, '#2a6048');
    for (let i = 0; i < 1500; i++) { const x = 20 + rnd() * 597, y = 104 + rnd() * 228; R(x, y, 1, 2 + rnd() * 2, ['#3a7a54', '#1f4c3c', '#4a9060'][rnd() * 3 | 0]); }
    for (let i = 0; i < 60; i++) { const x = 24 + rnd() * 590, y = 110 + rnd() * 218; disc(x, y, 1.6, 1.6, ['#f0e8ff', '#ff90b0', '#ffe080'][rnd() * 3 | 0]); R(x, y, 1, 1, '#e8a020'); }
    /* L'allée de pierres, du bas jusqu'au portillon */
    for (let i = 0; i < 15; i++) { const u = i / 14, x = 250 + u * 262 + Math.sin(u * 7) * 26, y = 330 - u * 218; disc(x, y + 1, 17 - u * 5, 8 - u * 2, '#38405c'); disc(x, y - 1, 16 - u * 5, 7 - u * 2, '#8c90b0'); }
    for (const x of [20, 617]) R(x, 74, 3, 262, '#1c2c30');
    R(20, 336, 600, 14, '#0c1c1c');
  }

  const MEUBLES = {
    portillon: { pied: 312, dessin() {
      R(494, 46, 8, 60, '#5a3420'); R(538, 46, 8, 60, '#5a3420'); R(491, 42, 14, 6, '#8a5430'); R(535, 42, 14, 6, '#8a5430');
      R(502, 30, 36, 4, '#3a7a54'); for (let x = 500; x < 542; x += 6) disc(x, 32 + (x % 4), 4, 4, '#2c6444'); for (const x of [506, 521, 534]) disc(x, 33, 2, 2, '#ff6890');
      R(502, 66, 36, 40, '#1c1444'); for (let x = 506; x < 538; x += 9) R(x, 62, 5, 42, '#c89858');
      R(502, 72, 36, 3, '#8a5430'); R(502, 94, 36, 3, '#8a5430'); disc(529, 84, 2.5, 2.5, '#ffe0a0');
      R(486, 60, 5, 8, '#ffb860'); R(485, 58, 7, 3, '#2a1c14');
    } },
    pommier: { pied: 468, obstacle: [120, 390, 300, 468], dessin() {
      ombre(70, 156, 34); R(62, 96, 17, 60, '#3a2014'); R(65, 96, 5, 60, '#7a4c28');
      for (const [x, y, r] of [[48, 90, 26], [92, 88, 28], [70, 66, 32], [70, 98, 24]]) disc(x, y, r, r * .85, '#123028');
      for (const [x, y, r] of [[46, 86, 22], [90, 84, 24], [68, 62, 28], [68, 92, 20]]) disc(x, y, r, r * .85, '#235c40');
      for (const [x, y] of [[40, 90], [62, 72], [88, 92], [78, 54], [104, 78], [56, 104]]) { disc(x, y, 4, 4, '#4a0c14'); disc(x, y, 3, 3, '#e84050'); R(x - 2, y - 2, 1, 1, '#ffc0c0'); }
    } },
    banc: { pied: 420, obstacle: [630, 340, 900, 420], places: [[0, 0], [720, 390], [-420, 420]], dessin() {
      ombre(255, 140, 46); for (const x of [216, 290]) { R(x, 112, 5, 28, '#241a30'); }
      for (const y of [106, 114]) { R(212, y, 86, 6, '#3a2014'); R(212, y, 86, 4, '#b87850'); }
      R(212, 124, 86, 8, '#8a5430'); R(212, 124, 86, 2, '#e0a870');
    } },
    brouette: { pied: 816, obstacle: [360, 750, 540, 816], places: [[0, 0], [870, 90], [240, -240]], dessin() {
      ombre(152, 272, 34); disc(132, 264, 9, 9, '#14101c'); disc(132, 264, 4, 4, '#8a86a8');
      R(128, 238, 52, 22, '#3a1420'); R(130, 240, 48, 18, '#c04a54'); R(130, 240, 48, 3, '#f08080'); R(172, 258, 4, 14, '#3a1c24'); R(178, 242, 22, 4, '#8a5430');
      for (const [x, y] of [[140, 236], [154, 233], [167, 237]]) { disc(x, y, 9, 7, '#24140c'); disc(x, y - 1, 7, 5, '#6a4028'); }
    } },
    arrosoir: { pied: 912, obstacle: [1500, 870, 1620, 912], places: [[0, 0], [-240, -90], [150, -420]], dessin() {
      ombre(520, 303, 22); R(506, 280, 26, 23, '#143a4a'); R(508, 282, 22, 19, '#3f9ab8'); R(508, 282, 4, 19, '#90e0f0');
      R(528, 286, 16, 4, '#3f9ab8'); R(541, 280, 4, 12, '#3f9ab8'); R(510, 273, 18, 3, '#2a7088'); R(510, 273, 3, 8, '#2a7088'); R(525, 273, 3, 8, '#2a7088');
    } },
    buisson: { pied: 642, obstacle: [1650, 570, 1830, 642], places: [[0, 0], [0, 210], [-90, -90]], dessin() {
      ombre(580, 214, 32); for (const [x, y, r] of [[564, 202, 16], [594, 200, 17], [580, 190, 19]]) { disc(x, y, r, r * .85, '#123028'); disc(x - 1, y - 2, r - 3, r * .85 - 3, '#2c6c48'); }
      for (const [x, y] of [[566, 196], [590, 190], [600, 205], [578, 206]]) { disc(x, y, 3, 3, '#ff6890'); R(x, y, 1, 1, '#ffe080'); }
    } },
  };

  NM.decors.jardin = NM.fabriquerDecor({
    graine: 41, lumiere, fond, meubles: MEUBLES,
    limites: { x0: 90, x1: 1830, y0: 335, y1: 985 },
    depart: { x: 760, y: 800 },
    lampe: { x: 1467, y: 195 },
    cible: 'portillon',
    lit: { x: 1557, y: 250, places: [[1557, 345], [1480, 355], [1630, 355], [1520, 430], [1600, 500], [1440, 440], [1665, 500]] },
    apparitions: [[900, 370], [400, 530], [1160, 360], [130, 560], [130, 760], [420, 950], [660, 960], [1060, 960], [1420, 965], [1780, 760], [1780, 480]],
  });
})();
