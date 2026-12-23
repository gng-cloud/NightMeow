/* Stylo rouge : garde ses distances et tire trois gouttes d'encre en éventail, en visant là où va le chat. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const ROUGE = ['#2a0418', '#5a0c28', '#94182e', '#cc3438', '#f06850', '#ffb090'], ENCRE = ['#0a0424', '#160c4a', '#2a1c80', '#4a38b8', '#8070e8', '#c0b4ff'];
  NM.spectres.stylo = {
    nom: 'Stylo rouge', vie: 24, vitesse: 150, rayon: 38, poids: 1, echelle: 1.2, lueur: 0xff4060,
    dessiner(q, x, y) {
      lueur(x, y, 46, '#801830', .8); q.save(); q.translate(x, y); q.rotate(.22);
      const c = sculpter(44, 100, [E(22, 44, 11, 34, ROUGE), E(22, 14, 13, 9, ROUGE), E(22, 10, 9, 8, ROUGE), P([[13, 74], [31, 74], [24, 93], [20, 93]], ['#4a4478', '#8a84b0', '#d0cce8', '#ffffff'], .7), P([[20, 91], [24, 91], [22, 99]], ENCRE, .3), P([[31, 8], [36, 10], [37, 44], [33, 44]], ['#6a5020', '#c89830', '#ffe080'], .7), E(8, 52, 4, 12, ROUGE, { a: .7 }), E(37, 56, 4, 12, ROUGE, { a: -.7 })], '#1c0410');
      q.drawImage(c, -22, -50); NM.oeilSpectre(-5, -14, '#ffe040', 3); NM.oeilSpectre(6, -14, '#ffe040', 3); R(-6, -3, 12, 2, '#14040c'); R(-3, -1, 2, 2, '#fff'); q.restore();
    },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      s.minuteur -= dt;
      if (s.etat === 'vise') {
        s.tremble = 5;
        if (s.minuteur <= 0) { const t = d / 520 * .7, a = Math.atan2(dy + c.vy * t, dx + c.vx * t); for (const e of [-.24, 0, .24]) combat.tirer(s.x, s.y, a + e); s.recul(-dx / d * 260, -dy / d * 260); s.etat = 'plane'; s.minuteur = Phaser.Math.FloatBetween(1.7, 2.6); }
        return;
      }
      /* Il tourne lentement autour du chat, à distance de tir. */
      const ecart = d < 340 ? -1 : d > 480 ? 1 : 0;
      s.vers(dx / d * ecart - dy / d * .45 * s.sens, dy / d * ecart + dx / d * .45 * s.sens, dt);
      if (s.minuteur <= 0 && d < 750) { s.etat = 'vise'; s.minuteur = .55; }
    },
  };
})();
