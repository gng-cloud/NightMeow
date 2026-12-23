NM.jeu = new Phaser.Game({
  type: Phaser.AUTO, parent: 'jeu', width: NM.L, height: NM.H, backgroundColor: '#05030f', pixelArt: true,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  input: { activePointers: 3 }, audio: { noAudio: true }, banner: false,
  scene: [NM.scenes.Chargement, NM.scenes.Accueil, NM.scenes.Combat, NM.scenes.Affichage],
});
