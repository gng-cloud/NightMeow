/* La grosse araignée du grenier : installée sur sa toile, elle ne bouge presque pas mais tisse sous les pattes du chat. */
(() => {
  const { E, R, disc, lueur, sculpter } = NM.dessin;
  const POIL = ['#1c0c08', '#3a1c14', '#603020', '#905038', '#c88860'];
  NM.spectres.mygale = {
    nom: 'Grosse araignée', vie: 70, vitesse: 45, rayon: 66, poids: 5, tenace: true, echelle: 1.6, lueur: 0xff8050,
    toile: [150, 150],
    dessiner(q, x, y) {
      /* La toile derrière elle */
      q.strokeStyle = 'rgba(235,240,255,.75)'; q.lineWidth = 2;
      for (let i = 0; i < 10; i++) { const a = i * .628; q.beginPath(); q.moveTo(x, y); q.lineTo(x + Math.cos(a) * 72, y + Math.sin(a) * 68); q.stroke(); }
      for (const r of [28, 48, 68]) { q.beginPath(); for (let i = 0; i <= 10; i++) { const a = i * .628; q.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * .94); } q.stroke(); }
      lueur(x, y + 6, 50, '#803020', .8);
      q.lineCap = q.lineJoin = 'round';
      for (const [c, w] of [['#0c0404', 10], ['#603020', 6]]) {
        q.strokeStyle = c; q.lineWidth = w;
        for (const d of [-1, 1]) for (let i = 0; i < 4; i++) { q.beginPath(); q.moveTo(x + d * 14, y + i * 5 - 2); q.lineTo(x + d * (40 + (i % 3) * 6), y - 30 + i * 16); q.lineTo(x + d * (50 + (i % 2) * 8), y - 6 + i * 18); q.stroke(); }
      }
      q.drawImage(sculpter(80, 80, [E(40, 30, 28, 28, POIL), E(40, 58, 21, 18, POIL)], '#0c0404'), x - 40, y - 40);
      for (const [dx, dy] of [[0, -26], [-10, -14], [10, -14]]) disc(x + dx, y + dy, 5, 5, '#ff8040');
      NM.oeilSpectre(x - 9, y + 15, '#ff3050', 5); NM.oeilSpectre(x + 9, y + 15, '#ff3050', 5); NM.oeilSpectre(x - 4, y + 5, '#ff3050', 2); NM.oeilSpectre(x + 4, y + 5, '#ff3050', 2);
      R(x - 9, y + 27, 4, 10, '#eef6ff'); R(x + 5, y + 27, 4, 10, '#eef6ff');
    },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      s.minuteur -= dt;
      if (s.toucheChat(combat, -26)) combat.blesserChat(s.x, s.y);
      if (s.etat === 'vise') {
        s.tremble = 6;
        if (s.minuteur > 0) return;
        combat.tisser(...s.but); NM.sons.jouer('toile');
        const [bx, by] = s.but;
        if (c.hauteur < 40 && Math.hypot(c.x - bx, (c.y - by) * 1.7) < 100) combat.engluer();
        s.etat = 'plane'; s.minuteur = Phaser.Math.FloatBetween(3, 4.2);
        return;
      }
      s.vers(dx / d, dy / d, dt);
      if (s.minuteur <= 0) { s.etat = 'vise'; s.minuteur = .95; s.but = [c.x, c.y]; combat.effets.menace(c.x, c.y, 100, 950); }
    },
  };
})();
