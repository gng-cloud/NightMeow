/* L'araignée de cave : elle reste à distance et lance sa toile sur le chat. Touché, il est englué : un dash l'arrache.
   La toile retombe là où elle était visée et colle au sol quelques secondes. */
(() => {
  const { E, R, disc, lueur, sculpter } = NM.dessin;
  const POIL = ['#140c20', '#2c1c44', '#48306c', '#705098', '#a888c8'];

  NM.objets['toile-tir'] = [20, 20, () => {
    disc(10, 10, 9, 9, '#14102c'); disc(10, 10, 7.5, 7.5, '#d8d4f0'); disc(8, 8, 3, 3, '#ffffff');
    R(2, 9, 16, 1, '#8a84b8'); R(9, 2, 1, 16, '#8a84b8'); for (let i = 4; i < 16; i += 2) { R(i, i, 1, 1, '#8a84b8'); R(i, 19 - i, 1, 1, '#8a84b8'); }
  }];

  NM.spectres.araignee = {
    nom: 'Araignée de cave', vie: 24, vitesse: 150, rayon: 40, poids: 1, echelle: 1.2, lueur: 0xb080ff,
    dessiner(q, x, y) {
      lueur(x, y + 6, 50, '#503080', .8);
      /* Huit pattes coudées */
      q.lineCap = q.lineJoin = 'round';
      for (const [c, w] of [['#0c0614', 8], ['#48306c', 4]]) {
        q.strokeStyle = c; q.lineWidth = w;
        for (const d of [-1, 1]) for (let i = 0; i < 4; i++) { q.beginPath(); q.moveTo(x + d * 14, y + i * 5 - 2); q.lineTo(x + d * (34 + (i % 3) * 6), y - 24 + i * 14); q.lineTo(x + d * (42 + (i % 2) * 8), y - 4 + i * 15); q.stroke(); }
      }
      q.drawImage(sculpter(70, 70, [E(35, 27, 24, 25, POIL), E(35, 52, 18, 15, POIL)], '#0c0614'), x - 35, y - 36);
      /* La croix pâle sur le dos, les yeux, les crochets */
      R(x - 2, y - 30, 4, 16, '#d8d4f0'); R(x - 8, y - 24, 16, 4, '#d8d4f0');
      NM.oeilSpectre(x - 8, y + 12, '#ff3050', 4); NM.oeilSpectre(x + 8, y + 12, '#ff3050', 4); NM.oeilSpectre(x - 3, y + 3, '#ff3050', 2); NM.oeilSpectre(x + 3, y + 3, '#ff3050', 2);
      R(x - 7, y + 22, 3, 8, '#eef6ff'); R(x + 4, y + 22, 3, 8, '#eef6ff');
    },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      if (s.veilleur && d > 420 && s.etat !== 'vise') return s.assaillirDormeur(dt, combat, 2, 1.5);
      s.minuteur -= dt;
      if (s.toucheChat(combat, -22)) combat.blesserChat(s.x, s.y);
      if (s.etat === 'vise') {
        s.tremble = 5;
        if (s.minuteur > 0) return;
        const [tx, ty] = s.but, lx = tx - s.x, ly = ty - s.y, n = Math.hypot(lx, ly) || 1, V = 620;
        /* Elle retombe à l'endroit visé et y reste collée */
        combat.tirer(s.x, s.y, Math.atan2(ly, lx), { image: 'toile-tir', vitesse: V, son: 'toile', duree: n / V, toucher: () => combat.engluer(), auBout: (x, y) => combat.tisser(x, y) });
        s.etat = 'plane'; s.minuteur = Phaser.Math.FloatBetween(2.6, 3.8);
        return;
      }
      const ecart = d < 300 ? -1 : d > 480 ? 1 : 0;
      s.vers(dx / d * ecart - dy / d * .5 * s.sens, dy / d * ecart + dx / d * .5 * s.sens, dt);
      if (s.minuteur <= 0 && d < 700) {
        s.etat = 'vise'; s.minuteur = .7; s.but = [c.x, c.y];
        combat.effets.menace(c.x, c.y, 90, 700);
      }
    },
  };
})();
