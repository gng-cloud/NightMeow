/* Un projectile lancé par un chat. Il touche un spectre, ou ricoche de l'un à l'autre s'il a des rebonds. */
NM.Tir = class {
  constructor(combat, o) {
    Object.assign(this, { rebonds: 0, murs: false, ...o, vie: 1, fait: 0, touches: new Set(), age: 0 });
    this.ombre = combat.add.image(o.x, o.y, 'ombre').setScale(o.rayon / 22).setDepth(NM.PROF.sol + 1);
    this.sprite = combat.add.image(o.x, o.y - 50, o.image).setScale(o.echelle);
    this.trait = o.fil ? combat.add.graphics().setDepth(NM.PROF.effetsSol + 2) : null;
    this.points = [];
  }

  maj(dt, combat) {
    this.age += dt;
    const pas = this.vitesse * dt, l = combat.decor.limites;
    if (this.cherche) this.suivre(dt, combat);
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

  /* Pelote chercheuse : elle tourne peu à peu vers le spectre le plus proche devant elle */
  suivre(dt, combat) {
    let but = null, min = 460;
    for (const s of combat.spectres) {
      if (!s.actif || this.touches.has(s) || (s.fiche.boss && this.bossTouche)) continue;
      const d = Math.hypot(s.x - this.x, s.y - this.y), ecart = Phaser.Math.Angle.Wrap(Math.atan2(s.y - this.y, s.x - this.x) - this.angle);
      if (d < min && Math.abs(ecart) < 2) { min = d; but = ecart; }
    }
    if (but !== null) this.angle += Phaser.Math.Clamp(but, -9 * dt, 9 * dt);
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
