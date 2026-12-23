/* La poupée : immobile, elle a l'air d'un jouet oublié ; puis elle avance par petits bonds saccadés. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const PEAU = ['#8a5a50', '#c08878', '#e8b8a0', '#ffe0cc', '#fff4ec'], ROBE = ['#3a0c28', '#6a1c48', '#a83868', '#d86890', '#f0a0c0'];
  NM.spectres.poupee = {
    nom: 'Poupée', vie: 30, vitesse: 0, rayon: 40, poids: 1.2, echelle: 1.2, lueur: 0xff70b0,
    dessiner(q, x, y) {
      lueur(x, y, 50, '#802858', .7);
      q.drawImage(sculpter(80, 100, [P([[30, 46], [50, 46], [68, 86], [12, 86]], ROBE, .55), E(16, 56, 6, 14, PEAU, { a: .8 }), E(64, 56, 6, 14, PEAU, { a: -.8 }), E(30, 92, 7, 7, PEAU), E(50, 92, 7, 7, PEAU), E(40, 30, 24, 23, PEAU)], '#140410'), x - 40, y - 54);
      /* Les cheveux de laine, un œil en bouton et la couture */
      for (let i = -3; i <= 3; i++) disc(x + i * 8, y - 43 + Math.abs(i) * 3, 6, 6, i % 2 ? '#e8a030' : '#c87818');
      disc(x - 10, y - 24, 7, 7, '#1a0c14'); R(x - 12, y - 25, 2, 2, '#fff'); R(x - 8, y - 23, 2, 2, '#fff');
      NM.oeilSpectre(x + 10, y - 24, '#ff3050', 4);
      R(x - 9, y - 11, 18, 2, '#5a1830'); for (let i = -7; i <= 7; i += 5) R(x + i, y - 14, 2, 8, '#5a1830');
      R(x - 2, y + 10, 4, 4, '#ffe066'); R(x - 2, y + 22, 4, 4, '#ffe066');
    },
    maj(s, dt, combat) {
      const c = combat.chat;
      s.minuteur2 ??= Phaser.Math.FloatBetween(.6, 1.4); s.repos = (s.repos ?? 0) - dt;
      if (s.repos <= 0 && s.toucheChat(combat, -18)) { combat.blesserChat(s.x, s.y); s.repos = 1.2; }
      if (s.etat === 'bond') {
        s.minuteur2 -= dt; s.haut = Math.sin(Math.max(0, s.minuteur2) / .35 * Math.PI) * 70;
        s.vers(s.cap[0], s.cap[1], dt, 520); s.tourne = s.face * 12;
        if (s.minuteur2 <= 0) { s.haut = 0; s.tourne = 0; s.bonds--; s.etat = 'plane'; s.minuteur2 = s.bonds > 0 ? .12 : Phaser.Math.FloatBetween(.9, 1.6); }
        return;
      }
      const dormeur = s.veilleur && !combat.decor.sansDormeur;
      const but = dormeur ? s.place ??= combat.placeAuLit(s) : [c.x, c.y], dx = but[0] - s.x, dy = but[1] - s.y, d = Math.hypot(dx, dy) || 1;
      if (dormeur && d < 60) return s.assaillirDormeur(dt, combat, 2.2, 1.6);
      if ((s.minuteur2 -= dt) > 0) { if (s.minuteur2 < .3 && !(s.bonds > 0)) s.tremble = 4; return; }
      s.bonds = s.bonds > 0 ? s.bonds : 3; s.etat = 'bond'; s.minuteur2 = .35; s.cap = [dx / d, dy / d];
    },
  };
})();
