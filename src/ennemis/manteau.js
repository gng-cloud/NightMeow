/* L'ombre des manteaux : pendue, à peine visible, on ne peut pas la toucher. Elle se déploie quand le chat approche :
   c'est là qu'on la frappe. */
(() => {
  const { E, P, R, lueur, sculpter } = NM.dessin;
  const DRAP = ['#08060e', '#161026', '#261c40', '#3c2c60', '#5c4888'];
  NM.spectres.manteau = {
    nom: 'Ombre de manteau', vie: 30, vitesse: 110, rayon: 50, poids: 1.6, echelle: 1.3, lueur: 0x7050c0,
    dessiner(q, x, y) {
      lueur(x, y, 54, '#382468', .8);
      R(x - 2, y - 66, 4, 16, '#c89858'); R(x - 8, y - 68, 14, 4, '#c89858');
      q.drawImage(sculpter(100, 110, [P([[36, 8], [64, 8], [84, 30], [96, 74], [80, 74], [72, 46], [80, 104], [64, 94], [50, 106], [36, 94], [20, 104], [28, 46], [20, 74], [4, 74], [16, 30]], DRAP, .6), E(50, 16, 16, 15, DRAP)], '#000000'), x - 50, y - 58);
      NM.oeilSpectre(x - 7, y - 42, '#ff3050', 3); NM.oeilSpectre(x + 7, y - 42, '#ff3050', 3);
      for (const dy of [-12, 6, 24]) R(x - 2, y + dy, 4, 4, '#c89858');
    },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      s.phase ??= 'pendu';
      if (s.phase === 'pendu') {
        s.absent = true; s.voile = .3;
        /* Lui aussi finit par se décrocher tout seul, pour ne pas bloquer la vague */
        s.attente = (s.attente ?? Phaser.Math.FloatBetween(4, 7)) - dt;
        if (d < 250 || s.attente <= 0) { s.phase = 'alerte'; s.attente = .7; s.voile = .7; combat.effets.menace(s.x, s.y, 170, 700); }
        return;
      }
      if (s.phase === 'alerte') {
        s.tremble = 6; if ((s.attente -= dt) > 0) return;
        s.phase = 'deploye'; s.attente = 4; s.absent = false; s.voile = 1; NM.sons.jouer('paille'); combat.effets.onde(s.x, s.y, 1.3);
        if (c.hauteur < 40 && d < 170) combat.blesserChat(s.x, s.y);
        return;
      }
      s.repos = (s.repos ?? 0) - dt; s.haut = 20 + Math.sin(s.temps * 4) * 10;
      if (s.repos <= 0 && s.toucheChat(combat, -20)) { combat.blesserChat(s.x, s.y); s.repos = 1.3; }
      if (s.veilleur && d > 420) s.assaillirDormeur(dt, combat, 2.2, 1.7); else s.vers(dx / d, dy / d, dt);
      if ((s.attente -= dt) <= 0) { s.phase = 'pendu'; s.attente = Phaser.Math.FloatBetween(2, 4); s.haut = 0; s.place = null; }
    },
  };
})();
