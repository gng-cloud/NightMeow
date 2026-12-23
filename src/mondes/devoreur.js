/* Monde 6, le dernier : la nuit du Dévoreur. Coupure de courant, le dormeur est enlevé, et le chat le poursuit : le jardin,
   l'entrée, le salon, la chambre, puis le monde des rêves. Personne à veiller : seuls les cœurs du chat comptent.
   Chaque pièce reprend les spectres d'un ancien monde. Même principe que le monde 1 : voir src/mondes/examen.js.
   `musique` par pièce : la poursuite monte d'un palier à chaque zone. */
NM.mondes.devoreur = {
  nom: 'La nuit du Dévoreur',
  cinematique: NM.cinematiques.devoreur, musique: 'nuit1', musiqueBoss: 'boss-nuit',
  dormeur: false,
  pieces: [{
    nom: 'Le jardin noir', decor: 'jardinNoir', musique: 'nuit1',
    vagues: [{ chauvesouris: 4, corbeau: 3, luciole: 1 }, { corbeau: 4, taupe: 3, citrouille: 1 }, { chauvesouris: 4, corbeau: 4, taupe: 2, citrouille: 2, luciole: 1 }],
    groupes: [4, 5, 6], patience: 11, rythme: .15, ensemble: 11,
    renfort: [1.4, 1.55, 1.7], allure: [1.2, 1.25, 1.3],
  }, {
    nom: "L'entrée noire", decor: 'entreeNoire', musique: 'nuit2',
    vagues: [{ carie: 5, seringue: 2 }, { carie: 5, roulette: 2, miroir: 2, dentier: 1 }, { carie: 6, roulette: 2, seringue: 2, plaque: 2, dentier: 1 }],
    groupes: [4, 5, 6], patience: 11, rythme: .15, ensemble: 12,
    renfort: [1.6, 1.7, 1.8], allure: [1.22, 1.27, 1.3],
  }, {
    nom: 'Le salon éteint', decor: 'salonNoir', musique: 'nuit3',
    vagues: [{ copie: 6, stylo: 2, manuels: 1 }, { copie: 7, reveil: 3, stylo: 3 }, { copie: 8, reveil: 3, stylo: 3, manuels: 2 }],
    groupes: [5, 6, 7], patience: 11, rythme: .15, ensemble: 13,
    renfort: [1.8, 1.9, 2], allure: [1.27, 1.32, 1.35],
  }, {
    nom: 'La chambre vide', decor: 'chambreNoire', musique: 'nuit4',
    /* Un mélange, avec ceux de la cave et du grenier */
    vagues: [{ araignee: 2, fantome: 4, mite: 4, poupee: 2 }, { fantome: 3, serpilliere: 1, mannequin: 2, manteau: 2, boiteamusique: 1, mite: 4 }, { araignee: 2, fantome: 3, mygale: 1, poupee: 3, mannequin: 2, manteau: 2, boiteamusique: 1 }],
    groupes: [5, 6, 7], patience: 11, rythme: .15, ensemble: 13,
    renfort: [1.95, 2.05, 2.15], allure: [1.3, 1.35, 1.38],
    portail: true,
  }, {
    nom: 'Le monde des rêves', decor: 'abime', vagues: [], renfort: [2], allure: [1.3], boss: 'devoreur',
  }],
};
