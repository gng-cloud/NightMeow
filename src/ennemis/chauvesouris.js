/* La chauve-souris : petite, fragile et rapide, elle arrive en zigzag. */
(() => {
  const { E, P, R, lueur, sculpter } = NM.dessin;
  const AILE = ['#12061e', '#2c1048', '#4c2070', '#7a3ca0', '#b070d0'];
  NM.spectres.chauvesouris = {
    nom: 'Chauve-souris', vie: 13, vitesse: 215, rayon: 34, poids: .6, echelle: 1.1, lueur: 0xc060ff,
    dessiner(q, x, y) {
      lueur(x, y, 44, '#501870', .8);
      q.drawImage(sculpter(100, 60, [
        P([[42, 22], [20, 4], [2, 16], [10, 22], [6, 36], [18, 32], [20, 46], [32, 36], [42, 42]], AILE, .5), P([[58, 22], [80, 4], [98, 16], [90, 22], [94, 36], [82, 32], [80, 46], [68, 36], [58, 42]], AILE, .5),
        E(50, 32, 15, 18, AILE), P([[38, 22], [38, 4], [50, 16]], AILE, .65), P([[62, 22], [62, 4], [50, 16]], AILE, .65)], '#06020c'), x - 50, y - 32);
      NM.oeilSpectre(x - 6, y - 4, '#ffd020', 3); NM.oeilSpectre(x + 6, y - 4, '#ffd020', 3);
      R(x - 5, y + 7, 3, 6, '#f4f0ff'); R(x + 2, y + 7, 3, 6, '#f4f0ff');
    },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1, z = Math.sin(s.temps * 7) * 1.1;
      s.haut = 40 + Math.sin(s.temps * 9) * 14; s.repos = (s.repos ?? .5) - dt;
      if (s.repos <= 0 && s.toucheChat(combat, -18)) { combat.blesserChat(s.x, s.y); s.repos = 1.2; }
      if (s.veilleur && d > 260) s.assaillirDormeur(dt, combat, 1.4, 1.4);
      else s.vers((dx - dy * z) / d * .8, (dy + dx * z) / d * .8, dt);
    },
  };
})();
