/* Le corbeau : il tourne autour du chat, puis pique sur lui. Certains vont troubler le dormeur. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const PLUME = ['#080614', '#16122c', '#2a2450', '#48407a', '#7a70b0'];
  NM.spectres.corbeau = {
    nom: 'Corbeau', vie: 22, vitesse: 170, rayon: 40, poids: .8, echelle: 1.2, lueur: 0x9060e0,
    dessiner(q, x, y) {
      lueur(x, y, 48, '#38246c', .8);
      q.drawImage(sculpter(110, 70, [
        P([[40, 30], [2, 6], [10, 24], [4, 32], [18, 36], [14, 46], [42, 44]], PLUME, .5), P([[70, 30], [108, 6], [100, 24], [106, 32], [92, 36], [96, 46], [68, 44]], PLUME, .5),
        E(55, 40, 20, 22, PLUME), E(55, 22, 15, 14, PLUME), P([[46, 58], [64, 58], [70, 70], [40, 70]], PLUME, .35)], '#04020a'), x - 55, y - 36);
      q.fillStyle = '#e8a030'; q.beginPath(); q.moveTo(x - 7, y - 10); q.lineTo(x + 7, y - 10); q.lineTo(x, y + 6); q.fill(); R(x - 5, y - 9, 10, 2, '#ffd070');
      NM.oeilSpectre(x - 7, y - 17, '#ff3050', 3); NM.oeilSpectre(x + 7, y - 17, '#ff3050', 3);
    },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      s.repos = (s.repos ?? Phaser.Math.FloatBetween(.8, 1.8)) - dt;
      s.haut = 50;
      if (s.etat === 'guette') {
        s.tremble = 6; s.elan -= dt;
        if (s.elan <= 0) { s.etat = 'bond'; s.elan = .55; s.cap = [dx / d, dy / d]; NM.sons.jouer('croa'); }
      } else if (s.etat === 'bond') {
        s.haut = 10; s.vers(s.cap[0], s.cap[1], dt, 620); s.elan -= dt;
        if (s.toucheChat(combat, -14)) combat.blesserChat(s.x, s.y);
        if (s.elan <= 0) { s.etat = 'plane'; s.repos = Phaser.Math.FloatBetween(1.8, 2.8); }
      } else if (s.veilleur && d > 380) s.assaillirDormeur(dt, combat, 2.2, 1.6);
      else if (s.repos <= 0 && d < 460) { s.etat = 'guette'; s.elan = .45; combat.effets.bulle(s, 'CROA !'); combat.effets.menace(c.x, c.y, 80, 450); }
      else { const e = d > 380 ? 1 : d < 260 ? -1 : 0; s.vers(dx / d * e - dy / d * .8 * s.sens, dy / d * e + dx / d * .8 * s.sens, dt); }
    },
  };
})();
