/* Ce qui s'affiche par-dessus le combat : cœurs, recharge, sommeil, vague, pause, fin et boutons tactiles. */
NM.scenes.Affichage = class extends Phaser.Scene {
  constructor() { super('Affichage'); }

  create({ combat }) {
    this.combat = combat;
    const { l, haut, gauche, droite } = NM.ecran;
    /* Repères : bord gauche, bord droit, milieu et haut utiles */
    this.g = gauche; this.d = l - droite; this.m = l / 2; this.h = haut;
    this.cameras.main.setSize(l, NM.H);
    NM.ecran.ecouter(this, () => this.scene.restart({ combat }));
    const f = combat.chat.fiche;
    this.traits = this.add.graphics();
    this.coeurs = Array.from({ length: combat.chat.vieMax }, (_, i) => this.add.image(this.g + 62 + i * 52, this.h + 45, 'coeur').setScale(2.7));
    this.largeurVie = 24 + combat.chat.vieMax * 52;
    const sommeil = NM.texte(this, this.m - 134, this.h + 45, 'SOMMEIL', '#e4dcff', 10, 2.2);
    /* Dans le monde des rêves, personne ne dort à côté : pas de barre */
    this.dort = !combat.decor.sansDormeur; sommeil.setVisible(this.dort);
    this.vague = NM.texte(this, this.d - 220, this.h + 45, '', '#f4e9c8', 10, 2.2);
    this.score = NM.texte(this, this.d - 220, this.h + 100, '', '#ffe066', 11, 2.2);
    this.special = NM.texte(this, this.g + 24, this.h + 112, f.special ? f.special.nom : '', '#b8b0e0', 9, 1.8).setOrigin(0, .5);
    this.ultime = NM.texte(this, this.g + 24, this.h + 164, f.ultime ? f.ultime.nom : '', '#b8b0e0', 9, 1.8).setOrigin(0, .5);
    /* Une barre par pouvoir offert */
    this.barres = combat.chat.actifs.map((p, i) => NM.texte(this, this.g + 24, this.h + 222 + i * 60, NM.ACTIFS[p.cle].nom, '#b8b0e0', 9, 1.8).setOrigin(0, .5));
    /* Bonus ramassés : en bas à gauche sur ordinateur, sous la recharge sur téléphone où le stick prend la place */
    const xb = this.g + 50, yb = NM.tactile ? this.h + 236 + combat.chat.actifs.length * 60 : NM.H - 50;
    this.bonus = Object.keys(NM.bonus).filter(cle => NM.bonus[cle].max).map(cle => ({ cle, image: this.add.image(0, yb, 'bonus-' + cle).setScale(2).setVisible(false), niveau: NM.texte(this, 0, yb + 6, '', '#ffe066', 11, 2).setOrigin(0, .5).setVisible(false) }));
    this.xb = xb;
    this.nomBoss = NM.texte(this, 0, 0, '', '#ff8090', 11, 2).setDepth(1).setVisible(false);
    this.sommeil = combat.sommeil; this.secousse = 0;
    this.voile = this.add.rectangle(0, 0, l, NM.H, 0x07041a, .74).setOrigin(0).setVisible(false);
    this.titre = NM.texte(this, this.m, 440, '', '#ffe066', 16, 5.5).setVisible(false);
    this.detail = NM.texte(this, this.m, 590, '', '#f4e9c8', 12, 3).setVisible(false);
    this.invite = NM.texte(this, this.m, 730, '', '#b8b0e0', 11, 2.8).setVisible(false);
    this.changer = NM.texte(this, this.m, 850, 'Changer de chat', '#6fe6ff', 12, 3).setVisible(false).setInteractive().on('pointerdown', () => NM.entrees.presser('esquive'));
    if (NM.tactile) this.boutons(); else this.aideSon = NM.texte(this, this.m, NM.H - 28, 'Clique une fois dans la page pour avoir le son', '#6fe6ff', 10, 2);
  }

  boutons() {
    const g = this.stick = this.add.graphics(), e = NM.entrees, d = this.d, b = Math.min(0, 30 - NM.ecran.bas);
    const rond = (x, y, r, couleur, texte, action) => {
      return [this.add.circle(x, y, r, couleur, .28).setStrokeStyle(5, 0xf4e9c8, .5).setInteractive().on('pointerdown', () => e.presser(action)),
        NM.texte(this, x, y, texte, '#f4e9c8', 12, 2.6).setAlpha(.75)];
    };
    rond(d - 180, 890 + b, 120, 0xff8c30, this.combat.chat.fiche.simple.bouton, 'attaque'); rond(d - 430, 960 + b, 90, 0x6f8cff, this.combat.chat.fiche.special.bouton, 'special'); rond(d - 390, 755 + b, 80, 0x60c8e0, 'Dash', 'esquive'); rond(d - 80, this.h + 150, 50, 0x8a80b8, 'II', 'pause');
    this.boutonSon = rond(d - 210, this.h + 150, 50, 0x8a80b8, 'Son', 'son');
    /* Les pouvoirs qui se déclenchent, une fois reçus */
    this.boutonsPouvoir = this.combat.chat.actifs.map((p, i) => rond(d - [600, 580][i], [830, 640][i] + b, 80, 0xffb030, NM.ACTIFS[p.cle].bouton, i ? 'pouvoir2' : 'pouvoir'));
    /* N'apparaît que quand la jauge est pleine */
    if (this.combat.chat.fiche.ultime) this.boutonUltime = rond(d - 150, 640 + b, 105, 0xff60d0, this.combat.chat.fiche.ultime.bouton, 'ultime').map(o => o.setVisible(false));
    /* Stick : il se pose sous le pouce n'importe où dans la moitié gauche, et suit le pouce s'il sort du cercle.
       Pleine vitesse à COURSE, avant le bord du cercle, pour ne pas avoir à étirer le pouce. */
    const RAYON = 215, POUCE = 95, COURSE = 130, MORT = 20;
    let doigt = null, x0 = 0, y0 = 0;
    const tracer = (x, y) => { g.clear().fillStyle(0xf4e9c8, .13).fillCircle(x0, y0, RAYON).lineStyle(6, 0xf4e9c8, .4).strokeCircle(x0, y0, RAYON).fillStyle(0xf4e9c8, .45).fillCircle(x, y, POUCE); };
    const repos = () => { doigt = null; x0 = this.g + 280; y0 = 810 + b; e.stick.x = e.stick.y = 0; tracer(x0, y0); };
    this.input.on('pointerdown', p => { if (this.combat.fin) e.presser('valider'); if (doigt === null && p.x < this.m) { doigt = p.id; x0 = p.x; y0 = p.y; tracer(x0, y0); } });
    this.input.on('pointermove', p => {
      if (p.id !== doigt) return;
      const dx = p.x - x0, dy = p.y - y0, n = Math.hypot(dx, dy) || 1, v = n > MORT ? Math.min(n, COURSE) / COURSE : 0;
      e.stick.x = dx / n * v; e.stick.y = dy / n * v;
      if (n > RAYON) { x0 = p.x - dx / n * RAYON; y0 = p.y - dy / n * RAYON; }
      tracer(p.x, p.y);
    });
    const lever = p => { if (p.id === doigt) repos(); };
    this.input.on('pointerup', lever); this.input.on('pointerupoutside', lever);
    repos(); this.events.once('shutdown', () => { e.stick.x = e.stick.y = 0; });
  }

  update(_, ms) {
    const c = this.combat, chat = c.chat, g = this.traits.clear();
    if (!chat) return;
    const cadre = (x, y, w, h) => g.fillStyle(0xc9a45c).fillRect(x, y, w, h).fillStyle(0x140e2c).fillRect(x + 3, y + 3, w - 6, h - 6);
    cadre(this.g + 24, this.h + 18, this.largeurVie, 54);
    this.coeurs.forEach((i, n) => i.setTexture(n < chat.vie ? 'coeur' : 'coeur_vide'));
    if (chat.fiche.special) {
      const u = chat.recharge / chat.fiche.special.recharge, L = this.largeurVie;
      cadre(this.g + 24, this.h + 78, L, 20); g.fillStyle(u >= 1 ? 0xffe066 : chat.force('recharge') > 1 ? NM.bonus.herbe.couleur : 0xd8783c).fillRect(this.g + 29, this.h + 83, (L - 10) * u, 10);
      this.special.setColor(u >= 1 ? '#ffe066' : '#8a80b8');
    }
    /* Une barrette par dash disponible */
    const n = chat.dashs;
    for (let i = 0; i < n; i++) g.fillStyle(0x140e2c).fillRect(this.g + 24 + i * 58, this.h + 186, 50, 12).fillStyle(i < chat.charges ? 0x90c8ff : 0x3a3060).fillRect(this.g + 27 + i * 58, this.h + 189, 44, 6);
    if (chat.fiche.ultime) {
      const u = chat.jauge / chat.fiche.ultime.touches, L = this.largeurVie, pret = u >= 1, bat = pret && Math.floor(this.time.now / 160) % 2;
      cadre(this.g + 24, this.h + 130, L, 20); g.fillStyle(bat ? 0xffffff : 0xff60d0).fillRect(this.g + 29, this.h + 135, (L - 10) * u, 10);
      const aide = NM.tactile ? '' : ' : Y ou R';
      this.ultime.setText(chat.fiche.ultime.nom + (pret ? ' prête' + aide : '')).setColor(pret ? '#ff90e0' : '#8a80b8');
      this.boutonUltime?.forEach(o => o.setVisible(pret && !c.fin)); if (bat) this.boutonUltime?.[0].setFillStyle(0xff60d0, .75); else this.boutonUltime?.[0].setFillStyle(0xff60d0, .45);
    }
    chat.actifs.forEach((p, i) => {
      const a = NM.ACTIFS[p.cle], L = this.largeurVie, pret = chat.pouvoirPret(p), u = p.reste > 0 ? p.reste / a.duree : p.charge / a.recharge, y = this.h + 240 + i * 60;
      cadre(this.g + 24, y, L, 20); g.fillStyle(p.reste > 0 ? 0xffffff : pret ? 0xffc040 : 0x8a5630).fillRect(this.g + 29, y + 5, (L - 10) * u, 10);
      this.barres[i].setText(a.nom + (pret && !NM.tactile ? (i ? ' : G ou RB' : ' : F ou LB') : pret ? ' : prêt' : '')).setColor(pret ? '#ffc040' : '#8a80b8');
      this.boutonsPouvoir?.[i].forEach(o => o.setAlpha(pret ? .9 : .35));
    });
    this.aideSon?.setText(NM.sons.muet ? 'Son coupé : appuie sur M' : 'Clique une fois dans la page pour avoir le son').setVisible(NM.sons.bloque || NM.sons.muet);
    this.boutonSon?.forEach(o => o.setAlpha(NM.sons.muet ? .35 : .85));
    this.bonus.filter(b => chat.niveaux[b.cle]).forEach((b, i) => {
      const n = chat.niveaux[b.cle];
      if (b.vu !== n) { b.vu = n; this.tweens.add({ targets: b.image, scale: { from: 4.5, to: 2 }, duration: 450, ease: 'Back.easeOut' }); }
      b.image.setVisible(true).x = this.xb + i * 112; b.niveau.setVisible(true).setText(n >= NM.bonus[b.cle].max ? 'max' : 'x' + n).x = this.xb + 28 + i * 112;
    });
    if (this.dort) cadre(this.m - 222, this.h + 18, 450, 54);
    if (c.sommeil < this.sommeil - .5 && this.cible !== c.sommeil) this.secousse = .3;
    this.cible = c.sommeil; this.sommeil += (c.sommeil - this.sommeil) * Math.min(1, ms / 180); this.secousse -= ms / 1000;
    if (this.dort) g.fillStyle(0x2a2048).fillRect(this.m - 54, this.h + 33, 264, 24).fillStyle(this.secousse > 0 ? 0xff5a78 : c.sommeil < 30 ? 0xff9a60 : 0x6fd6ff).fillRect(this.m - 54, this.h + 33, 264 * this.sommeil / 100, 24);
    cadre(this.d - 416, this.h + 18, 392, 54);
    const boss = c.boss, vivant = boss && boss.vie > 0;
    this.nomBoss.setVisible(!!vivant);
    if (vivant) {
      const x = this.m - 450, y = NM.H - 76 - NM.ecran.bas / 2;
      cadre(x, y, 900, 50); g.fillStyle(0x3a1428).fillRect(x + 330, y + 15, 550, 20).fillStyle(boss.vie < boss.vieMax / 2 ? 0xff7a30 : 0xe8404c).fillRect(x + 330, y + 15, 550 * boss.vie / boss.vieMax, 20);
      this.nomBoss.setText(boss.fiche.nom).setPosition(x + 165, y + 25); this.aideSon?.setY(NM.H - 100);
    }
    this.vague.setText(boss || !c.piece.vagues.length ? `MONDE ${c.choix.monde + 1} - BOSS` : `${c.piece.nom.toUpperCase()} - VAGUE ${Math.max(1, c.vague + 1)}/${c.piece.vagues.length}`);

    this.score.setText(`SCORE ${NM.score.ecrire(c.score)}`);

    const montrer = c.pause || (c.fin && c.tempsFin > .7);
    for (const o of [this.voile, this.titre, this.detail, this.invite]) o.setVisible(!!montrer);
    this.changer.setVisible(!!montrer && NM.tactile);
    if (!montrer) return;
    this.titre.setText(c.pause ? 'PAUSE' : c.fin === 'victoire' ? 'NUIT SAUVÉE !' : 'CAUCHEMAR...').setColor(c.fin === 'defaite' ? '#ff783c' : '#ffe066');
    this.detail.setText(c.pause ? (NM.tactile ? '' : 'Manette : A attaque, X spéciale, B dash, Y coup ultime\nClavier : flèches ou ZQSD, Espace, Maj, E, R') : `${c.texteFin}\n${c.difficulte.nom}\nScore : ${NM.score.ecrire(c.score)} - ${c.record ? 'Nouveau record !' : 'Record : ' + NM.score.ecrire(NM.score.record())}`);
    this.invite.setText(c.pause ? (NM.tactile ? 'Touche II pour reprendre' : 'Menu ou Échap pour reprendre, B pour abandonner, M pour ' + (NM.sons.muet ? 'remettre' : 'couper') + ' le son') : NM.tactile ? "Touche l'écran pour rejouer" : 'A pour rejouer, B pour changer de chat');
  }
};
