/* « Choisis ton gardien ! » : un panneau par chat de la liste. Un chat ajouté à la liste apparaît ici tout seul. */
NM.scenes.Choix = class extends Phaser.Scene {
  constructor() { super('Choix'); }

  create() {
    const liste = NM.listeChats, l = NM.ecran.l, n = liste.length;
    this.rang = Math.max(0, liste.indexOf(NM.dernierChat)); this.avant = 0; this.parti = false;
    NM.ecran.ecouter(this, () => this.scene.restart());
    this.add.rectangle(0, 0, l, NM.H, 0x241850).setOrigin(0);
    NM.texte(this, l / 2, 85, 'CHOISIS TON GARDIEN !', '#ffe066', 16, 4.6);
    const large = Math.min(520, (l - 100) / n), echelle = large / 520;
    this.cartes = liste.map((cle, i) => {
      const f = NM.chats[cle], x = l / 2 + (i - (n - 1) / 2) * large, carte = this.add.container(x, 570);
      const w = large - 36, h = 830;
      const fond = this.add.graphics();
      const couleur = h => parseInt(h.slice(1), 16);
      fond.fillStyle(couleur(f.fond[0])).fillRect(-w / 2, -h / 2, w, h).fillStyle(couleur(f.fond[1]));
      for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, b = a + .2, R = 420; const bx = v => Phaser.Math.Clamp(Math.cos(v) * R, -w / 2, w / 2), by = v => Phaser.Math.Clamp(Math.sin(v) * R - 130, -h / 2, 160); fond.fillTriangle(0, -130, bx(a), by(a), bx(b), by(b)); }
      fond.fillStyle(0x140618, .45).fillEllipse(0, 168, w * .7, 40).fillStyle(0x160f36, .92).fillRect(-w / 2, 188, w, h / 2 - 188);
      const bord = this.add.graphics();
      const portrait = this.add.image(0, -115, 'portrait-' + cle).setScale(1.55 * echelle);
      carte.add([fond, bord, portrait]);
      carte.add(NM.texte(this, 0, 225, f.nom.toUpperCase(), '#ffffff', 16, 3 * echelle));
      carte.add(NM.texte(this, 0, 272, f.accroche, '#ffe066', 11, 2.2 * echelle));
      ['Vie', 'Portée', 'Vitesse'].forEach((nom, k) => {
        const y = 320 + k * 34;
        carte.add(NM.texte(this, -105 * echelle, y, nom, '#c0b0f0', 10, 2 * echelle));
        for (let j = 0; j < 5; j++) carte.add(this.add.rectangle((-10 + j * 36) * echelle, y, 28 * echelle, 18, j < f.notes[k] ? [0xff5a78, 0x6fd6ff, 0x80e060][k] : 0x2a2048));
      });
      carte.setSize(w, h).setInteractive().on('pointerdown', () => { if (this.rang === i) NM.entrees.presser('valider'); else { this.rang = i; NM.sons.jouer('valider'); this.montrer(); } });
      return { carte, bord, portrait, w, h, y: 570 };
    });
    this.aide = NM.texte(this, l / 2, NM.H - 32, '', '#b8b0e0', 11, 2.3);
    NM.entrees.vider();
    this.montrer();
  }

  montrer() {
    this.cartes.forEach((c, i) => {
      const choisi = i === this.rang;
      c.bord.clear().lineStyle(choisi ? 14 : 8, choisi ? 0xffe066 : 0x1a0c14).strokeRect(-c.w / 2, -c.h / 2, c.w, c.h);
      c.carte.setScale(choisi ? 1.03 : .96).setAlpha(choisi ? 1 : .6).setDepth(choisi ? 1 : 0);
    });
    const f = NM.chats[NM.listeChats[this.rang]];
    this.aide.setText(`Attaque spéciale : ${f.special.nom}   -   Coup ultime : ${f.ultime.nom}` + (NM.tactile ? '   -   touche encore pour jouer' : '   -   A pour jouer'));
  }

  update() {
    if (this.parti) return;
    const e = NM.entrees.lire(), sens = Math.abs(e.x) > .5 ? Math.sign(e.x) : 0, n = NM.listeChats.length;
    this.cartes[this.rang].portrait.y = -115 + Math.sin(this.time.now / 260) * 6;
    if (sens && sens !== this.avant) { this.rang = (this.rang + sens + n) % n; NM.sons.jouer('valider'); this.montrer(); }
    this.avant = sens;
    if (e.valider) {
      this.parti = true; NM.sons.jouer('valider'); NM.sons.jouer('miaou');
      NM.dernierChat = NM.listeChats[this.rang];
      this.cameras.main.flash(250, 255, 240, 200);
      this.time.delayedCall(350, () => this.scene.start('Combat', { chat: NM.dernierChat, monde: 0, piece: 0 }));
    } else if (e.esquive) this.scene.start('Accueil');
  }
};
