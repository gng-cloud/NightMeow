/* Le fantôme : il s'efface par moments, et rien ne le touche tant qu'il est transparent. Il réapparaît près de sa cible. */
(() => {
  const { E, P, disc, lueur, sculpter } = NM.dessin;
  const DRAP = ['#3a4480', '#6878b8', '#a8bce8', '#dceaff', '#ffffff'];
  NM.spectres.fantome = {
    nom: 'Fantôme', vie: 22, vitesse: 120, rayon: 42, poids: .9, echelle: 1.2, lueur: 0x90b0ff,
    dessiner(q, x, y) {
      lueur(x, y, 50, '#304890', .8);
      q.drawImage(sculpter(80, 90, [E(40, 32, 28, 29, DRAP), P([[12, 32], [68, 32], [73, 84], [61, 72], [51, 86], [40, 72], [29, 86], [19, 72], [7, 84]], DRAP, .72), E(10, 46, 9, 6, DRAP, { a: -.5 }), E(70, 46, 9, 6, DRAP, { a: .5 })], '#141a40'), x - 40, y - 45);
      NM.oeilSpectre(x - 11, y - 16, '#60e0ff', 5); NM.oeilSpectre(x + 11, y - 16, '#60e0ff', 5);
      disc(x, y + 3, 8, 11, '#141a40'); disc(x, y + 8, 5, 5, '#6878b8');
    },
    maj(s, dt, combat) {
      s.cycle ??= Phaser.Math.FloatBetween(2, 3.6); s.repos = (s.repos ?? 0) - dt;
      s.cycle -= dt;
      if (s.absent) {
        /* Effacé : il glisse vite vers sa cible sans rien faire */
        const c = combat.chat, but = s.veilleur && !combat.decor.sansDormeur ? s.place ??= combat.placeAuLit(s) : [c.x, c.y];
        const dx = but[0] - s.x, dy = but[1] - s.y, d = Math.hypot(dx, dy) || 1;
        if (d > 160) s.vers(dx / d, dy / d, dt, 210);
        if (s.cycle <= 0) { s.absent = false; s.voile = 1; s.cycle = Phaser.Math.FloatBetween(2.6, 3.8); s.repos = .5; combat.effets.halo(s.x, s.y - 50, 0x90b0ff, 2.4, 350, .9); }
        return;
      }
      /* Il clignote avant de s'effacer */
      s.voile = s.cycle < .4 && Math.floor(s.cycle * 14) % 2 ? .4 : 1;
      if (s.cycle <= 0) { s.absent = true; s.voile = .22; s.cycle = 1.1; return; }
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      if (s.repos <= 0 && s.toucheChat(combat, -18)) combat.blesserChat(s.x, s.y);
      if (s.veilleur || d > 420) s.assaillirDormeur(dt, combat, 2.2, 1.7);
      else s.vers(dx / d, dy / d, dt);
    },
  };
})();
