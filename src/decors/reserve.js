/* La réserve de bocaux : des étagères pleines de confitures et de conserves. La porte du fond mène à la chambre. */
(() => {
  const { rnd, R, disc, lueur } = NM.dessin;
  const BW = 640, BH = 360, ombre = NM.ombreSol;
  const CONFITURES = ['#c04050', '#e8902e', '#70a048', '#8a4a9a', '#e0c040', '#d86040'];

  function lumiere() {
    R(0, 0, BW, BH, '#948cb0');
    lueur(150, 80, 130, '#a07838', .8); lueur(490, 100, 130, '#c87830', .8); lueur(320, 230, 190, '#586878', .6);
  }

  const bocal = (x, y, w, h) => { R(x, y - h, w, h, '#b8d0e8'); R(x + 1, y - h + 3, w - 2, h - 4, CONFITURES[rnd() * 6 | 0]); R(x + 1, y - h + 3, 2, h - 5, 'rgba(255,255,255,.4)'); R(x, y - h - 3, w, 3, rnd() > .5 ? '#c89858' : '#e8e0f0'); };

  function fond(q) {
    const ciel = q.createRadialGradient(320, 190, 60, 320, 190, 390); ciel.addColorStop(0, '#2c2270'); ciel.addColorStop(1, '#07041a'); q.fillStyle = ciel; q.fillRect(0, 0, BW, BH);
    for (let i = 0; i < 300; i++) R(rnd() * BW, rnd() * BH, 1, 1, rnd() > .8 ? '#fff' : '#6a78c8');
    R(20, 336, 600, 14, '#1c0e2c');
    /* mur de briques et ses étagères */
    R(20, 28, 600, 76, '#4a2830');
    for (let y = 29, r = 0; y < 100; y += 8, r++) for (let x = 20 - (r % 2) * 10; x < 620; x += 20) { const a = Math.max(20, x), w = Math.min(x + 19, 620) - a; if (w > 0) R(a, y, w, 7, ['#8a4a48', '#7a3e42', '#96544c'][rnd() * 3 | 0]); }
    for (const y of [62, 94]) {
      for (const [x0, x1] of [[50, 250], [300, 460], [560, 608]]) {
        for (let x = x0 + 3; x < x1 - 12; x += 14 + rnd() * 4 | 0) bocal(x, y, 10, 14 + rnd() * 8 | 0);
        R(x0, y, x1 - x0, 4, '#b07050'); R(x0, y + 4, x1 - x0, 2, '#3a1c24');
      }
    }
    R(20, 100, 600, 4, '#2a1420');
    /* plancher */
    const LAMES = ['#6a4a40', '#5e4038', '#745248', '#564036'];
    for (let y = 104, r = 0; y < 336; y += 13, r++) {
      for (let x = 20 - (r % 3) * 27; x < 620; x += 82) { const a = Math.max(x, 20), w = Math.min(x + 82, 620) - a; if (w <= 0) continue; const h = Math.min(13, 336 - y); R(a, y, w, h, LAMES[rnd() * 4 | 0]); R(a, y, 1, h, '#2a1420'); }
      R(20, y, 600, 1, '#2a1420');
    }
    for (const x of [20, 617]) R(x, 28, 3, 308, '#1c0e24');
    /* confiture renversée, ampoule, toile */
    disc(360, 260, 18, 7, '#8a2438'); disc(372, 263, 8, 4, '#c04050'); R(344, 250, 9, 9, '#b8d0e8'); R(346, 256, 7, 2, '#c04050');
    R(269, 0, 1, 40, '#14080c'); disc(269, 44, 5, 6, '#ffe8a0'); R(266, 36, 7, 4, '#6c6894');
    q.strokeStyle = 'rgba(230,230,255,.55)'; q.lineWidth = 1;
    for (let i = 0; i <= 4; i++) { q.beginPath(); q.moveTo(617, 29); q.lineTo(617 - Math.cos(i * .39) * 44, 29 + Math.sin(i * .39) * 44); q.stroke(); }
    for (const r of [14, 26, 38]) { q.beginPath(); q.arc(617, 29, r, Math.PI / 2, Math.PI); q.stroke(); }
  }

  function etagere(x, y, w, h) {
    R(x, y, w, h, '#3a1c24'); R(x + 3, y + 3, w - 6, h - 6, '#5a3034');
    for (let r = y + h / 3; r <= y + h; r += h / 3) { for (let i = x + 5; i < x + w - 12; i += 13) bocal(i, r - 4 | 0, 9, 13 + rnd() * 6 | 0); R(x + 1, r - 4 | 0, w - 2, 4, '#b07050'); }
  }

  const MEUBLES = {
    porte: { pied: 312, dessin() {
      R(496, 30, 46, 76, '#3a1c24'); R(500, 34, 38, 72, '#1c2050'); R(500, 34, 16, 72, '#f0b060'); R(516, 34, 22, 72, '#8a5040'); R(519, 40, 16, 26, '#a06850'); R(519, 72, 16, 28, '#a06850'); disc(520, 70, 2, 2, '#ffe0a0');
    } },
    etagere_gauche: { pied: 462, obstacle: [90, 320, 330, 462], dessin() { ombre(70, 154, 46); etagere(30, 62, 80, 92); } },
    etagere_droite: { pied: 438, obstacle: [1650, 300, 1830, 438], dessin() { ombre(580, 147, 34); etagere(550, 56, 62, 90); } },
    bonbonnes: { pied: 894, obstacle: [120, 828, 330, 894], places: [[0, 0], [0, -300], [1290, 30]], dessin() {
      ombre(75, 298, 37);
      for (const x of [52, 82]) { disc(x, 282, 15, 17, '#143028'); disc(x, 282, 13, 15, '#3f8a5a'); disc(x - 5, 276, 3, 6, '#90d8a0'); R(x - 4, 256, 8, 12, '#3f8a5a'); R(x - 4, 252, 8, 5, '#c89858'); }
    } },
    table: { pied: 702, obstacle: [780, 630, 1020, 702], places: [[0, 0], [450, 120], [-420, -90]], dessin() {
      ombre(300, 232, 46); for (const x of [264, 332]) R(x, 214, 4, 19, '#3a1c24'); R(258, 204, 84, 12, '#3a1c24'); R(260, 205, 80, 8, '#b87850'); R(260, 205, 80, 2, '#e0a870');
      for (const x of [268, 284, 318]) bocal(x, 206, 11, 16);
    } },
    sacs: { pied: 750, obstacle: [1500, 678, 1680, 750], places: [[0, 0], [-240, 150], [-1020, 30]], dessin() {
      ombre(530, 249, 32);
      for (const [x, y, r] of [[516, 238, 15], [543, 240, 13], [529, 222, 12]]) { disc(x, y, r, r * .85, '#4a2c20'); disc(x, y - 1, r - 2, r * .85 - 2, '#c0a070'); R(x - 3, y - r, 6, 5, '#8a6a48'); }
    } },
  };

  NM.decors.reserve = NM.fabriquerDecor({
    graine: 97, lumiere, fond, meubles: MEUBLES,
    limites: { x0: 90, x1: 1830, y0: 335, y1: 985 },
    depart: { x: 640, y: 800 },
    lampe: { x: 807, y: 135 },
    cible: 'porte',
    lit: { x: 1557, y: 250, places: [[1557, 345], [1480, 355], [1630, 355], [1520, 430], [1600, 500], [1440, 440], [1665, 500]] },
    apparitions: [[900, 370], [500, 420], [1160, 360], [130, 560], [130, 760], [420, 950], [660, 960], [1060, 960], [1420, 965], [1780, 760], [1780, 580]],
  });
})();
