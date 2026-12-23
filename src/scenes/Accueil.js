/* Écran de départ provisoire : logo et « Appuie sur A ». L'intro animée et le choix du chat viendront ici. */
NM.scenes.Accueil = class extends Phaser.Scene {
  constructor() { super('Accueil'); }
  create() {
    NM.poserDecor(this, 'chambre');
    this.add.rectangle(0, 0, NM.L, NM.H, 0x07041a, .72).setOrigin(0).setDepth(NM.PROF.ecran);
    /* Sur un écran large, la caméra se rapproche pour que la chambre le remplisse ; logo et textes gardent leur taille. */
    const z = NM.ecran.l / NM.L > 1 ? NM.ecran.l / NM.L : 1, haut = y => NM.H / 2 + (y - NM.H / 2) / z;
    this.cameras.main.setSize(NM.ecran.l, NM.H).setZoom(z).centerOn(NM.L / 2, NM.H / 2);
    NM.ecran.ecouter(this, () => this.scene.restart());
    const logo = this.add.image(NM.L / 2, haut(400), 'logo').setScale(.62 / z).setDepth(NM.PROF.ecran + 1);
    this.tweens.add({ targets: logo, y: haut(414), duration: 1800, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    const t = NM.texte(this, NM.L / 2, haut(830), NM.tactile ? "Touche l'écran" : 'Appuie sur A', '#ffe066', 14, 4 / z).setDepth(NM.PROF.ecran + 1);
    this.tweens.add({ targets: t, alpha: .25, duration: 700, yoyo: true, repeat: -1 });
    if (!NM.tactile) NM.texte(this, NM.L / 2, 950, 'Manette : stick, A baffe, X saut écrasant, B dash, Y Méga Baffe\nClavier : flèches ou ZQSD, Espace baffe, Maj saut écrasant, E dash, R Méga Baffe, M son', '#b8b0e0', 11, 2.4).setDepth(NM.PROF.ecran + 1);
    if (!NM.tactile) this.aideSon = NM.texte(this, NM.L / 2, 1035, 'Clique une fois dans la page pour avoir le son', '#6fe6ff', 11, 2.4).setDepth(NM.PROF.ecran + 1);
    NM.texte(this, 20, NM.H - 14, `Version ${NM.version}`, '#8a84b8', 7, 2).setOrigin(0, 1).setDepth(NM.PROF.ecran + 1);
    /* Mention demandée par la licence de la base de voix utilisée pour « Méga baffe ! » */
    NM.texte(this, NM.L - 20, NM.H - 14, 'Voix : Chatterbox, d\'après CREMA-D (licence ODbL)', '#8a84b8', 7, 2).setOrigin(1, 1).setDepth(NM.PROF.ecran + 1);
    NM.entrees.vider();
    this.input.on('pointerdown', () => NM.entrees.presser('valider'));
  }
  update() {
    this.aideSon?.setText(NM.sons.muet ? 'Son coupé : appuie sur M pour le remettre' : 'Clique une fois dans la page pour avoir le son').setVisible(NM.sons.bloque || NM.sons.muet);
    if (!NM.entrees.lire().valider) return;
    NM.sons.jouer('valider');
    this.scene.start('Combat', { chat: 'bouboule', monde: 0, piece: 0 });
  }
};
