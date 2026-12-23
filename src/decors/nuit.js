/* Le monde 6 : la maison après la coupure de courant, et le monde des rêves du Dévoreur. Plus personne n'y dort : le
   Dévoreur a emporté le dormeur. Les pièces reprennent celles des autres mondes, plongées dans le noir (`obscur`). */
(() => {
  const { rnd, R, disc, lueur } = NM.dessin;
  const BW = 640, BH = 360;
  for (const [nom, base] of [['jardinNoir', 'jardin'], ['entreeNoire', 'entree'], ['salonNoir', 'salon'], ['chambreNoire', 'chambreVide']])
    NM.decors[nom] = { ...NM.decors[base], sansDormeur: true, obscur: true };

  function lumiere() {
    R(0, 0, BW, BH, '#a898c8');
    lueur(320, 210, 280, '#602050', .9); lueur(90, 60, 150, '#801828', .8); lueur(560, 60, 160, '#401878', .9);
  }

  /* Une île de pierre noire fendue de rouge, des yeux au fond, et des débris de tous les cauchemars */
  function fond(q) {
    const ciel = q.createLinearGradient(0, 0, 0, BH); ciel.addColorStop(0, '#05010c'); ciel.addColorStop(.6, '#1c0624'); ciel.addColorStop(1, '#4a0c24'); q.fillStyle = ciel; q.fillRect(0, 0, BW, BH);
    for (let i = 0; i < 260; i++) R(rnd() * BW, rnd() * BH, 1, 1, rnd() > .8 ? '#e0a0b0' : '#6a3858');
    for (let i = 0; i < 26; i++) { const x = rnd() * BW, y = rnd() * 130; disc(x, y, 3, 1.5, '#ff2040'); disc(x + 9, y, 3, 1.5, '#ff2040'); }
    for (const [dy, c] of [[14, '#14041c'], [6, '#24082c'], [0, '#3c1440']]) for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; disc(320 + Math.cos(a) * 288, 222 + dy + Math.sin(a) * 108, 36 + (i % 3) * 8, 18 + (i % 2) * 6, c); }
    disc(320, 222, 296, 110, '#3c1440'); disc(320, 218, 270, 98, '#2e1038');
    q.strokeStyle = '#c02850'; q.lineWidth = 1.5;
    for (let i = 0; i < 11; i++) {
      let a = i / 11 * 6.283, x = 320, y = 218; q.beginPath(); q.moveTo(x, y);
      for (let k = 0; k < 9; k++) { a += rnd() - .5; x += Math.cos(a) * 26; y += Math.sin(a) * 10; q.lineTo(x, y); }
      q.stroke();
    }
    /* copies, dents, bocaux, citrouilles, jouets */
    const objets = [
      () => { R(-9, -12, 18, 24, '#c8c0d8'); R(-5, -6, 10, 1, '#6a608a'); R(-5, 0, 10, 1, '#6a608a'); },
      () => { disc(0, -3, 9, 8, '#d8d4c0'); R(-7, -3, 6, 13, '#d8d4c0'); R(1, -3, 6, 13, '#c4bca0'); },
      () => { R(-8, -9, 16, 20, '#8898b8'); R(-6, -3, 12, 12, '#a03030'); R(-9, -13, 18, 4, '#987040'); },
      () => { disc(-4, 0, 7, 8, '#b05010'); disc(4, 0, 7, 8, '#903808'); R(-1, -12, 3, 5, '#284818'); },
      () => { R(-9, -9, 18, 18, '#387048'); R(-5, -5, 10, 10, '#c8c0a8'); },
    ];
    [[60, 80], [140, 34], [470, 40], [590, 110], [34, 230], [604, 262], [110, 336], [520, 340], [260, 26], [390, 70]].forEach(([x, y], i) => { q.save(); q.translate(x, y); q.rotate(rnd() * 1.8 - .9); objets[i % 5](); q.restore(); });
  }

  NM.decors.abime = NM.fabriquerDecor({
    graine: 66, lumiere, fond, meubles: {},
    limites: { x0: 180, x1: 1740, y0: 420, y1: 940 },
    depart: { x: 520, y: 840 },
    lampe: { x: 960, y: 200 },
    sansDormeur: true,
    /* `lit` ne sert qu'à placer l'arrivée du boss */
    lit: { x: 1600, y: 340, places: [[960, 500]] },
    apparitions: [[280, 470], [960, 440], [1650, 470], [230, 700], [1700, 720], [500, 920], [1420, 920], [960, 930]],
  });
})();
