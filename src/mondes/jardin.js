/* Monde 4 : le cauchemar du jardin. Le jardin de nuit, le potager, puis la chambre et le portail vers l'épouvantail.
   Musiques : celles du monde 1 en attendant le choix (voir propositions/).
   Même principe que le monde 1 : voir src/mondes/examen.js pour le sens de chaque réglage. */
NM.mondes.jardin = {
  nom: 'Le cauchemar du jardin',
  cinematique: NM.cinematiques.jardin, musique: 'examen', musiqueBoss: 'boss',
  /* La photo au jardin, en plein soleil, après la victoire */
  photo: 'jardin',
  pieces: [{
    nom: 'Jardin de nuit', decor: 'jardin',
    vagues: [{ chauvesouris: 4, corbeau: 3 }, { chauvesouris: 4, corbeau: 4, luciole: 1 }, { chauvesouris: 5, corbeau: 4, citrouille: 1 }, { chauvesouris: 5, corbeau: 5, luciole: 2, citrouille: 1 }],
    groupes: [3, 4, 5, 6], patience: 11, rythme: .15, ensemble: 11, fragilite: .75,
    renfort: [1.2, 1.25, 1.35, 1.45], allure: [1.1, 1.15, 1.2, 1.25],
  }, {
    nom: 'Potager', decor: 'potager',
    vagues: [{ taupe: 3, chauvesouris: 4 }, { taupe: 3, citrouille: 2, corbeau: 3 }, { taupe: 4, citrouille: 2, chauvesouris: 4, luciole: 1 }, { taupe: 4, citrouille: 3, corbeau: 4, luciole: 2 }],
    groupes: [4, 5, 6, 7], patience: 11, rythme: .15, ensemble: 11, fragilite: .75,
    renfort: [1.5, 1.6, 1.7, 1.8], allure: [1.2, 1.25, 1.25, 1.3],
  }, {
    nom: 'Chambre', decor: 'chambre',
    vagues: [{ corbeau: 5, chauvesouris: 5, taupe: 2, citrouille: 2 }, { corbeau: 5, chauvesouris: 6, taupe: 3, citrouille: 2, luciole: 2 }],
    groupes: [6, 7], patience: 11, rythme: .15, ensemble: 13, fragilite: .75,
    renfort: [1.9, 2.05], allure: [1.3, 1.35],
    portail: true,
  }, {
    nom: 'Le monde des rêves', decor: 'champ', vagues: [], renfort: [1.95], allure: [1.3], boss: 'epouvantail',
  }],
};
