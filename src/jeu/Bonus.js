/* Un bonus posé au sol. Il saute hors du spectre, attend quelques secondes, clignote, puis disparaît. */
NM.Bonus = class {
  constructor(combat, cle, x, y) {
    const f = NM.bonus[cle], a = NM.PROF;
    Object.assign(this, { cle, fiche: f, x, y, vie: 11, age: 0 });
    this.halo = combat.add.image(x, y, 'halo').setTint(f.couleur).setBlendMode('ADD').setAlpha(.7).setDepth(a.sol + 2);
    this.ombre = combat.add.image(x, y, 'ombre').setScale(1).setDepth(a.sol + 1);
    this.sprite = combat.add.image(x, y, 'bonus-' + cle);
  }

  maj(dt, combat) {
    this.age += dt; this.vie -= dt;
    const c = combat.chat, dx = c.x - this.x, dy = c.y - this.y, d = Math.hypot(dx, dy) || 1;
    if (this.age > .45 && c.vie > 0) {
      /* Attiré par le chat quand il passe tout près */
      if (d < 190) { const v = Math.min(d, 620 * dt); this.x += dx / d * v; this.y += dy / d * v; }
      if (d < 60) { this.vie = 0; combat.prendreBonus(this); return; }
    }
    const saut = this.age < .45 ? Math.sin(this.age / .45 * Math.PI) * 90 : 6 + Math.sin(this.age * 5) * 6;
    const visible = this.vie > 3 || Math.floor(this.vie * 8) % 2 === 0;
    this.sprite.setPosition(this.x, this.y - 28 - saut).setDepth(this.y).setScale(2.6).setAlpha(visible ? 1 : .2);
    this.halo.setPosition(this.x, this.y - 28).setScale(1.25 + Math.sin(this.age * 6) * .12).setVisible(visible);
    this.ombre.setPosition(this.x, this.y);
  }

  detruire() { this.sprite.destroy(); this.ombre.destroy(); this.halo.destroy(); }
};
