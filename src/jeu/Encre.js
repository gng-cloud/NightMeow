/* Goutte d'encre tirée par le stylo rouge (ou dentifrice, aiguille). Une baffe la détruit. */
NM.Encre = class {
  constructor(combat, x, y, angle, { image = 'encre', vitesse = 520, oriente = false, duree = 3, toucher = null, auBout = null } = {}) {
    Object.assign(this, { x, y, vx: Math.cos(angle) * vitesse, vy: Math.sin(angle) * vitesse, vie: duree, toucher, auBout });
    this.ombre = combat.add.image(x, y, 'ombre').setScale(.8).setDepth(NM.PROF.sol + 1);
    this.sprite = combat.add.image(x, y - 50, image).setScale(2.6).setRotation(oriente ? angle : 0);
  }
  maj(dt, combat) {
    this.vie -= dt; this.x += this.vx * dt; this.y += this.vy * dt;
    if (this.vie <= 0) this.auBout?.(this.x, this.y);
    this.sprite.setPosition(this.x, this.y - 50).setDepth(this.y); this.ombre.setPosition(this.x, this.y);
    const l = combat.decor.limites, c = combat.chat;
    if (this.x < l.x0 - 20 || this.x > l.x1 + 20 || this.y < l.y0 - 30 || this.y > l.y1 + 20) this.vie = 0;
    else if (c.hauteur < 40 && Math.hypot(c.x - this.x, c.y - this.y) < c.fiche.rayon + 14 && (this.toucher ? this.toucher() : combat.blesserChat(this.x - this.vx, this.y - this.vy))) this.vie = 0;
    if (this.vie <= 0) combat.effets.eclabousser(this.x, this.y - 50);
  }
  detruire() { this.sprite.destroy(); this.ombre.destroy(); }
};
