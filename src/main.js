NM.ecran.mesurer();
NM.jeu = new Phaser.Game({
  type: Phaser.AUTO, parent: 'jeu', width: NM.ecran.l, height: NM.H, backgroundColor: '#05030f', pixelArt: true,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  input: { activePointers: 3 }, audio: { noAudio: true }, banner: false,
  scene: [NM.scenes.Chargement, NM.scenes.Intro, NM.scenes.Accueil, NM.scenes.Choix, NM.scenes.Amelioration, NM.scenes.Cinematique, NM.scenes.Pouvoir, NM.scenes.Fierte, NM.scenes.Diplome, NM.scenes.Aube, NM.scenes.Album, NM.scenes.Classement, NM.scenes.Combat, NM.scenes.Affichage],
});
NM.jeu.events.once('ready', () => NM.ecran.suivre(NM.jeu));
