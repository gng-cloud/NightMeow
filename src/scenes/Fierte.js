/* Après la cinématique du boss : le chat, très fier de lui, le pouce en avant. C'est aussi l'écran de victoire. */

/* Le bras et le pouce levé, dessinés sur une toile de la taille du portrait pour se poser exactement dessus.
   `centre` : milieu du chat dans la maquette ; `poil` et `patte` : couleurs du bras et de la main. */
NM.dessinerPouce = cle => {
  const { centre, poil, patte } = { bouboule: { centre: 110, poil: '#b87a3e', patte: '#fff2d8' }, sidonie: { centre: 320, poil: '#f6e4c4', patte: '#3a2028' }, plume: { centre: 530, poil: '#e8e04a', patte: '#f8bca4' } }[cle];
  return NM.portrait(centre, ['#1a0c14', poil, patte, '#f08898', '#ffffff'], ({ P, E, L }) => {
    const x = centre;
    /* Le bras qui part de l'épaule */
    L(`M${x + 8} 218 Q${x + 26} 262 ${x + 50} 244`, '#1a0c14', 36); L(`M${x + 8} 218 Q${x + 26} 262 ${x + 50} 244`, poil, 26);
    /* Le pouce, dressé */
    P(`M${x + 38} 222 C${x + 30} 196 ${x + 36} 160 ${x + 52} 158 C${x + 68} 158 ${x + 66} 186 ${x + 62} 222 Z`, patte, 4);
    /* Le poing, gros parce qu'il est tendu vers nous, avec ses doigts repliés */
    P(`M${x + 34} 214 C${x + 54} 202 ${x + 94} 208 ${x + 94} 230 C${x + 98} 250 ${x + 86} 272 ${x + 60} 272 C${x + 36} 274 ${x + 22} 254 ${x + 26} 236 C${x + 26} 224 ${x + 28} 218 ${x + 34} 214 Z`, patte, 4);
    L(`M${x + 58} 226 Q${x + 78} 222 ${x + 92} 228 M${x + 58} 242 Q${x + 78} 239 ${x + 94} 244 M${x + 58} 257 Q${x + 74} 256 ${x + 88} 260`, '#1a0c14', 4);
    E(x + 42, 246, 9, 11, '#f08898', 0); E(x + 49, 170, 4, 7, '#ffffff', 0);
  });
};

NM.scenes.Fierte = class extends Phaser.Scene {
  constructor() { super('Fierte'); }

  init(donnees) { this.donnees = donnees; }

  create() {
    const { choix, texte } = this.donnees, l = NM.ecran.l, m = l / 2, f = NM.chats[choix.chat];
    this.cameras.main.setSize(l, NM.H);
    NM.ecran.ecouter(this, () => this.scene.restart(this.donnees));
    const teinte = h => parseInt(h.slice(1), 16);
    this.add.rectangle(0, 0, l, NM.H, teinte(f.fond[0])).setOrigin(0);
    const x = m - Math.min(430, l * .23), rayons = this.add.graphics({ x, y: 560 }).fillStyle(teinte(f.fond[1]));
    for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10; rayons.fillTriangle(0, 0, 2600 * Math.cos(a), 2600 * Math.sin(a), 2600 * Math.cos(a + .15), 2600 * Math.sin(a + .15)); }
    this.tweens.add({ targets: rayons, angle: 360, duration: 30000, repeat: -1 });

    /* Le chat arrive d'en bas, puis pousse son pouce vers nous */
    const chat = this.add.image(x, 1600, 'portrait-' + choix.chat).setScale(2.2);
    const pouce = this.add.image(x, 640, 'pouce-' + choix.chat).setScale(.4).setVisible(false);
    this.tweens.add({ targets: chat, y: 640, duration: 450, ease: 'Back.easeOut' });
    this.time.delayedCall(550, () => {
      pouce.setVisible(true); NM.sons.jouer('impact'); this.cameras.main.shake(220, .012);
      this.tweens.add({ targets: pouce, scale: 2.2, duration: 260, ease: 'Back.easeOut', onComplete: () => this.tweens.add({ targets: pouce, scale: 2.32, duration: 420, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' }) });
    });

    /* La bulle */
    const xb = m + Math.min(400, l * .22), large = Math.min(820, l * .5), yb = 420;
    const fond = this.add.graphics({ x: xb, y: yb });
    fond.fillStyle(0xffffff).lineStyle(12, 0x1a0c14);
    fond.fillRoundedRect(-large / 2, -190, large, 380, 90).strokeRoundedRect(-large / 2, -190, large, 380, 90);
    fond.fillTriangle(-large / 2 + 4, 40, -large / 2 - 110, 190, -large / 2 + 90, 150);
    fond.lineBetween(-large / 2, 40, -large / 2 - 110, 190).lineBetween(-large / 2 - 110, 190, -large / 2 + 80, 160);
    const meilleur = choix.chat === 'sidonie' ? 'la meilleure' : 'le meilleur';
    const mots = NM.texte(this, xb, yb, `Je suis\n${meilleur} !\nJ'ai protégé\nmon humain !`, '#3a1c50', 12, 1).setStroke('#ffffff', 0).setShadow();
    mots.setScale(Math.min(3.8, large * .86 / mots.width, 320 / mots.height));
    for (const o of [fond, mots]) { const e = o.scale; o.setScale(0); this.tweens.add({ targets: o, scale: e, delay: 900, duration: 300, ease: 'Back.easeOut' }); }

    NM.texte(this, m, 80, 'NUIT SAUVÉE !', '#ffe066', 16, 5.5);
    const { score = 0, record } = this.donnees;
    const points = NM.texte(this, xb, 955 - (NM.tactile ? 170 : 0), `SCORE ${NM.score.ecrire(score)}`, '#ffffff', 16, 4);
    NM.texte(this, xb, points.y + 70, record ? 'NOUVEAU RECORD !' : `Record : ${NM.score.ecrire(NM.score.record())}`, record ? '#5cff7a' : '#f4e9c8', 12, 2.6);
    NM.texte(this, xb, 660, `${texte}\n${NM.difficultes[choix.difficulte ?? 1].nom}`, '#f4e9c8', 12, 2).setWordWrapWidth(large / 2);
    const apres = !!NM.listeMondes[choix.monde + 1] || !!NM.listeMondes[choix.monde].photo;
    this.invite = NM.texte(this, xb, 800 - (NM.tactile ? 40 : 0), apres ? (NM.tactile ? "Touche l'écran pour continuer" : 'A pour continuer, B pour changer de chat') : NM.tactile ? "Touche l'écran pour rejouer" : 'A pour rejouer, B pour changer de chat', '#ffe066', 11, 2.4).setVisible(false);
    if (NM.tactile) NM.texte(this, xb, 975, 'Changer de chat', '#6fe6ff', 12, 3).setInteractive().on('pointerdown', () => NM.entrees.presser('esquive'));
    /* Des étincelles de gloire */
    this.add.particles(x, 500, 'etincelle', { x: { min: -380, max: 380 }, y: { min: -380, max: 300 }, lifespan: 900, frequency: 70, scale: { start: 4, end: 0 }, tint: [0xfffadc, 0xffe066, 0xff90e0] });

    /* La musique revient une fois la fanfare finie */
    const musique = NM.listeMondes[choix.monde].musique;
    this.time.delayedCall(2600, () => NM.sons.musique(musique));
    this.events.once('shutdown', () => NM.sons.musique(musique));

    this.t = 0; this.parti = false;
    this.input.on('pointerdown', () => NM.entrees.presser('valider'));
    NM.entrees.vider();
  }

  update(_, ms) {
    const e = NM.entrees.lire();
    this.t += ms / 1000;
    /* Un court délai, pour qu'un appui du combat ne fasse pas disparaître l'image aussitôt */
    if (this.parti || this.t < 2) return;
    this.invite.setVisible(true);
    if (!e.esquive && !e.valider) return;
    this.parti = true;
    const { choix, bilan } = this.donnees, apres = !!NM.listeMondes[choix.monde + 1];
    /* Les mondes qui ont leur photo la montrent avant de continuer ou de changer de chat */
    const suite = NM.listeMondes[choix.monde].photo ? (e.valider ? 'photo-continuer' : 'photo-choix') : !e.valider ? 'choix' : apres ? 'diplome' : 'rejouer';
    if (e.valider) NM.sons.jouer('valider');
    if (bilan && NM.score.qualifie(bilan.score)) this.scene.start('Classement', { choix, bilan, suite, etat: this.donnees.suite });
    else if (suite.startsWith('photo')) this.scene.start('Diplome', { choix, photo: NM.listeMondes[choix.monde].photo, apres: suite.split('-')[1], etat: this.donnees.suite });
    else if (suite === 'diplome') this.scene.start('Diplome', { choix, etat: this.donnees.suite });
    else if (suite === 'rejouer') this.scene.start('Combat', { ...choix, piece: 0, etat: choix.depart ?? null });
    else this.scene.start('Choix');
  }
};
