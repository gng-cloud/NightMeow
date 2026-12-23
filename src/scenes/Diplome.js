/* Les photos souvenir, avec le chat. Après le monde 1, le dormeur pose diplôme en main ; après le monde 2 (`sourire`),
   il montre des dents qui brillent ; après le monde 3 (`cave`), il pose balai en main dans sa cave rangée ; après le monde 4 (`jardin`),
   il jardine avec son chat en plein soleil.
   `photo` dit laquelle ; `apres` dit où aller ensuite : continuer (monde suivant, ou rejouer le dernier) ou changer de chat. */
NM.scenes.Diplome = class extends Phaser.Scene {
  constructor() { super('Diplome'); }

  init(donnees) { this.donnees = donnees; }

  /* L'humain en toge et chapeau carré, dans le style des portraits des chats */
  dessinerDiplome() {
    return NM.portrait(105, ['#1a0c14', '#f2b286', '#d88a66', '#321a28', '#7a4230', '#241850', '#3c2c78', '#fff6e2', '#e8404c', '#ffd040'], ({ P, E, L, eye }) => {
      P('M50 305 C50 225 70 200 105 196 C140 200 160 225 160 305 Z', '#241850');
      P('M88 198 L105 232 L122 198 Z', '#fff6e2', 3); P('M70 215 L96 300 L80 303 L58 232 Z', '#3c2c78', 0); P('M140 215 L114 300 L130 303 L152 232 Z', '#3c2c78', 0);
      E(105, 190, 14, 14, '#d88a66', 3);
      E(63, 140, 9, 12, '#f2b286'); E(147, 140, 9, 12, '#f2b286');
      E(105, 135, 43, 48, '#f2b286');
      P('M62 132 C56 90 80 80 105 84 C140 78 156 100 148 134 C140 108 130 108 118 100 C100 118 72 108 62 132 Z', '#321a28');
      eye(89, 137, 9, 1, 1, '#4a2414', .55); eye(121, 137, 9, -1, 1, '#4a2414', .55);
      L('M76 122 Q88 115 99 122 M111 122 Q122 115 134 122', '#1a0c14', 4);
      E(105, 151, 6, 5, '#d88a66', 0); P('M84 160 Q105 190 126 160 Z', '#fff6e2', 3); E(78, 155, 6, 4, '#e8404c', 0); E(132, 155, 6, 4, '#e8404c', 0);
      /* Le chapeau et son gland */
      P('M70 100 L70 82 L140 82 L140 100 C120 88 90 88 70 100 Z', '#241850'); P('M42 76 L105 56 L168 76 L105 96 Z', '#3c2c78');
      L('M105 76 Q150 78 156 112', '#ffd040', 4); E(156, 116, 6, 9, '#ffd040', 2);
      /* Le diplôme roulé, noué d'un ruban */
      P('M128 236 L190 204 L200 222 L138 256 Z', '#fff6e2'); P('M158 220 L170 214 L180 234 L168 240 Z', '#e8404c', 2); E(134, 250, 13, 13, '#f2b286', 3);
    });
  }

  /* Le même, en pyjama, avec un sourire éclatant */
  dessinerSourire() {
    return NM.portrait(105, ['#1a0c14', '#f2b286', '#d88a66', '#321a28', '#7a4230', '#3f7a9a', '#5a9ab8', '#ffffff', '#e8404c', '#c8e8f8'], ({ P, E, L }) => {
      P('M50 305 C50 225 70 200 105 196 C140 200 160 225 160 305 Z', '#3f7a9a');
      P('M88 198 L105 222 L122 198 Z', '#5a9ab8', 3); L('M105 226 L105 300', '#5a9ab8', 6); for (const y of [240, 262, 284]) E(105, y, 4, 4, '#ffffff', 2);
      E(105, 190, 14, 14, '#d88a66', 3);
      E(58, 132, 9, 12, '#f2b286'); E(152, 132, 9, 12, '#f2b286');
      E(105, 128, 49, 54, '#f2b286');
      P('M56 122 C50 70 80 62 105 68 C145 62 166 88 154 124 C144 92 130 94 118 84 C100 104 68 94 56 122 Z', '#321a28');
      /* Les yeux fermés de bonheur */
      L('M76 118 Q88 102 100 118 M110 118 Q122 102 134 118', '#1a0c14', 6);
      E(105, 132, 6, 5, '#d88a66', 0); E(70, 142, 8, 5, '#e8404c', 0); E(140, 142, 8, 5, '#e8404c', 0);
      /* La dentition */
      P('M68 144 Q105 148 142 144 C138 184 72 184 68 144 Z', '#ffffff', 4);
      L('M76 159 Q105 165 134 159', '#c8e8f8', 3); L('M90 150 L90 168 M105 151 L105 171 M120 150 L120 168', '#c8e8f8', 2);
    });
  }

  /* Dans la cave, un foulard sur la tête, une trace de poussière et le balai à la main */
  dessinerCave() {
    return NM.portrait(105, ['#1a0c14', '#f2b286', '#d88a66', '#321a28', '#7a4230', '#3f8a7a', '#6ac0a8', '#fff6e2', '#e8404c', '#e8b850'], ({ P, E, L, eye }) => {
      P('M50 305 C50 225 70 200 105 196 C140 200 160 225 160 305 Z', '#3f8a7a');
      P('M82 222 L128 222 L136 305 L74 305 Z', '#fff6e2', 3); L('M82 224 L92 200 M128 224 L118 200', '#fff6e2', 6);
      E(105, 190, 14, 14, '#d88a66', 3);
      E(63, 140, 9, 12, '#f2b286'); E(147, 140, 9, 12, '#f2b286');
      E(105, 135, 43, 48, '#f2b286');
      P('M62 128 C66 100 90 96 105 100 C132 94 146 110 148 130 C130 110 80 110 62 128 Z', '#321a28', 0);
      P('M56 120 C56 76 90 68 105 70 C132 68 156 84 154 120 C130 98 80 98 56 120 Z', '#e8404c'); P('M150 108 L176 96 L170 122 Z', '#e8404c', 3);
      for (const [x, y] of [[82, 90], [108, 82], [132, 92]]) E(x, y, 4, 4, '#fff6e2', 0);
      eye(89, 137, 9, 1, 1, '#4a2414', .55); eye(121, 137, 9, -1, 1, '#4a2414', .55);
      L('M76 121 Q88 114 99 121 M111 121 Q122 114 134 121', '#1a0c14', 4);
      E(105, 151, 6, 5, '#d88a66', 0); P('M84 160 Q105 190 126 160 Z', '#fff6e2', 3); L('M128 150 L142 146 M130 156 L140 155', '#7a4230', 4);
      /* Le balai, tenu droit */
      L('M172 78 L172 262', '#1a0c14', 13); L('M172 78 L172 262', '#e8b850', 7);
      P('M154 258 L190 258 L202 303 L142 303 Z', '#e8b850'); L('M160 270 L154 300 M172 268 L172 300 M184 270 L190 300', '#7a4230', 3); P('M154 252 L190 252 L190 264 L154 264 Z', '#e8404c', 3);
      E(172, 214, 13, 13, '#f2b286', 3);
    });
  }

  /* Au jardin, chapeau de paille, salopette et arrosoir */
  dessinerJardin() {
    return NM.portrait(105, ['#1a0c14', '#f2b286', '#d88a66', '#321a28', '#7a4230', '#4a78c0', '#f4d060', '#c89030', '#e8404c', '#90d8e8'], ({ P, E, L, eye }) => {
      P('M50 305 C50 225 70 200 105 196 C140 200 160 225 160 305 Z', '#e8404c');
      P('M76 236 L134 236 L142 305 L68 305 Z', '#4a78c0', 3); L('M78 238 L88 202 M132 238 L122 202', '#4a78c0', 9); E(82, 244, 4, 4, '#f4d060', 2); E(128, 244, 4, 4, '#f4d060', 2);
      E(105, 190, 14, 14, '#d88a66', 3);
      E(63, 140, 9, 12, '#f2b286'); E(147, 140, 9, 12, '#f2b286');
      E(105, 135, 43, 48, '#f2b286');
      P('M62 132 C60 104 80 100 105 102 C134 98 150 108 148 134 C136 112 118 116 105 112 C90 120 72 112 62 132 Z', '#321a28', 0);
      eye(89, 137, 9, 1, 1, '#4a2414', .55); eye(121, 137, 9, -1, 1, '#4a2414', .55);
      E(105, 151, 6, 5, '#d88a66', 0); P('M82 160 Q105 192 128 160 Z', '#fff6e2', 3); E(76, 156, 7, 4, '#e8404c', 0); E(134, 156, 7, 4, '#e8404c', 0);
      /* Le chapeau de paille et son ruban */
      E(105, 100, 74, 17, '#f4d060'); P('M68 100 C68 58 88 52 105 52 C124 52 142 58 142 100 C120 108 90 108 68 100 Z', '#f4d060'); P('M68 88 C90 96 120 96 142 88 L142 100 C120 108 90 108 68 100 Z', '#e8404c', 2);
      /* L'arrosoir, tenu à deux mains */
      P('M118 244 L178 244 L174 298 L122 298 Z', '#90d8e8'); P('M176 260 L204 230 L210 240 L176 280 Z', '#90d8e8', 3); L('M128 244 Q148 214 168 244', '#90d8e8', 8); E(207, 234, 9, 9, '#4a78c0', 3);
      E(132, 246, 12, 12, '#f2b286', 3); E(164, 246, 12, 12, '#f2b286', 3);
    });
  }

  /* Dans le grenier rangé, en tablier, un plumeau à la main */
  dessinerGrenier() {
    return NM.portrait(105, ['#1a0c14', '#f2b286', '#d88a66', '#321a28', '#7a4230', '#8a5ab0', '#b488d8', '#fff6e2', '#e8404c', '#f4d060'], ({ P, E, L, eye }) => {
      P('M50 305 C50 225 70 200 105 196 C140 200 160 225 160 305 Z', '#8a5ab0');
      P('M82 224 L128 224 L138 305 L72 305 Z', '#b488d8', 3); L('M82 226 L92 200 M128 226 L118 200', '#b488d8', 6);
      E(105, 190, 14, 14, '#d88a66', 3);
      E(63, 140, 9, 12, '#f2b286'); E(147, 140, 9, 12, '#f2b286');
      E(105, 135, 43, 48, '#f2b286');
      P('M62 132 C56 90 80 80 105 84 C140 78 156 100 148 134 C140 108 130 108 118 100 C100 118 72 108 62 132 Z', '#321a28');
      eye(89, 137, 9, 1, 1, '#4a2414', .55); eye(121, 137, 9, -1, 1, '#4a2414', .55);
      L('M76 122 Q88 115 99 122 M111 122 Q122 115 134 122', '#1a0c14', 4);
      E(105, 151, 6, 5, '#d88a66', 0); P('M82 160 Q105 192 128 160 Z', '#fff6e2', 3); E(76, 156, 7, 4, '#e8404c', 0); E(134, 156, 7, 4, '#e8404c', 0);
      /* Le plumeau */
      L('M172 130 L160 262', '#1a0c14', 11); L('M172 130 L160 262', '#7a4230', 5);
      for (const [x, y, c] of [[160, 108, '#e8404c'], [184, 104, '#f4d060'], [172, 88, '#fff6e2'], [158, 90, '#f4d060'], [188, 122, '#e8404c'], [172, 116, '#fff6e2']]) E(x, y, 13, 17, c, 3);
      E(163, 222, 13, 13, '#f2b286', 3);
    });
  }

  /* Le grenier rangé et ensoleillé, peint dans le cadre de la photo */
  peindreGrenier(g) {
    g.fillStyle(0xe8b880).fillRect(-435, -325, 870, 610);
    for (let x = -435; x < 435; x += 58) g.fillStyle(0xd8a468).fillRect(x, -325, 4, 455);
    g.fillStyle(0xb88450).fillRect(-435, 130, 870, 155); for (let y = 130; y < 285; y += 31) g.fillStyle(0x8a5c34).fillRect(-435, y, 870, 3);
    g.fillStyle(0x7a4a30).fillCircle(0, -215, 92).fillStyle(0x8ed4ff).fillCircle(0, -215, 76).fillStyle(0xfff0a0).fillCircle(32, -240, 24).fillStyle(0x7a4a30).fillRect(-4, -291, 8, 152).fillRect(-76, -219, 152, 8);
    g.fillStyle(0xfff6c0, .28).fillTriangle(-40, -180, 60, -180, 330, 285).fillTriangle(-40, -180, 330, 285, 60, 285);
    /* Les étagères et leurs cartons bien étiquetés */
    for (const x of [-420, 180]) for (const y of [-130, -20, 90]) {
      g.fillStyle(0x6a3c24).fillRect(x, y, 240, 12);
      for (let i = 0; i < 3; i++) g.fillStyle(0xc89858).fillRect(x + 12 + i * 76, y - 66, 62, 66).fillStyle(0xfff8ec).fillRect(x + 24 + i * 76, y - 42, 38, 20);
    }
    /* Le coffre, bien sage */
    g.fillStyle(0x7a3c1c).fillRoundedRect(-400, 150, 190, 105, 16).fillStyle(0xe8c038).fillRect(-400, 185, 190, 10).fillRect(-318, 180, 26, 32);
  }

  /* Le potager en plein soleil, peint dans le cadre de la photo */
  peindreJardin(g) {
    g.fillStyle(0x7ec8f4).fillRect(-435, -325, 870, 610).fillStyle(0xb8e4ff).fillRect(-435, -80, 870, 90);
    g.fillStyle(0xfff0a0, .45).fillCircle(310, -225, 105).fillStyle(0xffe040).fillCircle(310, -225, 68);
    g.lineStyle(10, 0xffe040); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.lineBetween(310 + Math.cos(a) * 84, -225 + Math.sin(a) * 84, 310 + Math.cos(a) * 122, -225 + Math.sin(a) * 122); }
    g.fillStyle(0xffffff); for (const [x, y] of [[-300, -240], [-40, -270]]) g.fillCircle(x, y, 34).fillCircle(x + 42, y - 14, 44).fillCircle(x + 90, y, 32).fillRect(x, y, 90, 34);
    for (let i = 0; i < 12; i++) g.fillStyle(i % 2 ? 0x4aa04a : 0x5cb454).fillCircle(-400 + i * 73, 5, 62);
    g.fillStyle(0xf8f4e8); for (let x = -425; x < 425; x += 46) g.fillRect(x, -20, 26, 100); g.fillRect(-435, 5, 870, 14);
    g.fillStyle(0x78c850).fillRect(-435, 70, 870, 215);
    for (const y of [150, 235]) {
      g.fillStyle(0x8a5430).fillRect(-435, y, 870, 42);
      for (let i = 0; i < 13; i++) { const x = -405 + i * 68; g.fillStyle(0x2f8a38).fillTriangle(x - 16, y - 24, x - 4, y + 8, x + 2, y).fillTriangle(x, y - 34, x - 7, y + 6, x + 7, y + 6).fillTriangle(x + 16, y - 24, x + 4, y + 8, x - 2, y).fillStyle(0xff8020).fillEllipse(x, y + 12, 22, 16); }
    }
    for (let i = 0; i < 14; i++) { const x = -415 + i * 64, y = 100 + (i % 3) * 8; g.fillStyle([0xff6890, 0xffffff, 0xffe066][i % 3]); for (let k = 0; k < 5; k++) g.fillCircle(x + Math.cos(k * 1.257) * 9, y + Math.sin(k * 1.257) * 9, 7); g.fillStyle(0xe8a020).fillCircle(x, y, 6); }
  }

  create() {
    const { choix, photo: image = 'diplome' } = this.donnees, sourire = image === 'sourire', l = NM.ecran.l, m = l / 2;
    const { titre, merci, dessin } = {
      diplome: { titre: 'DIPLÔME EN POCHE !', merci: 'Examen réussi !', dessin: () => this.dessinerDiplome() },
      sourire: { titre: 'QUEL SOURIRE !', merci: 'Même pas mal !', dessin: () => this.dessinerSourire() },
      cave: { titre: 'CAVE IMPECCABLE !', merci: 'La cave est rangée !', dessin: () => this.dessinerCave() },
      jardin: { titre: 'PLEIN SOLEIL !', merci: 'Le jardin est en fleurs !', dessin: () => this.dessinerJardin() },
      grenier: { titre: 'PAS UN GRAIN DE POUSSIÈRE !', merci: 'Le grenier est impeccable !', dessin: () => this.dessinerGrenier() },
    }[image];
    this.cameras.main.setSize(l, NM.H);
    NM.ecran.ecouter(this, () => this.scene.restart(this.donnees));
    if (!this.textures.exists(image)) this.textures.addCanvas(image, dessin());
    this.add.rectangle(0, 0, l, NM.H, 0x1e1246).setOrigin(0);
    const rayons = this.add.graphics({ x: m, y: 520 }).fillStyle(0x301e68);
    for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10; rayons.fillTriangle(0, 0, 2400 * Math.cos(a), 2400 * Math.sin(a), 2400 * Math.cos(a + .15), 2400 * Math.sin(a + .15)); }
    this.tweens.add({ targets: rayons, angle: 360, duration: 45000, repeat: -1 });

    /* La photo, dans son cadre, qui tombe sur la table */
    const photo = this.add.container(m, 535);
    const cadre = this.add.graphics();
    cadre.fillStyle(0x140618, .4).fillRect(-450, -330, 940, 760).fillStyle(0xfff8ec).fillRect(-470, -360, 940, 760).fillStyle(image === 'cave' ? 0x6a5a78 : 0x7ab4e0).fillRect(-435, -325, 870, 610).fillStyle(image === 'cave' ? 0x8a7a80 : 0xf4d8a0).fillRect(-435, 130, 870, 155);
    /* Derrière, les étagères de bocaux bien alignés */
    if (image === 'cave') for (const y of [-190, -70]) {
      cadre.fillStyle(0x6a3c24).fillRect(-435, y, 870, 16);
      for (let i = 0; i < 12; i++) { const x = -415 + i * 72; cadre.fillStyle(0xd8e8f8).fillRect(x, y - 62, 46, 62).fillStyle([0xe05050, 0xe8a030, 0x70b050, 0x8a4a9a][(i + (y < -100)) % 4]).fillRect(x + 5, y - 46, 36, 42).fillStyle(0xc89858).fillRect(x + 4, y - 72, 38, 10); }
    }
    if (image === 'jardin') this.peindreJardin(cadre);
    if (image === 'grenier') this.peindreGrenier(cadre);
    photo.add(cadre);
    photo.add(this.add.image(-150, -20, image).setScale(1.55));
    photo.add(this.add.image(215, 75, 'portrait-' + choix.chat).setScale(1.05));
    photo.add(NM.texte(this, 0, 342, merci + '  Merci, ' + NM.chats[choix.chat].nom + '.', '#3a1c50', 12, 1).setStroke('#fff8ec', 0).setShadow());
    const legende = photo.list.at(-1); legende.setScale(Math.min(3, 860 / legende.width));
    /* Les éclats sur les dents */
    if (sourire && !this.textures.exists('eclat')) {
      /* Une étoile à quatre branches, cernée pour ressortir sur le blanc des dents */
      const [c, q] = NM.dessin.toile(64, 64);
      q.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 7 : 29; q.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } q.closePath();
      q.lineJoin = 'round'; q.strokeStyle = '#2a78c0'; q.lineWidth = 5; q.stroke(); q.fillStyle = '#fff8b0'; q.fill();
      this.textures.addCanvas('eclat', c);
    }
    if (sourire) [[-200, -66, 1.5, 0], [-106, -50, 1.1, 450], [-152, -30, .9, 900]].forEach(([x, y, taille, delai]) => {
      const e = this.add.image(x, y, 'eclat').setScale(taille * .5);
      photo.add(e); this.tweens.add({ targets: e, scale: taille, angle: 90, delay: delai, duration: 420, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    });
    photo.setScale(2.4).setAlpha(0).setAngle(12);
    this.tweens.add({ targets: photo, scale: Math.min(.85, l / 1100), alpha: 1, angle: -3, duration: 650, ease: 'Back.easeOut', onComplete: () => { this.cameras.main.shake(200, .008); this.cameras.main.flash(300, 255, 250, 230); NM.sons.jouer('victoire'); } });

    NM.texte(this, m, 75, titre, '#ffe066', 16, 5);
    this.add.particles(m, -40, 'papier', { x: { min: -l / 2, max: l / 2 }, speedY: { min: 120, max: 300 }, speedX: { min: -60, max: 60 }, rotate: { min: 0, max: 720 }, lifespan: 6000, frequency: 90, scale: 2.4, tint: [0xff5a78, 0xffe066, 0x6fd6ff, 0x80e060] });
    this.invite = NM.texte(this, m, 1020 - (NM.ecran.bas || 0), NM.tactile ? "Touche l'écran pour continuer" : 'A pour continuer', '#ffe066', 11, 2.8).setVisible(false);

    this.cameras.main.fadeIn(600, 5, 3, 15);
    this.t = 0; this.parti = false;
    this.input.on('pointerdown', () => NM.entrees.presser('valider'));
    NM.entrees.vider();
  }

  update(_, ms) {
    const e = NM.entrees.lire();
    this.t += ms / 1000;
    if (this.parti || this.t < 1.5) return;
    this.invite.setVisible(true);
    if (!e.valider) return;
    this.parti = true; NM.sons.jouer('valider');
    const { choix, etat, photo = 'diplome', apres } = this.donnees;
    this.cameras.main.fadeOut(700, 5, 3, 15);
    this.time.delayedCall(750, () => {
      if (photo === 'diplome') return this.scene.start('Cinematique', { ...choix, monde: 1, piece: 0, etat, depart: etat });
      if (apres !== 'continuer') return this.scene.start('Choix');
      if (NM.listeMondes[choix.monde + 1] && etat) this.scene.start('Cinematique', { ...choix, monde: choix.monde + 1, piece: 0, etat, depart: etat });
      else this.scene.start('Combat', { ...choix, piece: 0, etat: choix.depart ?? null });
    });
  }
};
