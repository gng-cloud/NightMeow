/* Dessine toutes les images du jeu, une étape par image pour ne pas figer la page. */
NM.scenes.Chargement = class extends Phaser.Scene {
  constructor() { super('Chargement'); }
  create() {
    const t = NM.texte(this, NM.ecran.l / 2, NM.H / 2, 'Extinction des feux...', '#8a80b8');
    const ajouter = (cle, canvas) => this.textures.addCanvas(cle, canvas);
    const etapes = [
      () => Object.entries(NM.dessinerEffets()).forEach(([n, c]) => ajouter(n, c)),
      ...NM.listeChats.map(cle => () => {
        const f = NM.chats[cle];
        for (const [dir, anims] of Object.entries(f.dessinerImages())) for (const [anim, images] of Object.entries(anims)) images.forEach((c, i) => ajouter(`${cle}-${dir}-${anim}-${i}`, c));
        ajouter('portrait-' + cle, f.dessinerPortrait());
        Object.entries(f.dessinerObjets?.() ?? {}).forEach(([n, c]) => ajouter(n, c));
      }),
      ...Object.entries(NM.spectres).map(([cle, f]) => () => {
        const [c, q] = NM.dessin.toile(130, 150); NM.dessin.cible(q); f.dessiner(q, 65, 75); ajouter('spectre-' + cle, c);
      }),
      () => Object.entries(NM.bonus).forEach(([cle, f]) => { const [c, q] = NM.dessin.toile(26, 26); NM.dessin.cible(q); f.dessiner(); ajouter('bonus-' + cle, c); }),
      ...Object.entries(NM.decors).map(([cle, d]) => () => {
        const { fond, meubles } = d.dessiner();
        ajouter('decor-' + cle, fond); d.meubles = meubles.map(m => { ajouter(`decor-${cle}-${m.nom}`, m.canvas); return { nom: m.nom, x: m.x, y: m.y, pied: m.pied }; });
      }),
    ];
    this.textures.once('addtexture-logo', () => { logo = true; });
    let logo = false;
    this.textures.addBase64('logo', NM.logo);
    this.time.addEvent({ delay: 20, loop: true, callback: () => { const e = etapes.shift(); if (e) e(); else if (logo) { t.destroy(); this.scene.start('Accueil'); } } });
  }
};

/* Pose le décor d'une pièce dans une scène : sol, meubles triés, lampe, voile. Rend les images des meubles par nom. */
NM.poserDecor = (scene, cle) => {
  const d = NM.decors[cle], images = {};
  scene.add.image(0, 0, 'decor-' + cle).setOrigin(0).setScale(d.echelle).setDepth(NM.PROF.sol);
  for (const m of d.meubles) images[m.nom] = scene.add.image(m.x, m.y, `decor-${cle}-${m.nom}`).setOrigin(0).setScale(d.echelle).setDepth(m.pied);
  const lampe = scene.add.image(d.lampe.x, d.lampe.y, 'halo').setTint(0xff9a40).setScale(6).setAlpha(.34).setBlendMode('ADD').setDepth(NM.PROF.effets - 2);
  scene.tweens.add({ targets: lampe, alpha: .25, scale: 5.7, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  scene.add.image(0, 0, 'voile').setOrigin(0).setScale(3).setDepth(NM.PROF.voile);
  return images;
};
