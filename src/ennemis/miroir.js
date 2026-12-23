/* Le petit miroir et son crochet : il disparaît dans un reflet, resurgit dans le dos du chat et accroche. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const METAL = ['#2c2848', '#5c5884', '#9c98c0', '#d8d4f0', '#ffffff'], GLACE = ['#284878', '#4c80b8', '#88c4ec', '#d0f4ff'];
  NM.spectres.miroir = {
    nom: 'Miroir à crochet', vie: 26, vitesse: 160, rayon: 38, poids: 1, echelle: 1.25, lueur: 0xa0c0ff,
    dessiner(q, x, y) {
      lueur(x, y, 46, '#405090', .8);
      q.drawImage(sculpter(90, 100, [E(36, 30, 27, 27, METAL), E(36, 30, 21, 21, GLACE), P([[32, 54], [42, 54], [46, 96], [38, 98]], METAL, .7)], '#0c0a1c'), x - 45, y - 52);
      q.strokeStyle = '#0c0a1c'; q.lineWidth = 7; q.lineCap = 'round'; const crochet = () => { q.beginPath(); q.moveTo(x + 2, y + 24); q.quadraticCurveTo(x + 40, y + 16, x + 30, y - 22); q.quadraticCurveTo(x + 26, y - 34, x + 18, y - 26); q.stroke(); };
      crochet(); q.strokeStyle = '#d8d4f0'; q.lineWidth = 3; crochet();
      NM.oeilSpectre(x - 17, y - 26, '#c060ff', 4); NM.oeilSpectre(x - 2, y - 26, '#c060ff', 4); R(x - 24, y - 40, 4, 12, '#ffffff'); R(x - 18, y - 42, 3, 5, '#ffffff');
    },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1, PORTEE = 150;
      s.minuteur -= dt;
      if (s.etat === 'crochet') {
        s.tremble = 7;
        if (s.minuteur > 0) return;
        combat.effets.onde(s.x, s.y, 1.2);
        if (Math.hypot(c.x - s.x, c.y - s.y) < PORTEE && c.hauteur < 40) combat.blesserChat(s.x, s.y);
        s.etat = 'plane'; s.minuteur = Phaser.Math.FloatBetween(2.4, 3.4);
        return;
      }
      if (s.minuteur <= 0 && d < 700) {
        const l = combat.decor.limites;
        combat.effets.halo(s.x, s.y - 50, 0xd0f4ff, 3, 300, 1);
        s.x = Phaser.Math.Clamp(c.x - Math.cos(c.angle) * 110, l.x0, l.x1); s.y = Phaser.Math.Clamp(c.y - Math.sin(c.angle) * 90, l.y0, l.y1);
        combat.effets.halo(s.x, s.y - 50, 0xd0f4ff, 3, 300, 1); combat.effets.menace(s.x, s.y, PORTEE, 600); NM.sons.jouer('reflet');
        s.etat = 'crochet'; s.minuteur = .65;
        return;
      }
      if (d > 320) s.assaillirDormeur(dt, combat, 3, 1.5);
      else s.vers(-dy / d * s.sens, dx / d * s.sens, dt);
    },
  };
})();
