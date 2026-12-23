/* Un projectile lancé par un chat. Il touche un spectre, ou ricoche de l'un à l'autre s'il a des rebonds. */
NM.Tir = class {
  constructor(combat, o) {
    Object.assign(this, { rebonds: 0, murs: false, ...o, vie: 1, fait: 0, touches: new Set(), age: 0 });
    this.ombre = combat.add.image(o.x, o.y, 'ombre').setScale(o.rayon / 22).setDepth(NM.PROF.sol + 1);
    this.sprite = combat.add.image(o.x, o.y - 50, o.image).setScale(o.echelle);
    if (o.teinte) this.sprite.setTint(o.teinte);
    this.trait = o.fil ? combat.add.graphics().setDepth(NM.PROF.effetsSol + 2) : null;
    this.points = [];
  }

  maj(dt, combat) {
    this.age += dt;
    const pas = this.vitesse * dt, l = combat.decor.limites;
    if (this.traque) this.suivre(dt, combat);
    this.x += Math.cos(this.angle) * pas; this.y += Math.sin(this.angle) * pas; this.fait += pas;
    for (const s of combat.spectres) {
      if (!s.actif || this.touches.has(s) || (s.fiche.boss && this.bossTouche) || Math.hypot(s.x - this.x, s.y - this.y) > s.rayon + this.rayon) continue;
      this.touches.add(s);
      /* La grande pelote ne frappe le boss qu'une fois : elle rebondissait dix fois sur lui */
      if (s.fiche.boss) this.bossTouche = true;
      combat.coupDirect(s, this.coup, this.angle);
      this.coup = { ...this.coup, mot: null };
      if (this.rebonds-- > 0 && !(s.fiche.boss && combat.spectres.every(o => o === s || !o.actif))) this.viser(combat); else this.vie = 0;
      break;
    }
    for (const g of combat.encres) if (Math.hypot(g.x - this.x, g.y - this.y) < this.rayon + 16) { g.vie = 0; combat.effets.eclabousser(g.x, g.y - 50); }
    if (this.braises && (this.braise = (this.braise ?? 0) - dt) <= 0) { this.braise = .05; combat.effets.flammes[0].emitParticleAt(this.x, this.y - 50, 1); }
    if (this.traque) {
      /* Enflammée : de petites flammes la suivent, et les murs ne l'arrêtent pas */
      if ((this.braise = (this.braise ?? 0) - dt) <= 0) { this.braise = .05; combat.effets.flammes[0].emitParticleAt(this.x, this.y - 50, 1); }
      this.x = Phaser.Math.Clamp(this.x, l.x0, l.x1); this.y = Phaser.Math.Clamp(this.y, l.y0 - 20, l.y1 + 10);
    }
    const hx = this.x < l.x0 || this.x > l.x1, hy = this.y < l.y0 - 20 || this.y > l.y1 + 10;
    if (hx || hy) {
      if (this.murs && this.rebonds-- > 0) {
        this.angle = hx ? Math.PI - this.angle : -this.angle;
        this.x = Phaser.Math.Clamp(this.x, l.x0, l.x1); this.y = Phaser.Math.Clamp(this.y, l.y0 - 20, l.y1 + 10);
        this.viser(combat);
      } else this.vie = 0;
    }
    if (this.fait > this.distance) this.vie = 0;
    this.sprite.setPosition(this.x, this.y - 50).setDepth(this.y + 2).setAngle(this.age * 900);
    this.ombre.setPosition(this.x, this.y);
    if (this.trait) {
      this.points.push([this.x, this.y - 50]); if (this.points.length > 9) this.points.shift();
      this.trait.clear().lineStyle(this.rayon > 30 ? 9 : 4, this.fil, .7).beginPath();
      this.points.forEach(([x, y], i) => i ? this.trait.lineTo(x, y + Math.sin(i * 1.7) * 6) : this.trait.moveTo(x, y));
      this.trait.strokePath();
    }
    if (this.vie <= 0) combat.effets.halo(this.x, this.y - 50, 0xff80a0, this.rayon / 24, 200, .7);
  }

  /* Pelote chercheuse : une courte envolée droit devant, puis elle fonce sur le spectre le plus proche, où qu'il soit */
  suivre(dt, combat) {
    if (this.age < .15) return;
    let but = null, min = Infinity;
    for (const s of combat.spectres) {
      if (!s.actif || this.touches.has(s) || (s.fiche.boss && this.bossTouche)) continue;
      const d = Math.hypot(s.x - this.x, s.y - this.y);
      if (d < min) { min = d; but = s; }
    }
    if (!but) return;
    /* Tout près, elle tourne plus sec pour ne pas tourner en rond autour de sa cible */
    const ecart = Phaser.Math.Angle.Wrap(Math.atan2(but.y - this.y, but.x - this.x) - this.angle), virage = (min < 180 ? 24 : 9) * dt;
    this.angle += Phaser.Math.Clamp(ecart, -virage, virage);
  }

  /* Repart vers le spectre le plus proche qu'elle n'a pas encore touché ; s'il n'y en a plus, vers n'importe lequel */
  viser(combat) {
    const autres = combat.spectres.filter(s => s.actif && !this.touches.has(s));
    if (!autres.length) { this.touches.clear(); return; }
    const d = s => Math.hypot(s.x - this.x, s.y - this.y), but = autres.sort((a, b) => d(a) - d(b))[0];
    this.angle = Math.atan2(but.y - this.y, but.x - this.x);
  }

  detruire() { this.sprite.destroy(); this.ombre.destroy(); this.trait?.destroy(); }
};
