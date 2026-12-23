/* La roulette du dentiste : elle tourne autour du chat, vrombit, puis lui fonce dessus. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const METAL = ['#1c2438', '#3c4c6c', '#6c84a8', '#a8c0dc', '#e4f2ff'], BLEU = ['#0c2a40', '#145070', '#2080a8', '#50c0d8', '#b0f0ff'];
  NM.spectres.roulette = {
    nom: 'Roulette', vie: 28, vitesse: 270, rayon: 40, poids: 1.2, tenace: true, echelle: 1.25, lueur: 0x60d0ff,
    dessiner(q, x, y) {
      lueur(x, y, 46, '#206080', .8); q.save(); q.translate(x, y); q.rotate(.35);
      q.drawImage(sculpter(60, 100, [E(30, 62, 12, 30, METAL), E(30, 86, 9, 10, BLEU), E(30, 30, 18, 17, BLEU), P([[25, 4], [35, 4], [33, 18], [27, 18]], METAL, .8), E(30, 6, 7, 7, METAL), E(12, 46, 5, 11, METAL, { a: .8 }), E(48, 46, 5, 11, METAL, { a: -.8 })], '#0a0c1c'), -30, -52);
      for (let i = 0; i < 5; i++) R(-9, 6 + i * 6, 18, 2, '#3c4c6c');
      for (const [a, b] of [[-12, -50], [8, -54], [12, -44]]) R(a, b, 4, 2, '#ffffff');
      NM.oeilSpectre(-7, -24, '#ff5030', 4); NM.oeilSpectre(8, -24, '#ff5030', 4); q.restore();
    },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      if (s.veilleur && d > 190 && s.etat !== 'sonne' && s.etat !== 'charge') return s.assaillirDormeur(dt * .55, combat, 4, 1);
      s.minuteur -= dt;
      if (s.etat === 'sonne') {
        s.tremble = 9;
        if (s.minuteur <= 0) { const t = d / 860 * .6, vx = dx + c.vx * t, vy = dy + c.vy * t, n = Math.hypot(vx, vy) || 1; s.etat = 'charge'; s.minuteur = .6; s.cap = [vx / n, vy / n]; }
      } else if (s.etat === 'charge') {
        s.vers(s.cap[0], s.cap[1], dt, 860);
        if (s.toucheChat(combat)) combat.blesserChat(s.x, s.y);
        if (s.minuteur <= 0) { s.etat = 'plane'; s.minuteur = Phaser.Math.FloatBetween(1.1, 2); }
      } else {
        const a = Math.atan2(-dy, -dx) + .5 * s.sens, tx = c.x + Math.cos(a) * 260 - s.x, ty = c.y + Math.sin(a) * 220 - s.y, n = Math.hypot(tx, ty) || 1;
        s.vers(tx / n, ty / n, dt);
        if (s.minuteur <= 0 && d < 420) { s.etat = 'sonne'; s.minuteur = .5; NM.sons.jouer('roulette'); combat.effets.bulle(s, 'BZZZ !'); }
      }
    },
  };
})();
