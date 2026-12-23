/* La traînée de café en feu de Plume : de petites flaques enflammées derrière lui. Tout spectre qui passe dessus brûle,
   et l'encre qui les survole s'évapore. Plume, lui, ne craint rien. */
NM.Cafe = class {
  constructor(combat) { this.combat = combat; this.taches = []; this.x = null; this.y = null; this.flamme = 0; }

  maj(dt) {
    const c = this.combat.chat;
    if (c.reste('cafe') <= 0 || c.vie <= 0) this.x = this.y = null;
    else {
      const d = this.x === null ? 46 : Math.hypot(c.x - this.x, c.y - this.y);
      if (d > 45) {
        /* Un grand bond (l'ultime le fait surgir ailleurs) ne laisse pas de tache */
        if (d < 220) this.poser(c.x, c.y);
        this.x = c.x; this.y = c.y;
      }
    }
    for (const t of this.taches) if ((t.vie -= dt) <= 0) t.image.destroy(); else t.image.setAlpha(Math.min(1, t.vie));
    this.taches = this.taches.filter(t => t.vie > 0);
    /* De petites flammes sur toute la traînée */
    if (this.taches.length && (this.flamme -= dt) <= 0) {
      this.flamme = .02;
      const t = Phaser.Utils.Array.GetRandom(this.taches);
      this.combat.effets.flammes[1].emitParticleAt(t.x + Phaser.Math.Between(-28, 28), t.y + Phaser.Math.Between(-12, 8), 1);
    }
  }

  poser(x, y, vie = 4) {
    const image = this.combat.add.ellipse(x, y, 80, 44, 0x5c2408, .85).setStrokeStyle(5, 0xff7a20, .9).setDepth(NM.PROF.effetsSol - 1);
    this.taches.push({ x, y, vie, image });
    if (this.taches.length > 120) this.taches.shift().image.destroy();
  }

  /* Comme `poser`, sans empiler les taches les unes sur les autres */
  semer(x, y) { if (!this.taches.some(t => Math.hypot(x - t.x, y - t.y) < 38)) this.poser(x, y, 3); }

  dessus(o, rayon) { return this.taches.some(t => Math.hypot(o.x - t.x, (o.y - t.y) * 1.7) < 40 + rayon * .7); }

  /* Brûle tout ce qui est sur la traînée ou au-dessus. Un boss souffre moins. */
  bruler(dt) {
    const combat = this.combat;
    if (!this.taches.length) return;
    for (const g of combat.encres) if (this.dessus(g, 14)) { g.vie = 0; combat.effets.eclabousser(g.x, g.y - 50); }
    for (const s of [...combat.spectres]) {
      s.grille = (s.grille ?? 0) - dt;
      if (!s.actif || s.grille > 0 || !this.dessus(s, s.rayon)) continue;
      s.grille = .4;
      const degats = s.encaisser(s.fiche.boss ? 5 : 9, { force: 1 });
      /* Il reste en feu un instant après en être sorti */
      s.feu = Math.max(s.feu ?? 0, 1); s.resteFeu = Math.max(s.resteFeu ?? 0, .8); s.tic ??= .5;
      s.eclat = .08; if (degats) combat.effets.degats(s.x, s.y - 130, Math.ceil(degats), false);
      if (s.vie <= 0 && !s.parti) combat.vaincre(s);
    }
  }

  vider() { for (const t of this.taches) t.image.destroy(); this.taches = []; }
};
