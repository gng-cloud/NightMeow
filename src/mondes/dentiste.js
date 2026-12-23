/* Monde 2 : le cauchemar du dentiste. L'entrée, la salle de bain, puis la chambre et le portail vers Docteur Quenotte.
   Même principe que le monde 1 : voir src/mondes/examen.js pour le sens de chaque réglage. */
NM.mondes.dentiste = {
  nom: 'Le cauchemar du dentiste',
  cinematique: NM.cinematiques.dentiste, musique: 'dentiste', musiqueBoss: 'boss-dentiste',
  /* La photo aux dents qui brillent, après la victoire */
  photo: 'sourire',
  pieces: [{
    nom: 'Entrée', decor: 'entree',
    vagues: [{ carie: 5 }, { carie: 5, seringue: 2 }, { carie: 5, roulette: 2, seringue: 1 }, { carie: 6, roulette: 2, seringue: 2, miroir: 1 }],
    groupes: [3, 4, 5, 6], patience: 11, rythme: .15, ensemble: 11, fragilite: .75,
    renfort: [1.05, 1.1, 1.2, 1.3], allure: [1.05, 1.1, 1.15, 1.2],
  }, {
    nom: 'Salle de bain', decor: 'salledebain',
    vagues: [{ carie: 5, plaque: 1 }, { carie: 4, miroir: 3, dentier: 1 }, { carie: 5, plaque: 2, dentier: 2 }, { carie: 6, dentier: 2, miroir: 2, plaque: 2 }],
    groupes: [4, 5, 6, 7], patience: 11, rythme: .15, ensemble: 12, fragilite: .75,
    renfort: [1.35, 1.45, 1.5, 1.6], allure: [1.15, 1.2, 1.25, 1.25],
  }, {
    nom: 'Chambre', decor: 'chambre',
    vagues: [{ carie: 6, roulette: 2, seringue: 2, dentier: 1 }, { carie: 6, roulette: 2, seringue: 2, miroir: 2, dentier: 1, plaque: 1 }],
    groupes: [6, 7], patience: 11, rythme: .15, ensemble: 13, fragilite: .75,
    renfort: [1.7, 1.85], allure: [1.25, 1.3],
    portail: true,
  }, {
    nom: 'Le monde des rêves', decor: 'cabinet', vagues: [], renfort: [1.8], allure: [1.25], boss: 'dentiste',
  }],
};
