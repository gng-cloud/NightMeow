/* Espace commun du jeu. Tous les fichiers rangent leurs éléments dans NM. */
window.NM = {
  L: 1920, H: 1080,
  POLICE: 'Menlo, Consolas, "DejaVu Sans Mono", monospace',
  /* Profondeurs : les personnages et les meubles se trient avec leur y (0 à 1080). */
  PROF: { sol: -10, effetsSol: -5, effets: 1200, voile: 1300, textes: 1400, ecran: 1500 },
  tactile: matchMedia('(pointer: coarse)').matches,
  chats: {}, spectres: {}, decors: {}, mondes: {}, cinematiques: {}, scenes: {}, objets: {},
};

/* Les trois difficultés : nombre de spectres, leurs points de vie, leur vitesse, et ce que le dormeur perd à chaque fois */
NM.difficultes = [
  { nom: 'Petit somme', texte: 'Pour découvrir', nombre: 1, vie: 1.1, allure: 1.03, sommeil: .95, coeurs: 0 },
  { nom: 'Nuit agitée', texte: 'La difficulté normale', nombre: 1.6, vie: 1.8, allure: 1.26, sommeil: 1.55, coeurs: -1 },
  { nom: 'Nuit blanche', texte: 'Pour les bons chats', nombre: 1.9, vie: 2.2, allure: 1.38, sommeil: 1.85, coeurs: -2 },
];

/* Pour essayer sans tout rejouer : ?niveau=2 à 6 ouvre ce niveau après le choix du chat, &salle=4 va droit à sa
   quatrième salle (le boss) ; &salle=diplome, &salle=sourire, &salle=cave, &salle=jardin et &salle=grenier montrent les photos,
   &salle=aube la dernière image, &salle=album l'album de fin. Le monde 6 a cinq salles : le boss est à &salle=5. */
NM.essai = (() => {
  const p = new URLSearchParams(location.search), monde = Number(p.get('niveau')) - 1, salle = p.get('salle');
  return [1, 2, 3, 4, 5].includes(monde) ? { monde, piece: Phaser.Math.Clamp((Number(salle) || 1) - 1, 0, monde === 5 ? 4 : 3), photo: ['diplome', 'sourire', 'cave', 'jardin', 'grenier', 'aube', 'album'].includes(salle) ? salle : null } : null;
})();

/* Texte façon pixel : écrit petit puis agrandi. */
NM.texte = (scene, x, y, contenu, couleur = '#f4e9c8', taille = 12, echelle = 2.5) =>
  scene.add.text(x, y, contenu, {
    fontFamily: NM.POLICE, fontStyle: 'bold', fontSize: taille + 'px', color: couleur, align: 'center',
    stroke: '#1a0c14', strokeThickness: 3,
  }).setOrigin(.5).setScale(echelle);

/* Affichée sur l'accueil. À changer à chaque mise en ligne, avec les ?v= d'index.html, pour que le navigateur ne garde pas l'ancienne version. */
NM.version = '1.51';
