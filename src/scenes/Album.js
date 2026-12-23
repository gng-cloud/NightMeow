/* La fin du jeu : un album de photos du dormeur avec ses trois chats, dont les pages tournent ; puis il se referme.
   A, ou un contact, tourne la page sans attendre. */
NM.scenes.Album = class extends Phaser.Scene {
  constructor() { super('Album'); }

  init(donnees) { this.donnees = donnees; }

  /* Une photo : un fond, le dormeur, les trois chats, une légende. Rend un conteneur centré sur (0, 0), de 600 x 640. */
  photo(genre, legende, angle) {
    const c = this.add.container(0, 0).setAngle(angle), g = this.add.graphics();
    g.fillStyle(0x140618, .3).fillRect(-286, -306, 600, 640).fillStyle(0xfffdf6).fillRect(-300, -320, 600, 640);
    c.add(g);
    if (genre === 'aube') c.add(this.add.image(0, -50, 'aube').setCrop(56, 0, 368, 270).setScale(1.5));
    else {
      const [mur, sol] = { diplome: [0x7ab4e0, 0xf4d8a0], sourire: [0xf090a8, 0xf8d8c0], cave: [0x6a5a78, 0x8a7a80], jardin: [0x7ec8f4, 0x78c850], grenier: [0xe8b880, 0xb88450] }[genre];
      g.fillStyle(mur).fillRect(-276, -296, 552, 500).fillStyle(sol).fillRect(-276, 90, 552, 114).fillStyle(0xffffff, .18);
      for (let i = 0; i < 9; i++) g.fillCircle(-240 + (i * 173) % 490, -260 + (i * 97) % 300, 10 + (i % 3) * 8);
      const humain = this.add.image(0, -36, genre).setScale(1.25);
      c.add(humain);
      NM.listeChats.forEach((chat, i) => c.add(this.add.image([-182, 4, 184][i], [118, 150, 118][i], 'portrait-' + chat).setScale(.56)));
    }
    const t = NM.texte(this, 0, 262, legende, '#3a1c50', 12, 1).setStroke('#fffdf6', 0).setShadow();
    t.setScale(Math.min(2.6, 540 / t.width));
    /* un bout de ruban adhésif */
    c.add([t, this.add.rectangle(0, -322, 160, 40, 0xffe8a0, .85).setAngle(-4)]);
    return c;
  }

  /* Une page : le papier et sa photo, accrochée à la reliure (x = 0). `cote` : -1 à gauche, 1 à droite */
  page(cote, photo) {
    const c = this.add.container(this.m, 540).setDepth(2), g = this.add.graphics();
    g.fillStyle(0xf0e2c0).fillRect(cote < 0 ? -710 : 0, -420, 710, 840).lineStyle(4, 0xc8b088).strokeRect(cote < 0 ? -690 : 20, -400, 670, 800);
    g.fillStyle(0x8a6840, .25).fillRect(cote < 0 ? -26 : 0, -420, 26, 840);
    c.add([g, photo.setPosition(cote * 355, 0)]);
    return c;
  }

  create() {
    const l = NM.ecran.l, m = this.m = l / 2;
    this.cameras.main.setSize(l, NM.H);
    NM.ecran.ecouter(this, () => this.scene.restart(this.donnees));
    const D = NM.scenes.Diplome.prototype;
    for (const [cle, f] of [['diplome', 'dessinerDiplome'], ['sourire', 'dessinerSourire'], ['cave', 'dessinerCave'], ['jardin', 'dessinerJardin'], ['grenier', 'dessinerGrenier']])
      if (!this.textures.exists(cle)) this.textures.addCanvas(cle, D[f]());
    if (!this.textures.exists('aube')) this.textures.addCanvas('aube', NM.scenes.Aube.prototype.peindre());
    this.add.rectangle(0, 0, l, NM.H, 0x3a2050).setOrigin(0);
    /* La couverture ouverte, sous les pages ; tout rétrécit sur un écran étroit */
    this.cameras.main.setZoom(Math.min(1, l / 1500));
    this.couverture = this.add.rectangle(m, 540, 1470, 890, 0x7a2838).setStrokeStyle(12, 0x3a1020);
    this.doubles = [
      [['diplome', 'Le grand jour du diplôme', -3], ['sourire', 'Même pas peur du dentiste', 2]],
      [['cave', 'La cave enfin rangée', 2], ['jardin', 'Nos premières carottes', -2]],
      [['grenier', 'Plus un grain de poussière', -2], ['aube', 'La plus belle des nuits', 3]],
    ];
    this.rang = 0; this.tourne = false; this.fermee = false; this.parti = false; this.t = 0;
    this.gauche = this.page(-1, this.photo(...this.doubles[0][0]));
    this.droite = this.page(1, this.photo(...this.doubles[0][1]));
    NM.texte(this, m, 45, 'NOTRE ALBUM', '#ffe066', 16, 3.6);
    this.invite = NM.texte(this, m, 1040 - (NM.ecran.bas || 0), NM.tactile ? "Touche l'écran pour tourner la page" : 'A pour tourner la page', '#ffe066', 11, 2.2);
    this.add.particles(m, 540, 'etincelle', { x: { min: -l / 2, max: l / 2 }, y: { min: -540, max: 540 }, lifespan: 2000, frequency: 120, scale: { start: 2.6, end: 0 }, tint: [0xfffadc, 0xffe066, 0xff90e0] }).setDepth(5);
    this.cameras.main.fadeIn(800, 255, 250, 230);
    /* En attendant que la musique de fin soit choisie (propositions/) */
    NM.sons.musique('examen');
    this.input.on('pointerdown', () => NM.entrees.presser('valider'));
    NM.entrees.vider();
  }

  /* La page de droite se soulève et retombe à gauche, avec la suite */
  tourner() {
    if (this.rang + 1 >= this.doubles.length) return this.fermer();
    this.tourne = true; NM.sons.jouer('paille');
    const [a, b] = this.doubles[++this.rang], vieille = this.droite, ancienne = this.gauche;
    this.droite = this.page(1, this.photo(...b)).setDepth(1);
    vieille.setDepth(3);
    this.tweens.add({
      targets: vieille, scaleX: 0, duration: 380, ease: 'Quad.easeIn',
      onComplete: () => {
        vieille.destroy();
        this.gauche = this.page(-1, this.photo(...a)).setDepth(3).setScale(0, 1);
        this.tweens.add({ targets: this.gauche, scaleX: 1, duration: 380, ease: 'Quad.easeOut', onComplete: () => { ancienne.destroy(); this.gauche.setDepth(2); this.droite.setDepth(2); this.tourne = false; this.t = 0; } });
      },
    });
  }

  /* Les pages se rabattent, la couverture se ferme sur le dernier mot */
  fermer() {
    this.fermee = true; this.tourne = true; this.invite.setVisible(false); NM.sons.jouer('boum');
    const m = this.m;
    this.tweens.add({ targets: [this.gauche, this.droite], scaleX: 0, duration: 600, ease: 'Quad.easeIn' });
    this.tweens.add({
      targets: this.couverture, scaleX: .5, duration: 700, delay: 200, ease: 'Quad.easeInOut',
      onComplete: () => {
        const or = this.add.rectangle(m, 540, 660, 810).setStrokeStyle(8, 0xe8c038).setDepth(3).setAlpha(0);
        const patte = this.add.graphics({ x: m, y: 320 }).setDepth(3).setAlpha(0).fillStyle(0xe8c038).fillEllipse(0, 30, 120, 96);
        for (const [x, y] of [[-72, -30], [-26, -62], [26, -62], [72, -30]]) patte.fillEllipse(x, y, 40, 50);
        const mot = NM.texte(this, m, 600, 'Les matous\nreviendront\nbientôt', '#ffe066', 16, 1).setDepth(3).setAlpha(0);
        mot.setScale(Math.min(5, 560 / mot.width));
        this.tweens.add({ targets: [or, patte, mot], alpha: 1, duration: 900 });
        NM.sons.jouer('miaou');
        this.time.delayedCall(2500, () => {
          this.tourne = false; this.t = 0;
          this.invite.setText(NM.tactile ? "Touche l'écran pour continuer" : 'A pour continuer').setVisible(true);
        });
      },
    });
  }

  update(_, ms) {
    const e = NM.entrees.lire();
    if (this.parti || this.tourne) return;
    this.t += ms / 1000;
    if (this.fermee) {
      if (!e.valider) return;
      this.parti = true; NM.sons.jouer('valider'); NM.sons.musique(null);
      const { choix, bilan } = this.donnees;
      if (bilan && NM.score.qualifie(bilan.score)) this.scene.start('Classement', { choix, bilan, suite: 'choix' });
      else this.scene.start('Choix');
      return;
    }
    if ((e.valider && this.t > .6) || this.t > 4.8) this.tourner();
  }
};
