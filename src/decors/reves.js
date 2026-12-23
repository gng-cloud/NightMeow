/* Le monde des rêves, où l'on affronte le boss : une île de nuages au milieu des étoiles, sans lit ni meubles.
   Des souvenirs d'école flottent tout autour. */
(() => {
  const { rnd, R, disc, lueur } = NM.dessin;
  const BW = 640, BH = 360;

  function lumiere() {
    R(0, 0, BW, BH, '#b4a8e8');
    lueur(320, 200, 260, '#7060c0', .9); lueur(90, 60, 150, '#c05890', .8); lueur(560, 300, 160, '#3890a0', .8);
  }

  function fond(q, souvenirs) {
    const ciel = q.createLinearGradient(0, 0, 0, BH); ciel.addColorStop(0, '#12083a'); ciel.addColorStop(.5, '#3a1868'); ciel.addColorStop(1, '#7a2c78'); q.fillStyle = ciel; q.fillRect(0, 0, BW, BH);
    for (let i = 0; i < 420; i++) R(rnd() * BW, rnd() * BH, 1, 1, rnd() > .7 ? '#fff' : '#8a90e0');
    for (let i = 0; i < 16; i++) { const x = rnd() * BW, y = rnd() * BH; R(x - 2, y, 5, 1, '#fff'); R(x, y - 2, 1, 5, '#fff'); }
    /* la lune, énorme */
    disc(540, 56, 34, 34, '#ffe9b8'); disc(528, 48, 30, 30, '#2a1258');
    /* l'île : des nuages serrés, puis un sol pâle où l'on marche */
    for (const [dy, c] of [[10, '#4a2c80'], [4, '#7a58b0'], [0, '#a88ad0']]) for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283; disc(320 + Math.cos(a) * 290, 222 + dy + Math.sin(a) * 108, 34, 20, c); }
    disc(320, 222, 296, 110, '#a88ad0'); disc(320, 218, 270, 98, '#8c6cbc');
    for (let i = 0; i < 3; i++) { q.strokeStyle = ['#c8a8e8', '#e0c0f0', '#c8a8e8'][i]; q.lineWidth = 2; q.beginPath(); q.ellipse(320, 218, 230 - i * 70, 84 - i * 26, 0, 0, 6.283); q.stroke(); }
    for (let i = 0; i < 120; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()); R(320 + Math.cos(a) * 260 * r, 218 + Math.sin(a) * 92 * r, 2, 1, '#e8d8ff'); }
    souvenirs(q);
  }

  /* Les souvenirs d'école */
  function ecole(q) {
    /* copies notées 0, règles et réveils qui flottent */
    for (const [x, y] of [[70, 90], [190, 46], [430, 70], [606, 140], [36, 240], [590, 250], [120, 338], [500, 342]]) {
      q.save(); q.translate(x, y); q.rotate(rnd() * 1.6 - .8); R(-11, -14, 22, 28, '#f0ecf8'); for (let i = -8; i < 4; i += 4) R(-7, i, 14, 1, '#8a80b8'); q.fillStyle = '#e0303c'; q.font = 'bold 12px monospace'; q.fillText('0', 0, 12); q.restore();
    }
    for (const [x, y, a] of [[150, 100, .5], [480, 36, -.4], [320, 60, .1]]) { q.save(); q.translate(x, y); q.rotate(a); R(-28, -3, 56, 7, '#e0b860'); for (let i = -26; i < 27; i += 4) R(i, -3, 1, 3, '#6a4a28'); q.restore(); }
    for (const [x, y] of [[260, 30], [618, 50], [20, 150]]) { disc(x, y, 11, 11, '#c87c40'); disc(x, y, 8, 8, '#eceafa'); R(x, y - 5, 1, 6, '#2a1830'); R(x, y, 4, 1, '#2a1830'); }
  }

  /* Les souvenirs de cabinet : dents, brosses à dents et tubes de dentifrice */
  function cabinet(q) {
    for (const [x, y] of [[70, 90], [190, 46], [430, 70], [606, 140], [36, 240], [590, 250], [120, 338], [500, 342]]) {
      q.save(); q.translate(x, y); q.rotate(rnd() * 1.6 - .8); disc(0, -4, 12, 10, '#f8f4e0'); R(-10, -4, 8, 18, '#f8f4e0'); R(2, -4, 8, 18, '#e4dcc0'); R(3, -8, 5, 4, '#6a3410'); R(-5, -5, 2, 3, '#2a1830'); R(1, -5, 2, 3, '#2a1830'); q.restore();
    }
    for (const [x, y, a] of [[150, 100, .5], [480, 36, -.4], [320, 60, .1]]) { q.save(); q.translate(x, y); q.rotate(a); R(-28, -2, 56, 5, '#40c0d8'); R(16, -8, 12, 6, '#ffffff'); for (let i = 17; i < 28; i += 3) R(i, -8, 1, 6, '#80a0c0'); q.restore(); }
    for (const [x, y] of [[260, 30], [618, 50], [20, 150]]) { R(x - 14, y - 6, 26, 12, '#eceafa'); R(x + 12, y - 3, 6, 6, '#e0303c'); R(x - 10, y - 2, 18, 4, '#e0303c'); }
  }

  /* Les souvenirs de cave : bocaux, boulets de charbon et vieux tuyaux */
  function chaufferie(q) {
    for (const [x, y] of [[70, 90], [190, 46], [430, 70], [606, 140], [36, 240], [590, 250], [120, 338], [500, 342]]) {
      q.save(); q.translate(x, y); q.rotate(rnd() * 1.6 - .8); R(-10, -12, 20, 26, '#d8e8f8'); R(-8, -6, 16, 18, rnd() > .5 ? '#e05050' : '#e8a030'); R(-11, -16, 22, 5, '#c89858'); q.restore();
    }
    for (const [x, y, a] of [[150, 100, .5], [480, 36, -.4], [320, 60, .1]]) { q.save(); q.translate(x, y); q.rotate(a); R(-28, -4, 56, 8, '#c06830'); R(-28, -4, 56, 2, '#ffd890'); for (const i of [-28, 22]) R(i, -6, 6, 12, '#8a3c20'); q.restore(); }
    for (const [x, y] of [[260, 30], [618, 50], [20, 150]]) { disc(x, y, 12, 10, '#140c18'); disc(x + 9, y + 6, 8, 7, '#241420'); disc(x - 3, y - 3, 3, 3, '#ff6020'); }
  }

  /* Les souvenirs du jardin : outils, pots de fleurs et citrouilles */
  function champ(q) {
    for (const [x, y] of [[70, 90], [190, 46], [430, 70], [606, 140], [36, 240], [590, 250], [120, 338], [500, 342]]) {
      q.save(); q.translate(x, y); q.rotate(rnd() * 1.6 - .8); R(-9, -2, 18, 14, '#c06840'); R(-11, -6, 22, 5, '#e08850'); R(-1, -18, 2, 12, '#3f9a48'); disc(0, -19, 6, 6, rnd() > .5 ? '#ff6890' : '#ffe066'); disc(0, -19, 2, 2, '#8a3c20'); q.restore();
    }
    for (const [x, y, a] of [[150, 100, .5], [480, 36, -.4], [320, 60, .1]]) { q.save(); q.translate(x, y); q.rotate(a); R(-28, -2, 44, 4, '#a86c38'); R(16, -9, 4, 18, '#8a86a8'); for (const i of [-9, -1, 7]) R(20, i, 9, 3, '#c4c0d8'); q.restore(); }
    for (const [x, y] of [[260, 30], [618, 50], [20, 150]]) { disc(x - 5, y, 9, 10, '#e86818'); disc(x + 5, y, 9, 10, '#c85010'); disc(x, y, 7, 11, '#ff8020'); R(x - 1, y - 15, 3, 6, '#386020'); }
  }

  const fabriquer = souvenirs => NM.fabriquerDecor({
    lumiere, fond: q => fond(q, souvenirs), meubles: {},
    limites: { x0: 180, x1: 1740, y0: 420, y1: 940 },
    depart: { x: 520, y: 840 },
    lampe: { x: 1620, y: 170 },
    /* Personne à protéger ici. `lit` ne sert plus qu'à placer l'arrivée du boss. */
    sansDormeur: true,
    lit: { x: 1600, y: 340, places: [[960, 500]] },
    apparitions: [[280, 470], [960, 440], [1650, 470], [230, 700], [1700, 720], [500, 920], [1420, 920], [960, 930]],
  });
  NM.decors.reves = fabriquer(ecole);
  NM.decors.cabinet = fabriquer(cabinet);
  NM.decors.chaufferie = fabriquer(chaufferie);
  NM.decors.champ = fabriquer(champ);
})();
