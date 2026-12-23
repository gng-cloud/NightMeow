/* La seringue géante : elle reste loin, vise, et décoche une aiguille très rapide dans la direction qu'elle annonce. */
(() => {
  const { E, P, R, lueur, sculpter } = NM.dessin;
  const VERRE = ['#14405a', '#2c7090', '#60b0c8', '#a8e4ec', '#f0ffff'], METAL = ['#3a3458', '#7a74a0', '#c4c0d8', '#ffffff'];
  NM.spectres.seringue = {
    nom: 'Seringue géante', vie: 24, vitesse: 145, rayon: 38, poids: 1, echelle: 1.2, lueur: 0x70e0ff,
    dessiner(q, x, y) {
      lueur(x, y, 46, '#207080', .8); q.save(); q.translate(x, y); q.rotate(.25);
      q.drawImage(sculpter(50, 110, [P([[12, 24], [38, 24], [38, 76], [12, 76]], VERRE, .7), P([[5, 19], [45, 19], [45, 27], [5, 27]], METAL, .7), P([[21, 4], [29, 4], [29, 20], [21, 20]], METAL, .5), E(25, 5, 13, 5, METAL), P([[18, 76], [32, 76], [28, 86], [22, 86]], METAL, .6), P([[23, 86], [27, 86], [25, 109]], METAL, .9)], '#0a1424'), -25, -56);
      R(-11, 2, 22, 17, '#80e060'); R(-11, 2, 22, 3, '#c0ffa0'); for (let i = -28; i < 14; i += 7) R(5, i, 7, 2, '#14405a');
      NM.oeilSpectre(-6, -18, '#ff3050', 3); NM.oeilSpectre(6, -18, '#ff3050', 3); q.restore();
    },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      s.minuteur -= dt;
      if (s.etat === 'vise') {
        s.tremble = 4;
        if (s.minuteur <= 0) { combat.tirer(s.x, s.y, s.angle, { image: 'aiguille', vitesse: 1100, oriente: true, son: 'aiguille' }); s.recul(-dx / d * 260, -dy / d * 260); s.etat = 'plane'; s.minuteur = Phaser.Math.FloatBetween(1.8, 2.8); }
        return;
      }
      const ecart = d < 380 ? -1 : d > 560 ? 1 : 0;
      s.vers(dx / d * ecart - dy / d * .4 * s.sens, dy / d * ecart + dx / d * .4 * s.sens, dt);
      if (s.minuteur <= 0 && d < 850) {
        /* La direction est fixée maintenant : le trait rouge dit où ne pas rester */
        s.etat = 'vise'; s.minuteur = .7; s.angle = Math.atan2(dy, dx);
        const trait = combat.add.rectangle(s.x, s.y - 50, 900, 6, 0xff3050, .6).setOrigin(0, .5).setRotation(s.angle).setDepth(NM.PROF.effetsSol);
        combat.effets.ephemere(trait, { alpha: .1 }, 700);
      }
    },
  };
})();
