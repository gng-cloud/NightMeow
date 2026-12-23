/* Entre les deux niveaux : la photo souvenir. Le dormeur a réussi son examen et pose, diplôme en main, avec son chat. */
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

  create() {
    const { choix } = this.donnees, l = NM.ecran.l, m = l / 2;
    this.cameras.main.setSize(l, NM.H);
    NM.ecran.ecouter(this, () => this.scene.restart(this.donnees));
    if (!this.textures.exists('diplome')) this.textures.addCanvas('diplome', this.dessinerDiplome());
    this.add.rectangle(0, 0, l, NM.H, 0x1e1246).setOrigin(0);
    const rayons = this.add.graphics({ x: m, y: 520 }).fillStyle(0x301e68);
    for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10; rayons.fillTriangle(0, 0, 2400 * Math.cos(a), 2400 * Math.sin(a), 2400 * Math.cos(a + .15), 2400 * Math.sin(a + .15)); }
    this.tweens.add({ targets: rayons, angle: 360, duration: 45000, repeat: -1 });

    /* La photo, dans son cadre, qui tombe sur la table */
    const photo = this.add.container(m, 535);
    const cadre = this.add.graphics();
    cadre.fillStyle(0x140618, .4).fillRect(-450, -330, 940, 760).fillStyle(0xfff8ec).fillRect(-470, -360, 940, 760).fillStyle(0x7ab4e0).fillRect(-435, -325, 870, 610).fillStyle(0xf4d8a0).fillRect(-435, 130, 870, 155);
    photo.add(cadre);
    photo.add(this.add.image(-150, -20, 'diplome').setScale(1.55));
    photo.add(this.add.image(215, 75, 'portrait-' + choix.chat).setScale(1.05));
    photo.add(NM.texte(this, 0, 342, 'Examen réussi !  Merci, ' + NM.chats[choix.chat].nom + '.', '#3a1c50', 12, 1).setStroke('#fff8ec', 0).setShadow());
    const legende = photo.list.at(-1); legende.setScale(Math.min(3, 860 / legende.width));
    photo.setScale(2.4).setAlpha(0).setAngle(12);
    this.tweens.add({ targets: photo, scale: Math.min(.92, l / 1100), alpha: 1, angle: -3, duration: 650, ease: 'Back.easeOut', onComplete: () => { this.cameras.main.shake(200, .008); this.cameras.main.flash(300, 255, 250, 230); NM.sons.jouer('victoire'); } });

    NM.texte(this, m, 75, 'DIPLÔME EN POCHE !', '#ffe066', 16, 5);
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
    const { choix, etat } = this.donnees;
    this.cameras.main.fadeOut(700, 5, 3, 15);
    this.time.delayedCall(750, () => this.scene.start('Cinematique', { ...choix, monde: 1, piece: 0, etat, depart: etat }));
  }
};
