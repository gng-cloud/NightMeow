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
        ajouter('portrait-' + cle, f.dessinerPortrait()); ajouter('pouce-' + cle, NM.dessinerPouce(cle));
        Object.entries(f.dessinerObjets?.() ?? {}).forEach(([n, c]) => ajouter(n, c));
      }),
      ...Object.entries(NM.spectres).map(([cle, f]) => () => {
        const [w, h] = f.toile ?? [130, 150], [c, q] = NM.dessin.toile(w, h); NM.dessin.cible(q); f.dessiner(q, w / 2, h / 2); ajouter('spectre-' + cle, c);
      }),
      () => Object.entries(NM.objets).forEach(([cle, [w, h, f]]) => { const [c, q] = NM.dessin.toile(w, h); NM.dessin.cible(q); f(); ajouter(cle, c); }),
      () => Object.entries(NM.bonus).forEach(([cle, f]) => { const [c, q] = NM.dessin.toile(26, 26); NM.dessin.cible(q); f.dessiner(); ajouter('bonus-' + cle, c); }),
      () => Object.entries(NM.iconesAmeliorations).forEach(([cle, f]) => { const [c, q] = NM.dessin.toile(26, 26); NM.dessin.cible(q); f(); ajouter('amelio-' + cle, c); }),
      ...Object.entries(NM.decors).map(([cle, d]) => () => {
        const { fond, images } = d.dessiner();
        ajouter('decor-' + cle, fond); d.images = images.map(m => { ajouter(`decor-${cle}-${m.nom}`, m.canvas); return { nom: m.nom, x: m.x, y: m.y, pied: m.pied }; });
      }),
    ];
    this.textures.once('addtexture-logo', () => { logo = true; });
    let logo = false;
    this.textures.addBase64('logo', NM.logo);
    this.time.addEvent({ delay: 20, loop: true, callback: () => { const e = etapes.shift(); if (e) e(); else if (logo) { t.destroy(); this.scene.start(NM.essai ? 'Choix' : 'Intro'); } } });
  }
};

/* Pose le décor d'une pièce dans une scène : sol, meubles triés, lampe, voile. Rend les images des meubles par nom. */
NM.poserDecor = (scene, cle, decalages = {}) => {
  const d = NM.decors[cle], images = {};
  const sol = scene.add.image(0, 0, 'decor-' + cle).setOrigin(0).setScale(d.echelle).setDepth(NM.PROF.sol);
  for (const m of d.images) {
    const [dx, dy] = decalages[m.nom] ?? [0, 0];
    images[m.nom] = scene.add.image(m.x + dx, m.y + dy, `decor-${cle}-${m.nom}`).setOrigin(0).setScale(d.echelle).setDepth(m.pied + dy);
    images[m.nom].y0 = m.y + dy;
  }
  /* Courant coupé : tout est bleu nuit, et la lampe reste éteinte */
  if (d.obscur) [sol, ...Object.values(images)].forEach(i => i.setTint(0x55538f));
  const lampe = scene.add.image(d.lampe.x, d.lampe.y, 'halo').setTint(0xff9a40).setScale(6).setAlpha(.34).setBlendMode('ADD').setDepth(NM.PROF.effets - 2).setVisible(!d.obscur);
  scene.tweens.add({ targets: lampe, alpha: .25, scale: 5.7, duration: 1300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  scene.add.image(0, 0, 'voile').setOrigin(0).setScale(3).setDepth(NM.PROF.voile);
  return images;
};
