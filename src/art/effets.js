/* Images des effets : griffures de feu, étoile d'impact, onde de choc, étincelles, papiers, encre, lueurs. */
NM.dessinerEffets = () => {
  const { toile, cible, R, disc } = NM.dessin, im = {};
  const neuf = (nom, w, h, f) => { const [c, q] = toile(w, h); cible(q); f(q, w, h); im[nom] = c; };

  /* Trois griffures de feu qui s'ouvrent puis s'éteignent, tournées vers la droite */
  [[.35, 1], [.75, 1], [1, 1], [1, .6], [1, .25]].forEach(([ouvert, eclat], n) => neuf('griffure' + n, 64, 80, q => {
    for (const [large, couleur] of [[7, '#c83c14'], [4, '#ffaa28'], [1.6, '#ffffe6']]) for (const [j, dy] of [[0, -12], [1, 0], [2, 12]]) for (let i = 0; i < 60; i++) {
      const u = i / 59, a = -1.15 + 2.3 * u * ouvert, l = Math.max(.6, large * eclat * Math.sin(Math.min(1, u * 1.02) * Math.PI));
      R(12 + Math.cos(a) * (32 + j * 2) - l / 2, 40 + dy + Math.sin(a) * 25 - l / 2, l, l, couleur);
    }
  }));
  neuf('etoile', 48, 48, q => {
    for (const [r, c] of [[23, '#ff8c28'], [18, '#ffe066'], [12, '#ffffff']]) {
      q.fillStyle = c; q.beginPath();
      for (let j = 0; j < 16; j++) { const a = j * Math.PI / 8 + .2, d = j % 2 ? r * .36 : r; q.lineTo(24 + Math.cos(a) * d, 24 + Math.sin(a) * d); }
      q.fill();
    }
  });
  neuf('onde', 128, 56, q => { for (const [l, c] of [[5, 'rgba(255,140,50,.7)'], [2, '#fff0c8']]) { q.strokeStyle = c; q.lineWidth = l; q.beginPath(); q.ellipse(64, 28, 60, 25, 0, 0, 7); q.stroke(); } });
  neuf('etincelle', 4, 4, () => R(0, 0, 4, 4, '#ffffff'));
  neuf('papier', 8, 10, () => { R(0, 0, 8, 10, '#5a4678'); R(1, 1, 6, 8, '#f0ecf8'); R(2, 3, 4, 1, '#8a84b8'); R(2, 6, 2, 2, '#e0303c'); });
  neuf('encre', 14, 14, () => { disc(7, 7, 7, 7, '#280410'); disc(7, 7, 5.2, 5.2, '#e0303c'); disc(5.4, 5, 1.6, 1.4, '#ffb0a0'); });
  neuf('fumee', 16, 16, () => { disc(8, 9, 7, 6, '#d8d0e0'); disc(6, 6, 4, 4, '#ffffff'); });
  neuf('latte', 14, 5, () => { R(0, 0, 14, 5, '#2a1018'); R(1, 1, 12, 3, '#a86848'); R(1, 1, 12, 1, '#d89a6a'); });
  /* Plancher fendu : des lignes brisées qui partent du centre, avec une braise au fond */
  neuf('fissures', 200, 150, () => {
    NM.dessin.semer(5); const rnd = NM.dessin.rnd;
    const fente = (x, y, a, long, l) => { for (let i = 0; i < long; i++) { if (i % 7 === 6) a += (rnd() - .5) * 1.1; x += Math.cos(a); y += Math.sin(a) * .72; const e = Math.max(1, l * (1 - i / long)); R(x - e / 2, y - e / 2, e + 1, e, '#160610'); if (i < long * .5 && e > 1.8) R(x, y, 1, 1, '#ff8a30'); if (i === (long * .45 | 0) && l > 3) fente(x, y, a + (rnd() < .5 ? -.8 : .8), long * .45, l * .6); } };
    disc(100, 75, 24, 17, 'rgba(22,6,16,.75)'); disc(100, 75, 13, 9, '#160610');
    for (let i = 0; i < 11; i++) fente(100, 75, i / 11 * 6.283 + rnd() * .3, 62 + rnd() * 32, 5);
  });
  neuf('ombre', 48, 16, () => disc(24, 8, 23, 7, 'rgba(10,0,24,.5)'));
  const halo = (nom, t, arrets) => neuf(nom, t, t, q => { const d = q.createRadialGradient(t / 2, t / 2, 0, t / 2, t / 2, t / 2); for (const [p, c] of arrets) d.addColorStop(p, c); q.fillStyle = d; q.fillRect(0, 0, t, t); });
  halo('halo', 128, [[0, 'rgba(255,255,255,1)'], [.4, 'rgba(255,255,255,.35)'], [1, 'rgba(255,255,255,0)']]);
  neuf('voile', 640, 360, q => { const d = q.createRadialGradient(320, 190, 200, 320, 190, 400); d.addColorStop(0, 'rgba(4,0,16,0)'); d.addColorStop(1, 'rgba(4,0,16,.65)'); q.fillStyle = d; q.fillRect(0, 0, 640, 360); });
  const coeur = c => () => { disc(4, 4, 4, 4, c); disc(11, 4, 4, 4, c); for (let i = 0; i < 8; i++) R(i, 5 + i, 15 - i * 2, 1, c); };
  neuf('coeur', 15, 14, () => { coeur('#ff5a78')(); R(3, 2, 2, 2, '#ffd0d8'); });
  neuf('coeur_vide', 15, 14, coeur('#4a3858'));
  return im;
};
