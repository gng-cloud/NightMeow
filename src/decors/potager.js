/* Le potager : des rangs de terre, des carottes, des citrouilles, et le poteau de l'épouvantail... vide.
   La porte de la maison mène à la chambre. */
(() => {
  const { rnd, R, disc, lueur } = NM.dessin;
  const BW = 640, BH = 360, ombre = NM.ombreSol;
  const RANGS = [150, 200, 250, 300];

  /* Les carottes d'où sortent les taupes, en pixels d'écran */
  const carottes = [];
  for (const [i, y] of RANGS.entries()) for (let x = 70 + (i % 2) * 34; x < 590; x += 88) carottes.push([x * 3, y * 3]);

  function lumiere() {
    R(0, 0, BW, BH, '#908cc0');
    lueur(540, 70, 150, '#c87830', .8); lueur(120, 60, 170, '#5870b0', .9); lueur(320, 230, 210, '#605878', .6);
  }

  function fond(q) {
    const ciel = q.createLinearGradient(0, 0, 0, 110); ciel.addColorStop(0, '#0c0830'); ciel.addColorStop(1, '#3a2664'); q.fillStyle = ciel; q.fillRect(0, 0, BW, BH);
    for (let i = 0; i < 200; i++) R(rnd() * BW, rnd() * 80, 1, 1, rnd() > .8 ? '#fff' : '#6a78c8');
    disc(150, 30, 13, 13, '#fff3c8'); disc(145, 27, 11, 11, '#1a1248');
    /* Le mur de la maison, à droite, et la palissade */
    for (let x = 20; x < 470; x += 15) { R(x, 62, 12, 42, '#5a3a34'); R(x, 62, 2, 42, '#8a5c48'); R(x + 3, 58, 6, 4, '#5a3a34'); }
    R(20, 72, 450, 4, '#3a2020'); R(20, 92, 450, 4, '#3a2020');
    R(470, 24, 150, 80, '#7a5468'); for (let y = 30; y < 104; y += 9) R(470, y, 150, 1, '#4a2c48');
    R(584, 44, 26, 26, '#3a1c24'); R(587, 47, 20, 20, '#f0b060'); R(596, 47, 2, 20, '#3a1c24'); R(587, 56, 20, 2, '#3a1c24');
    /* La terre et les rangs */
    R(20, 104, 600, 232, '#5a3a30');
    for (let i = 0; i < 900; i++) R(20 + rnd() * 597, 104 + rnd() * 230, 2, 1, ['#6e4a3a', '#422820', '#7a5844'][rnd() * 3 | 0]);
    for (const y of RANGS) { R(36, y - 9, 568, 17, '#38201a'); R(36, y - 9, 568, 3, '#7a5440'); for (let x = 46; x < 596; x += 22) disc(x + rnd() * 6, y + 2, 3, 2, '#2a1610'); }
    /* Les carottes dans leurs rangs */
    for (const [cx, cy] of carottes) { const x = cx / 3, y = cy / 3; for (const [dx, h] of [[-4, 6], [0, 9], [4, 6]]) { R(x + dx, y - h - 2, 2, h, '#3f9a48'); R(x + dx, y - h - 2, 1, h, '#80d868'); } R(x - 3, y - 3, 7, 4, '#ff8020'); R(x - 2, y - 3, 3, 1, '#ffb060'); }
    /* Salades et citrouilles aux bords */
    for (const [x, y] of [[36, 120], [56, 118], [604, 270], [590, 326], [38, 322]]) { disc(x, y, 9, 7, '#1c4830'); disc(x, y - 1, 6, 5, '#58a850'); disc(x, y - 2, 3, 2, '#a0e078'); }
    for (const x of [20, 617]) R(x, 60, 3, 276, '#2c1818');
    R(20, 336, 600, 14, '#1c100c');
  }

  function citrouille(x, y, r) { disc(x, y, r, r * .75, '#4a1404'); disc(x - r * .4, y - 1, r * .55, r * .68, '#e86818'); disc(x + r * .4, y - 1, r * .55, r * .68, '#c85010'); disc(x, y - 1, r * .5, r * .72, '#ff8020'); R(x - 1, y - r, 3, 5, '#386020'); }

  const MEUBLES = {
    porte: { pied: 312, dessin() {
      R(496, 30, 46, 76, '#3a1c24'); R(500, 34, 38, 72, '#1c2050'); R(500, 34, 16, 72, '#f0b060'); R(516, 34, 22, 72, '#8a5040'); R(519, 40, 16, 26, '#a06850'); R(519, 72, 16, 28, '#a06850'); disc(520, 70, 2, 2, '#ffe0a0');
    } },
    poteau: { pied: 366, dessin() {
      ombre(260, 122, 20); R(256, 46, 7, 78, '#3a1c10'); R(258, 46, 2, 78, '#8a5430'); R(232, 62, 56, 6, '#3a1c10'); R(232, 63, 56, 2, '#8a5430');
      for (const [x, y] of [[232, 68], [236, 68], [282, 68], [286, 68]]) R(x, y, 2, 7 + (x % 5), '#e8c038');
      /* Le chapeau oublié au pied */
      disc(284, 122, 15, 4, '#b08818'); disc(284, 117, 8, 6, '#e8c038'); R(277, 118, 15, 3, '#c04050');
    } },
    tonneau: { pied: 456, obstacle: [120, 378, 246, 456], places: [[0, 0], [0, 390], [210, 0]], dessin() {
      ombre(61, 152, 24); R(42, 100, 38, 52, '#3a1c14'); R(45, 103, 32, 46, '#8a5430'); for (let x = 52; x < 76; x += 8) R(x, 103, 1, 46, '#5a3420'); R(42, 110, 38, 4, '#6c6894'); R(42, 138, 38, 4, '#6c6894'); disc(61, 101, 17, 5, '#3060a0');
    } },
    citrouilles: { pied: 894, obstacle: [120, 828, 330, 894], places: [[0, 0], [1320, 0], [0, -300]], dessin() { ombre(75, 298, 40); citrouille(58, 284, 17); citrouille(90, 288, 13); citrouille(74, 270, 11); } },
    bac: { pied: 750, obstacle: [1530, 672, 1710, 750], places: [[0, 0], [-1140, -60], [-540, 210]], dessin() {
      ombre(540, 250, 32); R(510, 226, 60, 24, '#3a1c14'); R(512, 228, 56, 20, '#a86c38'); R(512, 228, 56, 3, '#e0a870');
      for (const x of [520, 534, 548, 560]) { disc(x, 225, 7, 6, '#1c4830'); disc(x, 223, 4, 4, '#70c060'); }
    } },
  };

  NM.decors.potager = NM.fabriquerDecor({
    graine: 63, lumiere, fond, meubles: MEUBLES, carottes,
    limites: { x0: 90, x1: 1830, y0: 335, y1: 985 },
    depart: { x: 640, y: 800 },
    lampe: { x: 1791, y: 171 },
    cible: 'porte',
    lit: { x: 1557, y: 250, places: [[1557, 345], [1480, 355], [1630, 355], [1520, 430], [1600, 500], [1440, 440], [1665, 500]] },
    apparitions: [[900, 370], [500, 420], [1160, 360], [130, 560], [130, 760], [420, 950], [660, 960], [1060, 960], [1420, 965], [1780, 760], [1780, 580]],
  });
})();
