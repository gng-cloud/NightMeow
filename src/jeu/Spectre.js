/* Un spectre en jeu. Son comportement propre est dans sa fiche (src/ennemis/...). */
NM.Spectre = class {
  constructor(combat, cle, x, y) {
    const f = NM.spectres[cle];
    const force = f.boss ? 1 : combat.piece.renfort?.[combat.vague] ?? combat.piece.renfort?.at(-1) ?? 1;
    Object.assign(this, { combat, cle, fiche: f, x, y, haut: 0, vie: Math.round(f.vie * force * combat.difficulte.vie), rayon: f.rayon, kx: 0, ky: 0, eclat: 0, tremble: 0, naissance: .6, etat: 'plane', minuteur: Phaser.Math.FloatBetween(1.2, 2.4), sens: Math.random() < .5 ? -1 : 1, veilleur: Math.random() < .7, allure: (f.boss ? 1 : combat.piece.allure?.[combat.vague] ?? combat.piece.allure?.at(-1) ?? 1) * combat.difficulte.allure, temps: Math.random() * 6, place: null, pousse: 0, face: 1 });
    this.ombre = combat.add.image(x, y, 'ombre').setScale(2.2).setDepth(NM.PROF.sol + 1).setAlpha(0);
    this.sprite = combat.add.image(x, y, 'spectre-' + cle).setOrigin(.5, .9).setAlpha(0);
    this.vieMax = this.vie;
    if (f.boss) this.ombre.setScale(9);
  }

  /* Rend les dégâts réellement subis */
  encaisser(degats, coup) {
    if (this.fiche.encaisser) return this.fiche.encaisser(this, degats, coup);
    this.vie -= degats; return degats;
  }

  get actif() { return this.vie > 0 && this.naissance <= 0 && !this.absent; }

  vers(ux, uy, dt, vitesse = this.fiche.vitesse) {
    vitesse *= this.allure;
    this.x += ux * vitesse * dt; this.y += uy * vitesse * dt;
    if (Math.abs(ux) > .2) this.face = ux > 0 ? 1 : -1;
  }
  recul(kx, ky) { this.kx += kx / this.fiche.poids; this.ky += ky / this.fiche.poids; }
  toucheChat(combat, marge = 0) { const c = combat.chat; return c.hauteur < 40 && Math.hypot(c.x - this.x, c.y - this.y) < this.rayon + c.fiche.rayon + marge; }

  /* Rejoint le bord du lit le plus proche, puis trouble le sommeil à intervalles réguliers */
  assaillirDormeur(dt, combat, trouble, cadence) {
    /* Dans le rêve il n'y a personne à réveiller : ils vont sur le chat */
    if (combat.decor.sansDormeur) {
      const c = combat.chat, dx = c.x - this.x, dy = c.y - this.y, d = Math.hypot(dx, dy) || 1;
      if (d > 150) this.vers(dx / d, dy / d, dt);
      return;
    }
    this.place ??= combat.placeAuLit(this);
    const dx = this.place[0] - this.x, dy = this.place[1] - this.y, d = Math.hypot(dx, dy);
    if (d > 38) { this.vers(dx / d, dy / d, dt); this.minuteur = cadence * .6; this.auLit = false; return; }
    this.auLit = true; this.face = combat.decor.lit.x > this.x ? 1 : -1;
    this.minuteur -= dt;
    if (this.minuteur < .25) this.tremble = 5;
    if (this.minuteur <= 0) { this.minuteur = cadence; this.pousse = 1; combat.troubler(trouble); }
  }

  maj(dt, combat) {
    this.temps += dt; this.eclat -= dt; this.tremble = 0; this.etourdi = Math.max(0, (this.etourdi ?? 0) - dt); this.pousse = Math.max(0, this.pousse - dt * 5);
    if (this.naissance > 0) this.naissance -= dt;
    else {
      if (this.etourdi <= 0 && Math.hypot(this.kx, this.ky) < 160) this.fiche.maj(this, dt, combat);
      this.x += this.kx * dt; this.y += this.ky * dt;
      const f = Math.exp(-8 * dt); this.kx *= f; this.ky *= f;
      const l = combat.decor.limites;
      this.x = Phaser.Math.Clamp(this.x, l.x0, l.x1); this.y = Phaser.Math.Clamp(this.y, l.y0, l.y1);
    }
    this.afficher();
  }

  afficher() {
    const s = this.sprite, e = this.fiche.echelle, a = 1 - Math.max(0, this.naissance) / .6, h = this.eclat > 0 ? this.fiche.boss ? 1.03 : 1.18 : 1;
    const tx = this.tremble ? Phaser.Math.Between(-this.tremble, this.tremble) : 0, lit = this.combat.decor.lit;
    const px = (lit.x - this.x) * .12 * this.pousse, py = (lit.y + 150 - this.y) * .12 * this.pousse;
    s.setPosition(this.x + tx + px, this.y - 4 + Math.sin(this.temps * 4) * 8 + py - (1 - a) * 40 - this.haut).setDepth(this.y)
      .setScale(e * h * (this.fiche === NM.spectres.stylo ? this.face : 1), e / h).setAlpha(a * (this.voile ?? 1)).setAngle(this.kx * .02 + (this.tourne ?? 0) + (this.etourdi > 0 && !this.fiche.boss ? Math.sin(this.temps * 14) * 14 : 0));
    if (this.eclat > 0) s.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL); else s.setTint(this.resteFeu > 0 ? [0xffb070, 0xff8a70, 0xe0a0ff][this.feu - 1] : this.teinte ?? 0xffffff).setTintMode(Phaser.TintModes.MULTIPLY);
    this.ombre.setPosition(this.x, this.y + 6).setAlpha(this.absent ? 0 : a);
  }

  detruire() { this.sprite.destroy(); this.ombre.destroy(); this.etoiles?.forEach(e => e.destroy()); }
};
