/* La plaque dentaire : lente, coriace, elle sème des flaques collantes qui freinent le chat. */
(() => {
  const { E, R, disc, lueur, sculpter } = NM.dessin;
  const PATE = ['#2c3408', '#566414', '#8c9c24', '#c0cc48', '#eef090'];
  NM.spectres.plaque = {
    nom: 'Plaque collante', vie: 65, vitesse: 68, rayon: 54, poids: 3.2, tenace: true, echelle: 1.3, lueur: 0xc0e040,
    dessiner(q, x, y) {
      lueur(x, y + 6, 54, '#607018', .7);
      q.drawImage(sculpter(100, 90, [E(50, 56, 44, 28, PATE), E(34, 38, 24, 24, PATE), E(66, 36, 20, 22, PATE), E(50, 24, 16, 16, PATE), E(14, 72, 11, 9, PATE), E(86, 70, 10, 11, PATE), E(50, 80, 12, 8, PATE)], '#141804'), x - 50, y - 45);
      for (const [a, b, r] of [[-24, 8, 4], [20, 16, 5], [4, 26, 3], [28, -8, 3]]) { disc(x + a, y + b, r, r, '#566414'); disc(x + a - 1, y + b - 1, r * .4, r * .4, '#eef090'); }
      NM.oeilSpectre(x - 14, y - 10, '#ff9020', 5); NM.oeilSpectre(x + 12, y - 14, '#ff9020', 4); disc(x, y + 8, 12, 5, '#141804');
    },
    maj(s, dt, combat) {
      s.seme = (s.seme ?? 1) - dt;
      if (s.seme <= 0) { s.seme = 2.6; combat.coller(s.x, s.y); }
      s.assaillirDormeur(dt, combat, 6, 2.2);
      if (s.toucheChat(combat, -22)) combat.blesserChat(s.x, s.y);
    },
  };
})();
