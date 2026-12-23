/* La serpillière vivante : lente et coriace, elle laisse des flaques. Y marcher vide les jauges du chat, et y rester
   finit par lui coûter un cœur. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const FIL = ['#3a3050', '#6c5c80', '#a494a8', '#d4c8c8', '#f4ece0'], BOIS = ['#3a1c10', '#6a3c20', '#a86c38', '#d8a060'];
  NM.spectres.serpilliere = {
    nom: 'Serpillière vivante', vie: 62, vitesse: 82, rayon: 52, poids: 2.8, tenace: true, echelle: 1.3, lueur: 0x60c8ff,
    dessiner(q, x, y) {
      lueur(x, y + 10, 54, '#205080', .7);
      q.save(); q.translate(x, y); q.rotate(.16);
      q.drawImage(sculpter(16, 74, [P([[4, 0], [12, 0], [12, 72], [4, 72]], BOIS, .6), E(8, 4, 6, 5, BOIS)], '#14080c'), -8, -70);
      q.restore();
      /* La tête ébouriffée : une touffe et ses mèches */
      const meches = [];
      for (let i = 0; i < 9; i++) meches.push(E(14 + i * 10, 56 + (i % 2) * 7, 6, 20, FIL, { a: (4 - i) * .13 }));
      q.drawImage(sculpter(108, 84, [E(54, 30, 34, 22, FIL), ...meches], '#1a1028'), x - 54, y - 30);
      R(x - 24, y - 6, 48, 7, '#c04a54'); R(x - 24, y - 6, 48, 2, '#f08080');
      NM.oeilSpectre(x - 12, y + 10, '#40e0ff', 5); NM.oeilSpectre(x + 12, y + 10, '#40e0ff', 5);
      disc(x, y + 24, 10, 4, '#1a1028');
    },
    maj(s, dt, combat) {
      const c = combat.chat, x0 = s.x, y0 = s.y;
      if (s.toucheChat(combat, -24)) combat.blesserChat(s.x, s.y);
      if (s.veilleur) s.assaillirDormeur(dt, combat, 4.5, 2.2);
      else {
        /* Elle frotte en zigzag autour du chat */
        const dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1, z = Math.sin(s.temps * 1.8) * 1.3;
        s.vers((dx - dy * z) / d * .8, (dy + dx * z) / d * .8, dt);
      }
      s.seme = (s.seme ?? 1) - dt;
      if (s.seme <= 0 && Math.hypot(s.x - x0, s.y - y0) > .1) { s.seme = 2.4; combat.mouiller(s.x, s.y); }
    },
  };
})();
