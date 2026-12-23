/* L'écran titre : le logo s'écrase dans un éclair, les gardiens montent dessous, puis « Appuie sur A ». */
NM.scenes.Accueil = class extends Phaser.Scene {
  constructor() { super('Accueil'); }

  create() {
    const l = NM.ecran.l, m = l / 2, P = 10;
    this.cameras.main.setSize(l, NM.H);
    NM.ecran.ecouter(this, () => this.scene.restart());
    this.add.rectangle(0, 0, l, NM.H, 0x1e1246).setOrigin(0);
    const rayons = this.add.graphics({ x: m, y: 400 });
    rayons.fillStyle(0x301e68);
    for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10; rayons.fillTriangle(0, 0, 2200 * Math.cos(a), 2200 * Math.sin(a), 2200 * Math.cos(a + .15), 2200 * Math.sin(a + .15)); }
    this.tweens.add({ targets: rayons, angle: 360, duration: 60000, repeat: -1 });

    const logo = this.add.image(m, 380, 'logo').setScale(2.6).setDepth(P).setAlpha(0);
    this.tweens.add({ targets: logo, alpha: 1, duration: 120 });
    this.tweens.add({
      targets: logo, scale: .62, duration: 280, ease: 'Quad.easeIn',
      onComplete: () => {
        this.cameras.main.flash(260, 255, 245, 225); this.cameras.main.shake(420, .018); NM.sons.jouer('ultime_choc'); NM.sons.jouer('voix_titre');
        this.add.particles(m, 380, 'etincelle', { speed: { min: 260, max: 1300 }, lifespan: { min: 500, max: 1300 }, scale: { start: 4, end: .5 }, gravityY: 900, tint: [0xfffadc, 0xffc846, 0xff6e28, 0xa08cff], emitting: false }).setDepth(P + 2).explode(130);
        this.tweens.add({ targets: logo, y: 394, duration: 1800, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
      },
    });
    const n = NM.listeChats.length;
    NM.listeChats.forEach((cle, i) => {
      const c = this.add.image(m + (i - (n - 1) / 2) * Math.min(560, l / n), 1400, 'portrait-' + cle).setScale(.78).setDepth(P - 1);
      this.tweens.add({ targets: c, y: 915, delay: 700 + i * 90, duration: 380, ease: 'Back.easeOut' });
    });
    const t = NM.texte(this, m, 750, NM.tactile ? "Touche l'écran" : 'Appuie sur A', '#ffe066', 14, 4).setDepth(P + 1).setVisible(false);
    this.time.delayedCall(900, () => { t.setVisible(true); this.tweens.add({ targets: t, alpha: .25, duration: 600, yoyo: true, repeat: -1 }); });
    if (!NM.tactile) this.aideSon = NM.texte(this, m, 40, '', '#6fe6ff', 10, 2.2).setDepth(P + 1);
    NM.texte(this, 20, NM.H - 14, `Version ${NM.version}`, '#8a84b8', 7, 2).setOrigin(0, 1).setDepth(P + 1);
    /* Mention demandée par la licence de la base de voix utilisée pour « Méga baffe ! » */
    NM.texte(this, l - 20, NM.H - 14, 'Voix : Chatterbox, d\'après CREMA-D (licence ODbL)', '#8a84b8', 7, 2).setOrigin(1, 1).setDepth(P + 1);
    if (NM.score.record()) NM.texte(this, l - 30, 40, `Record : ${NM.score.ecrire(NM.score.record())}`, '#ffe066', 10, 2.2).setOrigin(1, .5).setDepth(P + 1);
    this.attente = .4;
    NM.entrees.vider();
    NM.sons.musique('examen');
    this.input.on('pointerdown', () => NM.entrees.presser('valider'));
  }

  update(_, ms) {
    this.aideSon?.setText(NM.sons.muet ? 'Son coupé : appuie sur M pour le remettre' : 'Clique une fois dans la page pour avoir le son').setVisible(NM.sons.bloque || NM.sons.muet);
    const e = NM.entrees.lire();
    /* Évite qu'un appui fait pour passer l'intro saute aussi le titre */
    if ((this.attente -= ms / 1000) > 0 || !e.valider) return;
    NM.sons.jouer('valider');
    this.scene.start('Choix');
  }
};
