/* « Choisis ton gardien ! » : un panneau par chat de la liste. Un chat ajouté à la liste apparaît ici tout seul. */
NM.scenes.Choix = class extends Phaser.Scene {
  constructor() { super('Choix'); }

  create() {
    const liste = NM.listeChats, l = NM.ecran.l, n = liste.length;
    this.rang = Math.max(0, liste.indexOf(NM.dernierChat)); this.avant = 0; this.parti = false;
    NM.ecran.ecouter(this, () => this.scene.restart());
    this.add.rectangle(0, 0, l, NM.H, 0x241850).setOrigin(0);
    NM.texte(this, l / 2, 85, 'CHOISIS TON GARDIEN !', '#ffe066', 16, 4.6);
    if (NM.essai) NM.texte(this, l / 2, 145, 'ESSAI DU NIVEAU ' + (NM.essai.monde + 1), '#6fe6ff', 11, 2.4);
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
      carte.add(NM.texte(this, 0, 221, f.nom.toUpperCase(), '#ffffff', 16, 3 * echelle));
      carte.add(NM.texte(this, 0, 260, f.race, '#6fe6ff', 11, 2 * echelle));
      carte.add(NM.texte(this, 0, 294, f.accroche, '#ffe066', 11, 2.2 * echelle));
      ['Vie', 'Portée', 'Vitesse'].forEach((nom, k) => {
        const y = 332 + k * 32;
        carte.add(NM.texte(this, -105 * echelle, y, nom, '#c0b0f0', 10, 2 * echelle));
        for (let j = 0; j < 5; j++) carte.add(this.add.rectangle((-10 + j * 36) * echelle, y, 28 * echelle, 18, j < f.notes[k] ? [0xff5a78, 0x6fd6ff, 0x80e060][k] : 0x2a2048));
      });
      carte.setSize(w, h).setInteractive().on('pointerdown', () => { if (this.niveaux) return; if (this.rang === i) NM.entrees.presser('valider'); else { this.rang = i; NM.sons.jouer('valider'); this.montrer(); } });
      return { carte, bord, portrait, w, h, y: 570 };
    });
    this.aide = NM.texte(this, l / 2, NM.H - 32, '', '#b8b0e0', 11, 2.3);
    this.niveaux = null;
    let memoire = 1; try { memoire = Number(localStorage.getItem('nightmeow-difficulte') ?? 1); } catch {}
    this.difficulte = NM.difficultes[memoire] ? memoire : 1;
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

  /* Après le chat, la difficulté */
  proposerDifficulte() {
    const l = NM.ecran.l, voile = this.add.rectangle(0, 0, l, NM.H, 0x07041a, .86).setOrigin(0).setInteractive().setDepth(5);
    const titre = NM.texte(this, l / 2, 330, 'QUELLE NUIT ?', '#ffe066', 16, 4.4).setDepth(6);
    const large = Math.min(470, (l - 100) / 3);
    const boutons = NM.difficultes.map((d, i) => {
      const x = l / 2 + (i - 1) * large, fond = this.add.rectangle(x, 570, large - 30, 220, 0x241850).setDepth(6).setInteractive();
      fond.on('pointerdown', () => { if (this.difficulte === i) NM.entrees.presser('valider'); else { this.difficulte = i; NM.sons.jouer('valider'); this.montrerDifficulte(); } });
      return { fond, nom: NM.texte(this, x, 540, d.nom, '#ffffff', 14, 2.6 * large / 470).setDepth(7), texte: NM.texte(this, x, 620, d.texte, '#b8b0e0', 10, 2.2 * large / 470).setDepth(7) };
    });
    const aide = NM.texte(this, l / 2, 780, NM.tactile ? 'Touche une nuit, puis touche-la encore' : 'A pour commencer, B pour changer de chat', '#8a84b8', 11, 2.4).setDepth(6);
    this.niveaux = { boutons, objets: [voile, titre, aide, ...boutons.flatMap(b => [b.fond, b.nom, b.texte])] };
    this.montrerDifficulte();
  }

  montrerDifficulte() {
    this.niveaux.boutons.forEach(({ fond }, i) => { const c = i === this.difficulte; fond.setFillStyle(c ? 0x4a3488 : 0x241850).setStrokeStyle(c ? 10 : 5, c ? 0xffe066 : 0x0c0620).setScale(c ? 1.05 : 1); });
  }

  update() {
    if (this.parti) return;
    const e = NM.entrees.lire(), sens = Math.abs(e.x) > .5 ? Math.sign(e.x) : 0, n = NM.listeChats.length;
    this.cartes[this.rang].portrait.y = -115 + Math.sin(this.time.now / 260) * 6;
    const tourne = sens && sens !== this.avant;
    this.avant = sens;
    if (this.niveaux) {
      if (tourne) { this.difficulte = Phaser.Math.Clamp(this.difficulte + sens, 0, 2); NM.sons.jouer('valider'); this.montrerDifficulte(); }
      if (e.esquive) { this.niveaux.objets.forEach(o => o.destroy()); this.niveaux = null; return; }
      if (!e.valider) return;
      this.parti = true; NM.sons.jouer('valider'); NM.sons.jouer('miaou');
      try { localStorage.setItem('nightmeow-difficulte', this.difficulte); } catch {}
      this.cameras.main.flash(250, 255, 240, 200);
      const { monde = 0, piece = 0, photo } = NM.essai ?? {}, suite = { chat: NM.dernierChat, monde, piece, difficulte: this.difficulte, etat: null };
      this.time.delayedCall(350, () => photo === 'aube' || photo === 'album' ? this.scene.start(photo === 'aube' ? 'Aube' : 'Album', { choix: suite }) : photo ? this.scene.start('Diplome', photo === 'diplome' ? { choix: { ...suite, monde: 0 }, etat: null } : { choix: suite, photo, apres: 'choix' })
        : this.scene.start(piece ? 'Combat' : 'Cinematique', suite));
      return;
    }
    if (tourne) { this.rang = (this.rang + sens + n) % n; NM.sons.jouer('valider'); this.montrer(); }
    if (e.valider) { NM.sons.jouer('valider'); NM.dernierChat = NM.listeChats[this.rang]; this.proposerDifficulte(); }
    else if (e.esquive) this.scene.start('Accueil');
  }
};
