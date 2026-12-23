/* Taille de l'écran de jeu. La hauteur vaut toujours 1080 ; sur téléphone, la largeur suit la forme de l'écran
   pour le remplir sans bandes noires. La pièce, elle, mesure toujours NM.L x NM.H. */
NM.ecran = {
  l: NM.L, zoom: 1,
  /* Marges à laisser aux éléments d'interface : encoche, coins arrondis, barre du bas */
  haut: 0, droite: 0, bas: 0, gauche: 0,

  mesurer() {
    if (!NM.tactile) return false;
    const w = innerWidth, h = innerHeight;
    if (!w || !h || h > w) return false; /* en portrait, la page demande de tourner le téléphone */
    const s = getComputedStyle(document.getElementById('marges')), k = NM.H / h, m = c => Math.round(parseFloat(s['padding' + c]) * k) || 0;
    const neuf = { l: Phaser.Math.Clamp(Math.round(w * k), 1440, 3000), haut: m('Top'), droite: m('Right'), bas: m('Bottom'), gauche: m('Left') };
    /* Assez près pour que la pièce couvre toute la largeur */
    neuf.zoom = Math.max(1.25, neuf.l / NM.L);
    const change = Object.keys(neuf).some(c => neuf[c] !== this[c]);
    Object.assign(this, neuf);
    return change;
  },

  /* Rotation, barres de Safari qui apparaissent ou disparaissent : on remesure et les scènes se replacent */
  suivre(jeu) {
    const ajuster = () => {
      if (!this.mesurer()) return;
      jeu.scale.setGameSize(this.l, NM.H); jeu.scale.refresh();
      jeu.events.emit('ecran');
    };
    new ResizeObserver(ajuster).observe(document.getElementById('jeu'));
    addEventListener('orientationchange', () => setTimeout(ajuster, 300));
  },

  /* Appelle f à chaque changement, tant que la scène est active */
  ecouter(scene, f) {
    scene.game.events.on('ecran', f);
    scene.events.once('shutdown', () => scene.game.events.off('ecran', f));
  },
};
