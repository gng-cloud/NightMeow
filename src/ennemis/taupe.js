/* La taupe fantôme : elle creuse sans qu'on puisse la toucher, fait trembler une carotte, puis surgit et mord.
   Elle reste dehors un moment : c'est là qu'on la frappe. */
(() => {
  const { E, P, R, disc, lueur, sculpter } = NM.dessin;
  const POIL = ['#181028', '#302448', '#4c3c6c', '#726098', '#a494c4'];

  NM.objets.carotte = [20, 28, () => {
    disc(10, 25, 9, 3, '#3a2014');
    for (const [dx, h] of [[-5, 9], [0, 12], [5, 9]]) { R(9 + dx, 13 - h, 3, h, '#3f9a48'); R(9 + dx, 13 - h, 1, h, '#90e070'); }
    disc(10, 18, 6, 7, '#4a1c08'); disc(10, 18, 5, 6, '#ff8020'); R(7, 16, 4, 1, '#c85010'); R(10, 20, 4, 1, '#c85010'); R(7, 13, 2, 3, '#ffb060');
  }];

  NM.spectres.taupe = {
    nom: 'Taupe fantôme', vie: 34, vitesse: 0, rayon: 48, poids: 2, echelle: 1.25, lueur: 0xa080d0,
    dessiner(q, x, y) {
      lueur(x, y, 52, '#40286c', .8);
      q.drawImage(sculpter(90, 90, [E(45, 46, 30, 36, POIL), E(14, 56, 12, 9, ['#8a3c48', '#c86c74', '#f0a0a0'], { a: -.5 }), E(76, 56, 12, 9, ['#8a3c48', '#c86c74', '#f0a0a0'], { a: .5 })], '#0c0614'), x - 45, y - 40);
      NM.oeilSpectre(x - 11, y - 14, '#60e0ff', 3); NM.oeilSpectre(x + 11, y - 14, '#60e0ff', 3);
      disc(x, y, 10, 8, '#f08898'); disc(x - 3, y - 2, 2.5, 2.5, '#ffd0d0');
      R(x - 8, y + 11, 7, 10, '#fff8e0'); R(x + 1, y + 11, 7, 10, '#fff8e0');
      /* La motte de terre */
      for (const [dx, r] of [[-30, 13], [-10, 16], [14, 15], [32, 12]]) { disc(x + dx, y + 40, r, r * .6, '#241008'); disc(x + dx, y + 38, r - 3, r * .6 - 3, '#6a4028'); }
    },
    /* Elle quitte le jeu : sa carotte disparaît avec elle */
    mourir(s) { s.carotte?.destroy(); s.carotte = null; },
    maj(s, dt, combat) {
      s.phase ??= 'dessous';
      if (s.phase === 'dessous') { s.absent = true; s.voile = 0; s.attente ??= Phaser.Math.FloatBetween(.5, 1.6); }
      s.attente -= dt;
      if (s.phase === 'dessous') {
        if (s.attente > 0) return;
        /* La carotte la plus proche du chat parmi quelques-unes tirées au sort ; hors du potager, elle pousse près de lui */
        const c = combat.chat, l = combat.decor.limites;
        const libres = (combat.decor.carottes ?? []).filter(([x, y]) => { const d = Math.hypot(x - c.x, y - c.y); return d > 90 && d < 520 && !combat.spectres.some(o => o !== s && Math.hypot(o.x - x, o.y - y) < 100); });
        const a = Math.random() * 6.283;
        const [x, y] = libres.length ? Phaser.Utils.Array.GetRandom(libres) : [Phaser.Math.Clamp(c.x + Math.cos(a) * 210, l.x0 + 50, l.x1 - 50), Phaser.Math.Clamp(c.y + Math.sin(a) * 150, l.y0 + 20, l.y1 - 20)];
        s.x = x; s.y = y; s.phase = 'carotte'; s.attente = .85;
        s.carotte = combat.add.image(x, y + 10, 'carotte').setOrigin(.5, .9).setScale(3.4).setDepth(y);
        combat.effets.menace(x, y, 100, 850);
      } else if (s.phase === 'carotte') {
        s.carotte?.setAngle(Math.sin(s.temps * 34) * 11);
        if (s.attente > 0) return;
        s.carotte?.destroy(); s.carotte = null;
        s.phase = 'dehors'; s.attente = 2.6; s.absent = false; s.voile = 1; s.mordu = false;
        NM.sons.jouer('terre'); combat.effets.poudre(s.x, s.y, 14);
      } else {
        const sorti = 2.6 - s.attente;
        s.haut = sorti < .3 ? Math.sin(sorti / .3 * Math.PI) * 60 : 0;
        if (sorti < .25 && !s.mordu && s.toucheChat(combat, 4)) { s.mordu = true; combat.blesserChat(s.x, s.y); }
        else if (sorti > .9 && s.toucheChat(combat, -22)) combat.blesserChat(s.x, s.y);
        s.tremble = s.attente < .5 ? 5 : 0;
        if (s.attente <= 0) { s.phase = 'dessous'; s.attente = Phaser.Math.FloatBetween(1, 2); combat.effets.poudre(s.x, s.y, 10); }
      }
    },
  };
})();
