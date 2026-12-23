/* La mite : petite et fragile, elle volette par saccades et vient en nombre. */
(() => {
  const { E, P, R, lueur, sculpter } = NM.dessin;
  const AILE = ['#3a2c20', '#6a5438', '#9c8458', '#ccb888', '#f0e4c0'];
  NM.spectres.mite = {
    nom: 'Mite', vie: 12, vitesse: 190, rayon: 32, poids: .5, echelle: 1.1, lueur: 0xd8c080,
    dessiner(q, x, y) {
      lueur(x, y, 44, '#706030', .7);
      q.drawImage(sculpter(100, 70, [
        P([[48, 24], [12, 2], [2, 24], [16, 36], [8, 56], [28, 62], [48, 42]], AILE, .55), P([[52, 24], [88, 2], [98, 24], [84, 36], [92, 56], [72, 62], [52, 42]], AILE, .55),
        E(50, 36, 10, 22, AILE), E(50, 16, 9, 9, AILE)], '#140c06'), x - 50, y - 36);
      q.strokeStyle = '#ccb888'; q.lineWidth = 2; for (const d of [-1, 1]) { q.beginPath(); q.moveTo(x + d * 4, y - 26); q.quadraticCurveTo(x + d * 8, y - 40, x + d * 18, y - 36); q.stroke(); }
      for (const d of [-1, 1]) { R(x + d * 28 - 5, y - 12, 10, 10, '#4a3420'); R(x + d * 28 - 2, y - 9, 4, 4, '#f0e4c0'); }
      NM.oeilSpectre(x - 4, y - 21, '#ff8020', 2); NM.oeilSpectre(x + 4, y - 21, '#ff8020', 2);
    },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      s.haut = 50 + Math.sin(s.temps * 11) * 18; s.repos = (s.repos ?? .5) - dt;
      if (s.repos <= 0 && s.toucheChat(combat, -18)) { combat.blesserChat(s.x, s.y); s.repos = 1.3; }
      if (s.veilleur && d > 260) return s.assaillirDormeur(dt, combat, 1.2, 1.4);
      /* Par saccades : elle file, hésite, repart de travers */
      if ((s.saccade = (s.saccade ?? 0) - dt) <= 0) { s.saccade = Phaser.Math.FloatBetween(.25, .6); const a = Math.atan2(dy, dx) + Phaser.Math.FloatBetween(-1.3, 1.3); s.cap = [Math.cos(a), Math.sin(a)]; }
      s.vers(s.cap[0], s.cap[1], dt);
    },
  };
})();
