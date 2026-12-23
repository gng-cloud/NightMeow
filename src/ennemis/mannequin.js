/* Le mannequin de couture : il n'avance que quand le chat ne le regarde pas. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const TISSU = ['#4a3420', '#7a5c3c', '#b09468', '#dcc498', '#fff0cc'];
  const regarde = (c, s) => Math.abs(Phaser.Math.Angle.Wrap(Math.atan2(s.y - c.y, s.x - c.x) - c.angle)) < 1.2;
  NM.spectres.mannequin = {
    nom: 'Mannequin', vie: 40, vitesse: 210, rayon: 44, poids: 2.2, tenace: true, echelle: 1.3, lueur: 0xffd090,
    dessiner(q, x, y) {
      lueur(x, y, 50, '#705028', .7);
      R(x - 3, y + 18, 6, 36, '#3a1c10'); for (const d of [-1, 1]) { q.strokeStyle = '#3a1c10'; q.lineWidth = 6; q.beginPath(); q.moveTo(x, y + 42); q.lineTo(x + d * 22, y + 58); q.stroke(); }
      q.drawImage(sculpter(80, 90, [P([[16, 14], [30, 6], [50, 6], [64, 14], [56, 46], [66, 76], [14, 76], [24, 46]], TISSU, .6), E(27, 30, 13, 13, TISSU), E(53, 30, 13, 13, TISSU)], '#140a04'), x - 40, y - 52);
      R(x - 5, y - 56, 10, 12, '#8a5430'); disc(x, y - 58, 9, 6, '#6a3c20');
      /* Les épingles, le mètre ruban et deux yeux dans la poitrine */
      for (const [dx, dy] of [[-18, -30], [14, -6], [-8, 6]]) { R(x + dx, y + dy, 2, 12, '#d8e0f0'); disc(x + dx + 1, y + dy, 3, 3, '#ff4060'); }
      q.strokeStyle = '#f0d040'; q.lineWidth = 5; q.beginPath(); q.moveTo(x - 12, y - 46); q.quadraticCurveTo(x - 2, y - 10, x + 16, y + 14); q.stroke();
      NM.oeilSpectre(x - 8, y - 26, '#60e0ff', 3); NM.oeilSpectre(x + 8, y - 26, '#60e0ff', 3);
    },
    maj(s, dt, combat) {
      const c = combat.chat, vu = regarde(c, s), dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      if (vu !== s.fige) { s.fige = vu; if (!vu) NM.sons.jouer('paille'); }
      s.repos = (s.repos ?? 0) - dt;
      if (vu) { s.haut = 0; return; }
      if (s.repos <= 0 && s.toucheChat(combat, -20)) { combat.blesserChat(s.x, s.y); s.repos = 1.4; }
      s.haut = Math.abs(Math.sin(s.temps * 13)) * 20; s.tremble = 3;
      if (s.veilleur && !combat.decor.sansDormeur && d > 430) s.assaillirDormeur(dt, combat, 2.4, 1.7);
      else s.vers(dx / d, dy / d, dt);
    },
  };
})();
