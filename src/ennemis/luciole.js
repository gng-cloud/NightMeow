/* La luciole : elle ne mord pas, mais elle attire le chat vers l'épouvantail. Dans les salles, son ombre guette à un coin
   de la pièce ; face au boss, c'est vers lui qu'elle tire. On résiste en marchant à l'opposé, ou on l'écrase. */
(() => {
  const { E, R, disc, lueur, sculpter } = NM.dessin;
  const PORTEE = 430, FORCE = 125;

  function retirerLeurre(combat) { combat.leurre?.image.destroy(); combat.leurre = null; }

  /* L'ombre de l'épouvantail, du côté opposé au chat */
  function leurre(combat) {
    if (combat.leurre?.image.scene) return combat.leurre;
    const c = combat.chat, [x, y] = [...combat.decor.apparitions].sort((a, b) => Math.hypot(b[0] - c.x, b[1] - c.y) - Math.hypot(a[0] - c.x, a[1] - c.y))[0];
    const image = combat.add.image(x, y + 10, 'spectre-epouvantail').setOrigin(.5, .9).setScale(1.5).setAlpha(.45).setTint(0x6040a0).setDepth(y);
    return combat.leurre = { x, y, image };
  }

  NM.spectres.luciole = {
    nom: 'Luciole', vie: 14, vitesse: 90, rayon: 34, poids: .5, echelle: 1.1, lueur: 0xc0ff60,
    dessiner(q, x, y) {
      lueur(x, y + 8, 52, '#709020', 1);
      q.drawImage(sculpter(60, 50, [E(16, 16, 14, 9, ['#5878a0', '#90b0d8', '#d8f0ff'], { a: .5 }), E(44, 16, 14, 9, ['#5878a0', '#90b0d8', '#d8f0ff'], { a: -.5 }), E(30, 26, 9, 14, ['#14100c', '#2c2418', '#484028'])], '#0c0a06'), x - 30, y - 26);
      disc(x, y + 10, 10, 11, '#d8ff40'); disc(x - 2, y + 8, 5, 6, '#ffffd0'); lueur(x, y + 10, 26, '#e0ff60', .9);
      NM.oeilSpectre(x - 4, y - 12, '#ff5030', 2); NM.oeilSpectre(x + 4, y - 12, '#ff5030', 2);
    },
    mourir(s, combat) {
      s.fil?.destroy(); s.fil = null;
      if (!combat.spectres.some(o => o !== s && o.cle === 'luciole' && o.vie > 0)) retirerLeurre(combat);
    },
    maj(s, dt, combat) {
      const c = combat.chat, dx = c.x - s.x, dy = c.y - s.y, d = Math.hypot(dx, dy) || 1;
      s.haut = 60 + Math.sin(s.temps * 3) * 20;
      s.fil ??= combat.add.graphics().setDepth(NM.PROF.effetsSol + 3);
      s.fil.clear();
      const e = d > 300 ? 1 : d < 200 ? -1 : 0;
      s.vers(dx / d * e - dy / d * s.sens * .6, dy / d * e + dx / d * s.sens * .6, dt);
      if (d > PORTEE || c.geant > 0) return;
      const but = combat.boss?.vie > 0 ? combat.boss : leurre(combat);
      const bx = but.x - c.x, by = but.y - c.y, n = Math.hypot(bx, by) || 1;
      if (!c.action?.intouchable && n > 90) c.avancer(bx / n * FORCE * dt, by / n * FORCE * dt);
      /* Un chapelet de points lumineux, du chat vers ce qui l'attire */
      for (let i = 0; i < 8; i++) { const u = (i / 8 + s.temps * .7) % 1; s.fil.fillStyle(0xd8ff60, .8 * (1 - u)).fillCircle(c.x + bx * u, c.y - 45 + by * u, 7); }
      s.fil.lineStyle(3, 0xd8ff60, .35).lineBetween(s.x, s.y - 100, c.x, c.y - 45);
      if (but === combat.leurre && n < 110) combat.blesserChat(but.x, but.y);
    },
  };
})();
