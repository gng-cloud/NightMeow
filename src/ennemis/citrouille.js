/* La citrouille : elle roule en ligne droite, rebondit sur les bords, et éclate en graines quand elle est vaincue. */
(() => {
  const { E, R, disc, lueur, sculpter } = NM.dessin;
  const ORANGE = ['#4a1404', '#8a2c08', '#c85010', '#ff8020', '#ffc060'];

  NM.objets.graine = [14, 14, () => { disc(7, 7, 6.5, 5.5, '#3a1c04'); disc(7, 7, 5, 4, '#ffe8a0'); R(4, 4, 4, 2, '#ffffff'); }];

  NM.spectres.citrouille = {
    nom: 'Citrouille', vie: 46, vitesse: 240, rayon: 50, poids: 2.4, tenace: true, echelle: 1.25, lueur: 0xff9020,
    dessiner(q, x, y) {
      lueur(x, y, 54, '#803808', .8);
      q.drawImage(sculpter(100, 84, [E(22, 46, 20, 32, ORANGE), E(78, 46, 20, 32, ORANGE), E(36, 46, 22, 36, ORANGE), E(64, 46, 22, 36, ORANGE), E(50, 47, 20, 37, ORANGE), E(50, 8, 6, 9, ['#1c3010', '#386020', '#60a038'], { a: .4 })], '#1c0602'), x - 50, y - 44);
      for (const d of [-1, 1]) { q.fillStyle = '#2a0800'; q.beginPath(); q.moveTo(x + d * 26, y - 6); q.lineTo(x + d * 8, y - 2); q.lineTo(x + d * 16, y - 20); q.fill(); disc(x + d * 16, y - 8, 4, 4, '#ffe040'); }
      q.fillStyle = '#2a0800'; q.beginPath();
      for (const [dx, dy] of [[-28, 8], [-16, 16], [-8, 10], [0, 18], [8, 10], [16, 16], [28, 8], [18, 28], [0, 32], [-18, 28]]) q.lineTo(x + dx, y + dy);
      q.closePath(); q.fill(); R(x - 12, y + 24, 24, 4, '#ffb020');
    },
    /* Les graines partent en étoile, en évitant de tomber pile sur le chat */
    mourir(s, combat) {
      const c = combat.chat, vers = Math.atan2(c.y - s.y, c.x - s.x);
      for (let i = 0; i < 6; i++) { const a = vers + Math.PI / 6 + i * Math.PI / 3; combat.tirer(s.x + Math.cos(a) * 50, s.y + Math.sin(a) * 50, a, { image: 'graine', vitesse: 340, duree: .8, son: 'graines' }); }
      combat.effets.onde(s.x, s.y, 1.1);
    },
    maj(s, dt, combat) {
      const c = combat.chat, l = combat.decor.limites;
      if (s.toucheChat(combat, -16) && s.etat === 'bond') combat.blesserChat(s.x, s.y);
      if (s.etat === 'bond') {
        s.vers(s.cap[0], s.cap[1], dt); s.roule = (s.roule ?? 0) + dt;
        if (s.x <= l.x0 + 1 || s.x >= l.x1 - 1) { s.cap[0] *= -1; NM.sons.jouer('boum'); }
        if (s.y <= l.y0 + 1 || s.y >= l.y1 - 1) s.cap[1] *= -1;
        s.tourne = Math.sin(s.roule * 14) * 24;
        s.haut = Math.abs(Math.sin(s.roule * 7)) * 14;
        if ((s.elan -= dt) <= 0) { s.etat = 'plane'; s.repos = 1.4; s.haut = 0; s.tourne = 0; }
        return;
      }
      if (s.etat === 'guette') {
        s.tremble = 7;
        if ((s.elan -= dt) > 0) return;
        const but = s.veilleur && !combat.decor.sansDormeur ? [combat.decor.lit.x, combat.decor.lit.y + 130] : [c.x, c.y];
        const n = Math.hypot(but[0] - s.x, but[1] - s.y) || 1;
        s.cap = [(but[0] - s.x) / n, (but[1] - s.y) / n]; s.etat = 'bond'; s.elan = 1.4; s.roule = 0;
        return;
      }
      s.repos = (s.repos ?? .5) - dt;
      /* Arrivée près de ce qu'elle visait, elle le trouble */
      if (s.veilleur && !combat.decor.sansDormeur && Math.hypot(combat.decor.lit.x - s.x, combat.decor.lit.y + 130 - s.y) < 190) s.assaillirDormeur(dt, combat, 4, 2);
      else if (s.repos <= 0) { s.etat = 'guette'; s.elan = .6; combat.effets.menace(s.x, s.y, 75, 600); }
    },
  };
})();
