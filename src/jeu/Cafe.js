/* La traînée de café de Plume : de petites flaques derrière lui, qui ralentissent les spectres. Le chat n'y glisse pas. */
NM.Cafe = class {
  constructor(combat) { this.combat = combat; this.taches = []; this.x = null; this.y = null; }

  maj(dt) {
    const c = this.combat.chat;
    if (c.actif !== 'cafe' || c.reste <= 0 || c.vie <= 0) this.x = this.y = null;
    else {
      const d = this.x === null ? 46 : Math.hypot(c.x - this.x, c.y - this.y);
      if (d > 45) {
        /* Un grand bond (l'ultime le fait surgir ailleurs) ne laisse pas de tache */
        if (d < 220) {
          const image = this.combat.add.ellipse(c.x, c.y, 80, 44, 0x3c1c08, .85).setStrokeStyle(4, 0xa87048, .8).setDepth(NM.PROF.effetsSol - 1);
          this.taches.push({ x: c.x, y: c.y, vie: 2.6, image });
          if (this.taches.length > 45) this.taches.shift().image.destroy();
        }
        this.x = c.x; this.y = c.y;
      }
    }
    for (const t of this.taches) if ((t.vie -= dt) <= 0) t.image.destroy(); else t.image.setAlpha(Math.min(1, t.vie));
    this.taches = this.taches.filter(t => t.vie > 0);
  }

  /* Allure d'un spectre : 1 au sec, moins les pieds dans le café. Un boss est moins gêné. */
  allure(s) {
    return this.taches.some(t => Math.hypot(s.x - t.x, (s.y - t.y) * 1.7) < 40 + s.rayon * .7) ? (s.fiche.boss ? .8 : .45) : 1;
  }

  vider() { for (const t of this.taches) t.image.destroy(); this.taches = []; }
};
