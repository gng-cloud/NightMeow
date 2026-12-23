/* Fin de partie : le détail du score, trois initiales à la façon des bornes d'arcade, puis les cinq meilleurs. */
NM.scenes.Classement = class extends Phaser.Scene {
  constructor() { super('Classement'); }

  init(donnees) { this.donnees = donnees; }

  create() {
    const l = NM.ecran.l, m = l / 2, S = NM.score, { bilan } = this.donnees;
    this.cameras.main.setSize(l, NM.H);
    this.add.rectangle(0, 0, l, NM.H, 0x1e1246).setOrigin(0);
    this.g = m - Math.min(440, l * .25); this.d = m + Math.min(440, l * .25);
    NM.texte(this, m, 80, 'TON SCORE', '#ffe066', 16, 4.5);

    /* Le détail, à gauche */
    bilan.lignes.forEach(([nom, points], i) => {
      NM.texte(this, this.g - 340, 230 + i * 70, nom, '#f4e9c8', 12, 2.6).setOrigin(0, .5);
      NM.texte(this, this.g + 340, 230 + i * 70, S.ecrire(points), '#ffffff', 12, 2.6).setOrigin(1, .5);
    });
    NM.texte(this, this.g, 650, S.ecrire(bilan.score), '#ffffff', 16, 6);
    NM.texte(this, this.g, 780, `Coups reçus : ${bilan.coups}`, '#b8b0e0', 12, 2.4);
    const couleur = { S: '#5cff7a', A: '#ffe066', B: '#6fe6ff', C: '#ff783c' }[bilan.mention];
    NM.texte(this, this.g, 910, `Mention ${bilan.mention}`, couleur, 16, 4.5);

    this.lettres = (() => { try { return localStorage.getItem('nightmeow-nom') || 'AAA'; } catch { return 'AAA'; } })().split('');
    this.rang = 0; this.attente = .6; this.repos = 0; this.fini = false; this.parti = false;
    this.saisie();
    NM.entrees.vider();
  }

  /* Les trois lettres, avec une flèche au-dessus et au-dessous de chacune pour le doigt ou la souris */
  saisie() {
    const x = this.d, garder = o => (this.objets.push(o), o);
    this.objets = [];
    garder(NM.texte(this, x, 220, 'Signe tes initiales', '#f4e9c8', 12, 3));
    this.cases = [0, 1, 2].map(i => {
      const cx = x + (i - 1) * 180;
      for (const [y, signe, pas] of [[350, '▲', 1], [590, '▼', -1]])
        garder(NM.texte(this, cx, y, signe, '#6fe6ff', 16, 4)).setInteractive().on('pointerdown', () => { this.rang = i; this.changer(pas); });
      return garder(NM.texte(this, cx, 470, this.lettres[i], '#ffffff', 16, 8));
    });
    garder(NM.texte(this, x, 730, 'OK', '#5cff7a', 16, 6)).setInteractive().on('pointerdown', () => this.signer());
    garder(NM.texte(this, x, 890, NM.tactile ? 'Flèches puis OK' : 'Haut et bas : lettre - Gauche et droite : case - A : suivant', '#8a84b8', 10, 2));
    this.montrer();
  }

  montrer() { this.cases.forEach((c, i) => c.setText(this.lettres[i]).setColor(i === this.rang ? '#ffe066' : '#ffffff')); }

  changer(pas) {
    if (this.fini) return;
    const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    this.lettres[this.rang] = A[(A.indexOf(this.lettres[this.rang]) + pas + A.length) % A.length];
    NM.sons.jouer('valider'); this.montrer();
  }

  signer() {
    if (this.fini) return;
    this.fini = true; this.attente = .6;
    const S = NM.score, { choix, bilan } = this.donnees, nom = this.lettres.join('');
    try { localStorage.setItem('nightmeow-nom', nom); } catch {}
    const moi = { nom, score: bilan.score, chat: choix.chat, diff: choix.difficulte ?? 1, temps: bilan.temps, mention: bilan.mention };
    const liste = S.inscrire(moi), x = this.d;
    this.objets.forEach(o => o.destroy());
    NM.sons.jouer('victoire');
    NM.texte(this, x, 220, 'LES MEILLEURS', '#ffe066', 16, 3.4);
    let trouve = false;
    liste.forEach((e, i) => {
      const moiIci = !trouve && e.score === moi.score && e.nom === moi.nom; trouve ||= moiIci;
      const c = moiIci ? '#5cff7a' : '#f4e9c8', y = 330 + i * 110;
      NM.texte(this, x - 340, y, `${i + 1}. ${e.nom}`, c, 12, 3.4).setOrigin(0, .5);
      NM.texte(this, x + 340, y, S.ecrire(e.score), c, 12, 3.4).setOrigin(1, .5);
      NM.texte(this, x - 250, y + 45, `${NM.chats[e.chat]?.nom ?? ''} - ${NM.difficultes[e.diff]?.nom ?? ''} - ${e.mention}`, '#b8b0e0', 10, 2).setOrigin(0, .5);
    });
    NM.texte(this, x, 930, NM.tactile ? "Touche ici pour continuer" : 'A pour continuer', '#ffe066', 11, 2.6).setInteractive().on('pointerdown', () => NM.entrees.presser('valider'));
  }

  update(_, ms) {
    const e = NM.entrees.lire(), dt = ms / 1000;
    if (this.parti || (this.attente -= dt) > 0) return;
    if (this.fini) {
      if (!e.valider) return;
      this.parti = true; NM.sons.jouer('valider');
      const { choix, suite } = this.donnees;
      if (suite.startsWith('photo')) return this.scene.start('Diplome', { choix, photo: NM.listeMondes[choix.monde].photo, apres: suite.split('-')[1], etat: this.donnees.etat });
      if (suite === 'diplome') return this.scene.start('Diplome', { choix, etat: this.donnees.etat });
      return suite === 'rejouer' ? this.scene.start('Combat', { ...choix, piece: 0, etat: choix.depart ?? null }) : this.scene.start('Choix');
    }
    /* Une direction tenue répète doucement */
    this.repos -= dt;
    if (Math.abs(e.x) < .5 && Math.abs(e.y) < .5) this.repos = 0;
    else if (this.repos <= 0) {
      this.repos = .2;
      if (Math.abs(e.y) >= .5) this.changer(e.y < 0 ? 1 : -1); else { this.rang = (this.rang + (e.x > 0 ? 1 : 2)) % 3; this.montrer(); }
    }
    if (e.valider) { if (this.rang < 2) { this.rang++; this.montrer(); NM.sons.jouer('valider'); } else this.signer(); }
  }
};
