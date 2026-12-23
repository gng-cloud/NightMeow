/* Tout ce qui fait sentir les coups : griffures, étoile, onde, étincelles, papiers, chiffres, mots, secousses. */
NM.Effets = class {
  constructor(scene) {
    this.scene = scene;
    const P = NM.PROF;
    this.etincelles = scene.add.particles(0, 0, 'etincelle', { speed: { min: 180, max: 760 }, lifespan: { min: 200, max: 620 }, scale: { start: 2.6, end: .4 }, gravityY: 900, tint: [0xfffadc, 0xffc846, 0xff6e28], emitting: false }).setDepth(P.effets + 2);
    this.flammes = [1, 2, 3].map(n => scene.add.particles(0, 0, 'flamme' + n, { speed: { min: 20, max: 130 }, lifespan: { min: 260, max: 520 }, scale: { start: 2.4 + n * .3, end: .3 }, gravityY: -520, emitting: false }).setDepth(P.effets + 1));
    this.papiers = scene.add.particles(0, 0, 'papier', { speed: { min: 120, max: 520 }, lifespan: { min: 500, max: 950 }, scale: { start: 2.8, end: 1.4 }, rotate: { min: 0, max: 720 }, gravityY: 700, alpha: { start: 1, end: 0, ease: 'Cubic.easeIn' }, emitting: false }).setDepth(P.effets + 1);
    this.ames = scene.add.particles(0, 0, 'etincelle', { speed: { min: 30, max: 190 }, lifespan: { min: 500, max: 1000 }, scale: { start: 4, end: 0 }, gravityY: -260, tint: [0xb0f2c8, 0x74d4b0, 0xaaa0ff], emitting: false }).setDepth(P.effets);
    this.gouttes = scene.add.particles(0, 0, 'etincelle', { speed: { min: 60, max: 300 }, lifespan: 350, scale: { start: 3, end: .5 }, gravityY: 900, tint: [0xe0303c, 0x94182e], emitting: false }).setDepth(P.effets);
    this.nuage = scene.add.particles(0, 0, 'fumee', { speed: { min: 160, max: 620 }, lifespan: { min: 350, max: 800 }, scale: { start: 2.6, end: 5 }, alpha: { start: .75, end: 0 }, tint: [0xc8a890, 0x9a7a86, 0x7a5f80], emitting: false }).setDepth(P.effetsSol + 1);
    this.eclats = scene.add.particles(0, 0, 'latte', { speedX: { min: -620, max: 620 }, speedY: { min: -1050, max: -350 }, lifespan: { min: 600, max: 1100 }, scale: { min: 1.6, max: 3 }, rotate: { min: 0, max: 900 }, gravityY: 2100, alpha: { start: 1, end: 0, ease: 'Expo.easeIn' }, emitting: false }).setDepth(P.effets + 1);
    this.poussiere = scene.add.particles(0, 0, 'etincelle', { x: { min: 100, max: 1820 }, y: { min: 250, max: 980 }, speedX: { min: -14, max: 14 }, speedY: { min: -16, max: -4 }, lifespan: 6000, frequency: 260, scale: 1, alpha: { values: [0, .45, 0] }, tint: [0xffd9a0, 0xb8b0ff] }).setDepth(P.effets - 1);
  }

  ephemere(image, props, duree, ease = 'Quad.easeOut') { this.scene.tweens.add({ targets: image, ...props, duration: duree, ease, onComplete: () => image.destroy() }); return image; }

  halo(x, y, couleur, taille, duree, alpha = .8) {
    this.ephemere(this.scene.add.image(x, y, 'halo').setTint(couleur).setScale(taille).setAlpha(alpha).setBlendMode('ADD').setDepth(NM.PROF.effets - 1), { alpha: 0 }, duree);
  }

  /* force : taille du coup, portée comprise. feu : niveau de Griffes de feu, qui grossit, colore et enflamme la griffure. */
  griffure(chat, force, inverse, feu = 0) {
    const a = chat.angle, d = 38 * force, x = chat.x + Math.cos(a) * d, y = chat.y - 52 + Math.sin(a) * d, taille = force * (1 + .02 * feu);
    const couleur = [0xfff0d8, 0xff8c30, 0xff3818, 0xc050ff][feu], image = n => `griffure${feu}-${n}`;
    const g = this.scene.add.image(x, y, image(0)).setOrigin(.25, .5).setRotation(a).setFlipY(inverse).setScale(2.5 * taille).setDepth(NM.PROF.effets);
    let n = 0;
    this.scene.time.addEvent({ delay: 38 + 8 * feu, repeat: 4, callback: () => ++n < 5 ? g.setTexture(image(n)) : g.destroy() });
    this.halo(x + Math.cos(a) * 60, y + Math.sin(a) * 60, couleur, (2 + .6 * feu) * force, 200 + 60 * feu, .4 + .15 * feu);
    if (feu) for (let i = -2; i <= 2; i++) this.flammes[feu - 1].explode(feu, chat.x + Math.cos(a + i * .35) * 95 * taille, chat.y - 52 + Math.sin(a + i * .35) * 95 * taille);
  }

  /* Un spectre qui brûle : des flammes montent de tout son corps */
  bruler(s, feu) { this.flammes[feu - 1].emitParticleAt(s.x + Phaser.Math.Between(-s.rayon, s.rayon) * .8, s.y - Phaser.Math.Between(0, 95), 1); }

  /* Une grosse flamme dressée au sol, haute de `hauteur` pixels : elle jaillit, vacille et s'éteint */
  grandeFlamme(x, y, hauteur, duree, delai = 0) {
    const f = this.scene.add.image(x, y, 'flamme2').setOrigin(.5, .85).setDepth(y + 1).setVisible(false), e = hauteur / f.height;
    f.setScale(e * .3);
    this.scene.tweens.add({ targets: f, scaleX: e * .8, scaleY: e, delay: delai, duration: 140, ease: 'Back.easeOut', onStart: () => f.setVisible(true),
      onComplete: () => this.scene.tweens.add({ targets: f, scaleY: e * .72, duration: 90, yoyo: true, repeat: -1 }) });
    this.scene.tweens.add({ targets: f, alpha: 0, delay: delai + duree - 250, duration: 250, onComplete: () => { this.scene.tweens.killTweensOf(f); f.destroy(); } });
  }

  impact(x, y, force) {
    this.ephemere(this.scene.add.image(x, y, 'etoile').setScale(1.4 * force).setAngle(Math.random() * 90).setDepth(NM.PROF.effets + 3), { scale: 3.4 * force, alpha: 0 }, 150);
    this.etincelles.explode(Math.round(14 * force), x, y); this.papiers.explode(Math.round(4 * force), x, y);
  }

  onde(x, y, force) { this.ephemere(this.scene.add.image(x, y, 'onde').setScale(.5).setDepth(NM.PROF.effetsSol), { scale: 2.1 * force, alpha: 0 }, 380); }

  /* Une pelote qui tombe du plafond explose : boule de feu, onde de la taille du souffle, fumée et brins de laine */
  explosion(x, y, portee) {
    const s = this.scene, P = NM.PROF, f = portee / 120;
    this.halo(x, y - 40, 0xff7020, 3.4 * f, 420, 1); this.halo(x, y - 40, 0xffe8a0, 1.8 * f, 200, 1);
    this.ephemere(s.add.image(x, y - 40, 'etoile').setScale(2 * f).setAngle(Math.random() * 90).setDepth(P.effets + 3), { scale: 6.5 * f, alpha: 0 }, 260);
    this.ephemere(s.add.image(x, y, 'onde').setScale(.6).setTint(0xffa040).setDepth(P.effetsSol), { scale: portee / 55, alpha: 0 }, 420, 'Cubic.easeOut');
    this.flammes[1].explode(Math.round(12 * f), x, y - 30); this.etincelles.explode(Math.round(16 * f), x, y - 30); this.nuage.explode(Math.round(5 * f), x, y - 10);
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * 6.283 + Math.random(), d = portee * (.6 + Math.random() * .5);
      this.ephemere(s.add.image(x, y - 40, 'sidonie-pelote').setScale(1.5 * f).setDepth(P.effets + 2), { x: x + Math.cos(a) * d, y: y - 40 + Math.sin(a) * d * .6, angle: 360, scale: .3, alpha: 0 }, 380);
    }
  }

  poudre(x, y, n) { this.nuage.explode(n, x, y); }

  /* Cercle rouge au sol qui prévient d'un coup à venir */
  menace(x, y, portee, duree) {
    const c = this.scene.add.ellipse(x, y, portee * 2, portee * 1.5, 0xff3050, .22).setStrokeStyle(6, 0xff5a78, .8).setDepth(NM.PROF.effetsSol).setScale(.15);
    this.ephemere(c, { scale: 1 }, duree, 'Quad.easeOut');
  }

  trainee(s, couleur = 0xffb050) { this.ephemere(this.scene.add.image(s.x, s.y, s.texture.key).setOrigin(s.originX, s.originY).setFlipX(s.flipX).setScale(s.scaleX, s.scaleY).setAlpha(.5).setTint(couleur).setTintMode(Phaser.TintModes.FILL).setDepth(s.depth - 1), { alpha: 0 }, 220); }

  /* Atterrissage du saut écrasant */
  cataclysme(x, y, portee) {
    const s = this.scene, sol = NM.PROF.effetsSol;
    const f = s.add.image(x, y, 'fissures').setScale(1.2).setDepth(sol - 1);
    s.tweens.chain({ targets: f, tweens: [{ scale: portee / 95, duration: 90, ease: 'Expo.easeOut' }, { alpha: 0, delay: 1700, duration: 900 }], onComplete: () => f.destroy() });
    this.halo(x, y, 0xff6a20, 5, 1100, .9);
    for (let i = 0; i < 3; i++) s.time.delayedCall(i * 85, () => this.ephemere(s.add.image(x, y, 'onde').setScale(.6).setDepth(sol), { scale: portee / 60 * (1 - i * .18), alpha: 0 }, 460, 'Cubic.easeOut'));
    this.ephemere(s.add.image(x, y - 30, 'etoile').setScale(3).setDepth(NM.PROF.effets), { scale: 11, alpha: 0, angle: 25 }, 190);
    this.nuage.explode(46, x, y); this.eclats.explode(24, x, y - 10); this.etincelles.explode(50, x, y - 30); this.papiers.explode(16, x, y - 30);
    this.ephemere(s.add.rectangle(0, 0, NM.L, NM.H, 0xffecc8, .38).setOrigin(0).setDepth(NM.PROF.ecran), { alpha: 0 }, 200); s.cameras.main.shake(480, .013, true);
  }

  degats(x, y, n, gros) {
    const t = NM.texte(this.scene, x + Phaser.Math.Between(-14, 14), y, String(n), gros ? '#ffe066' : '#ffffff', 11, gros ? 3.6 : 2.6).setDepth(NM.PROF.textes);
    this.ephemere(t, { y: y - 90, alpha: 0 }, 750, 'Cubic.easeOut');
  }

  mot(x, y, texte, force) {
    const t = NM.texte(this.scene, x, y, texte, force > 2 ? '#ff783c' : '#ffe066', 15, 1).setAngle(-7).setDepth(NM.PROF.textes + 1), e = 2.4 + force * .8;
    this.scene.tweens.chain({ targets: t, tweens: [{ scale: e * 1.25, duration: 90 }, { scale: e, duration: 80 }, { y: y - 50, alpha: 0, delay: 300, duration: 260 }], onComplete: () => t.destroy() });
  }

  bulle(s, texte) { this.ephemere(NM.texte(this.scene, s.x, s.y - 190, texte, '#6fe6ff', 11, 2.4).setDepth(NM.PROF.textes), { y: s.y - 225, alpha: 0 }, 800, 'Quad.easeIn'); }

  ramasser(c, f) {
    const hex = '#' + f.couleur.toString(16).padStart(6, '0');
    const t = NM.texte(this.scene, c.x, c.y - 170, f.annonce, hex, 15, 1).setDepth(NM.PROF.textes + 1);
    this.scene.tweens.chain({ targets: t, tweens: [{ scale: 4.6, duration: 110 }, { scale: 3.7, duration: 90 }, { y: c.y - 250, alpha: 0, delay: 750, duration: 300 }], onComplete: () => t.destroy() });
    this.halo(c.x, c.y - 45, f.couleur, 6, 650, 1); this.onde(c.x, c.y, 1.6); this.etincelles.explode(36, c.x, c.y - 50); c.tasser(.65, 1.45); c.eclat = .12;
  }

  /* Début d'une vague : la pièce tremble et rougit un instant */
  debutVague() {
    const s = this.scene;
    s.cameras.main.shake(260, .006);
    this.ephemere(s.add.rectangle(0, 0, NM.L, NM.H, 0xff2850, .22).setOrigin(0).setDepth(NM.PROF.ecran - 1), { alpha: 0 }, 600);
  }

  /* Impact de la Méga Baffe : éclair blanc, ondes qui traversent la pièce, sol fendu de partout, débris et secousses */
  megaImpact(x, y) {
    const s = this.scene, P = NM.PROF;
    this.cataclysme(x, y, 850);
    this.ephemere(s.add.rectangle(0, 0, NM.L, NM.H, 0xffffff, .85).setOrigin(0).setDepth(P.ecran), { alpha: 0 }, 420, 'Quad.easeIn');
    for (let i = 0; i < 5; i++) s.time.delayedCall(i * 110, () => {
      this.ephemere(s.add.image(x, y, 'onde').setScale(1).setDepth(P.effets - 3).setTint(i % 2 ? 0xffffff : 0xffc040), { scale: 24 - i * 2, alpha: 0 }, 620, 'Cubic.easeOut');
    });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * 6.283 + .3, fx = x + Math.cos(a) * 520, fy = y + Math.sin(a) * 260;
      s.time.delayedCall(70 + i * 30, () => {
        const f = s.add.image(fx, fy, 'fissures').setScale(2.6).setAngle(Math.random() * 360).setDepth(P.effetsSol - 1);
        s.tweens.add({ targets: f, alpha: 0, delay: 1600, duration: 900, onComplete: () => f.destroy() });
        this.halo(fx, fy - 40, 0xff7020, 4, 500, .9); this.nuage.explode(9, fx, fy); this.eclats.explode(6, fx, fy); this.papiers.explode(5, fx, fy - 30);
        this.etincelles.explode(14, fx, fy - 30);
      });
    }
    for (let i = -2; i <= 2; i++) this.ephemere(s.add.image(x + i * 230, y - 40 - Math.abs(i) * 60, 'etoile').setScale(2).setDepth(P.effets + 3), { scale: 9, alpha: 0, angle: 40 * i }, 380);
    s.cameras.main.shake(900, .03, true);
    s.tweens.add({ targets: s.cameras.main, zoom: { from: s.cameras.main.zoom * 1.07, to: s.cameras.main.zoom }, duration: 450, ease: 'Cubic.easeOut' });
    const t = NM.texte(s, x, y - 260, 'BOUM !!', '#ffe066', 15, 1).setAngle(-8).setDepth(P.textes + 2);
    s.tweens.chain({ targets: t, tweens: [{ scale: 11, duration: 130, ease: 'Back.easeOut' }, { scale: 9, duration: 110 }, { alpha: 0, delay: 650, duration: 300 }], onComplete: () => t.destroy() });
  }

  dissiper(s) {
    this.ames.explode(26, s.x, s.y - 60); this.papiers.explode(9, s.x, s.y - 60); this.halo(s.x, s.y - 60, s.fiche.lueur, 2.6, 380);
    const i = this.scene.add.image(s.sprite.x, s.sprite.y, s.sprite.texture.key).setOrigin(.5, .9).setScale(s.sprite.scaleX, s.sprite.scaleY).setDepth(s.y).setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
    this.ephemere(i, { alpha: 0, scaleX: s.sprite.scaleX * .3, scaleY: s.sprite.scaleY * 1.6, y: i.y - 60 }, 280);
  }

  apparaitre(s) { this.ames.explode(14, s.x, s.y - 40); this.halo(s.x, s.y - 50, s.fiche.lueur, 2.4, 700, .7); }
  eclabousser(x, y) { this.gouttes.explode(9, x, y); }
  secouer(force) { if (force > 2) return; this.scene.cameras.main.shake(90 + 90 * force, .0028 * force); }
};
