/* Réveil : tourne autour du chat, sonne, puis lui fonce dessus. */
(() => {
  const { E, R, lueur, sculpter } = NM.dessin;
  const BOIS = ['#3a1420', '#6a2c28', '#9a5030', '#c87c40', '#f0b060', '#ffe0a0'];
  NM.spectres.reveil = {
    nom: 'Réveil', vie: 28, vitesse: 270, rayon: 44, poids: 1.2, tenace: true, echelle: 1.2, lueur: 0xffb040,
    dessiner(q, x, y) {
      lueur(x, y, 46, '#907020', .8);
      const c = sculpter(76, 80, [E(15, 14, 12, 10, BOIS, { a: -.6 }), E(61, 14, 12, 10, BOIS, { a: .6 }), E(38, 40, 29, 29, BOIS), E(38, 40, 22, 22, ['#8a84b0', '#c4c0e0', '#eceafa', '#ffffff']), E(22, 71, 5, 8, BOIS, { a: .5 }), E(54, 71, 5, 8, BOIS, { a: -.5 }), E(38, 8, 4, 5, BOIS)], '#240c14');
      q.drawImage(c, x - 38, y - 40);
      for (let i = 0; i < 12; i++) R(x + Math.cos(i * .524) * 18, y + Math.sin(i * .524) * 18, 2, 2, '#3a2a50');
      NM.oeilSpectre(x - 8, y - 5, '#40e0ff'); NM.oeilSpectre(x + 8, y - 5, '#40e0ff');
      q.strokeStyle = '#2a1830'; q.lineWidth = 2; q.beginPath(); q.moveTo(x - 11, y + 11); for (let i = 1; i <= 6; i++) q.lineTo(x - 11 + i * 3.7, y + 11 + (i % 2) * 4); q.stroke();
    },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      /* La plupart des réveils vont sonner aux oreilles du dormeur, sauf si le chat passe tout près */
      if (s.veilleur && d > 190 && s.etat !== 'sonne' && s.etat !== 'charge') { return s.assaillirDormeur(dt * .55, combat, 4, 1); }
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
        if (s.minuteur <= 0 && d < 420) { s.etat = 'sonne'; s.minuteur = .5; NM.sons.jouer('reveil_sonne'); combat.effets.bulle(s, 'DRING !'); }
      }
    },
  };
})();
