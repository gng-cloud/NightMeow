/* Entre deux salles : trois améliorations au hasard, le joueur en prend une. */
NM.scenes.Amelioration = class extends Phaser.Scene {
  constructor() { super('Amelioration'); }

  init(suite) { this.suite = suite; }

  create() {
    const l = NM.ecran.l, p = this.suite.etat, chat = NM.chats[this.suite.chat];
    this.choix ??= null;
    if (!this.suite.offre) this.suite.offre = Phaser.Utils.Array.Shuffle(NM.ameliorations.filter(a => a.possible(p, chat) && (a.icone !== 'amelio-quies' || NM.listeMondes[this.suite.monde].dormeur !== false))).slice(0, 3);
    NM.ecran.ecouter(this, () => this.scene.restart(this.suite));
    this.add.rectangle(0, 0, l, NM.H, 0x1a1238).setOrigin(0);
    NM.texte(this, l / 2, 150, 'SALLE NETTOYÉE !', '#ffe066', 16, 5);
    NM.texte(this, l / 2, 250, 'Choisis une amélioration', '#b8b0e0', 11, 3);
    const offre = this.suite.offre, large = Math.min(460, (l - 120) / offre.length), e = large / 460;
    this.rang = 0; this.avant = 0; this.parti = false; this.attente = .5;
    this.cartes = offre.map((a, i) => {
      const x = l / 2 + (i - (offre.length - 1) / 2) * large, c = this.add.container(x, 610), w = large - 40, h = 540;
      const fond = this.add.graphics();
      c.add([fond, this.add.image(0, -120, a.icone).setScale(7 * e)]);
      c.add(NM.texte(this, 0, 50, a.nom, '#ffffff', 14, 2.8 * e));
      c.add(NM.texte(this, 0, 150, a.texte, '#c0b0f0', 10, 2.3 * e));
      c.setSize(w, h).setInteractive().on('pointerdown', () => { if (this.rang === i) NM.entrees.presser('valider'); else { this.rang = i; NM.sons.jouer('valider'); this.montrer(); } });
      return { c, fond, w, h };
    });
    NM.texte(this, l / 2, NM.H - 60, NM.tactile ? 'Touche une carte, puis touche-la encore' : 'Gauche ou droite, puis A', '#8a84b8', 10, 2.4);
    NM.entrees.vider();
    this.montrer();
  }

  montrer() {
    this.cartes.forEach(({ c, fond, w, h }, i) => {
      const choisi = i === this.rang;
      fond.clear().fillStyle(choisi ? 0x3a2a6a : 0x241850).fillRect(-w / 2, -h / 2, w, h).lineStyle(choisi ? 12 : 6, choisi ? 0xffe066 : 0x0c0620).strokeRect(-w / 2, -h / 2, w, h);
      c.setScale(choisi ? 1.04 : .96).setAlpha(choisi ? 1 : .7);
    });
  }

  update(_, ms) {
    if (this.parti) return;
    const e = NM.entrees.lire(), sens = Math.abs(e.x) > .5 ? Math.sign(e.x) : 0, n = this.cartes.length;
    this.attente -= ms / 1000;
    if (sens && sens !== this.avant) { this.rang = (this.rang + sens + n) % n; NM.sons.jouer('valider'); this.montrer(); }
    this.avant = sens;
    /* Un court délai évite de choisir sans le vouloir avec le bouton qui servait à attaquer */
    if (!e.valider || this.attente > 0) return;
    this.parti = true; NM.sons.jouer('bonus');
    const { offre, etat, ...choix } = this.suite, chat = NM.chats[choix.chat];
    offre[this.rang].appliquer(etat, chat);
    this.cameras.main.flash(250, 255, 240, 200);
    this.time.delayedCall(350, () => this.scene.start('Combat', { ...choix, etat }));
  }
};
