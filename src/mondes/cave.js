/* Monde 3 : le cauchemar de la cave. L'escalier, la réserve de bocaux, puis la chambre et le portail vers la vieille chaudière.
   Même principe que le monde 1 : voir src/mondes/examen.js pour le sens de chaque réglage. */
NM.mondes.cave = {
  nom: 'Le cauchemar de la cave',
  /* Musiques provisoires, celles du monde 1, en attendant que les nouvelles soient choisies */
  cinematique: NM.cinematiques.cave, musique: 'examen', musiqueBoss: 'boss',
  /* La photo dans la cave rangée, après la victoire */
  photo: 'cave',
  pieces: [{
    nom: 'Escalier', decor: 'escalier',
    vagues: [{ fantome: 5 }, { fantome: 5, araignee: 2 }, { fantome: 6, araignee: 2, serpilliere: 1 }, { fantome: 6, araignee: 3, serpilliere: 1 }],
    groupes: [3, 4, 5, 6], patience: 11, rythme: .15, ensemble: 11, fragilite: .75,
    renfort: [1.15, 1.2, 1.3, 1.4], allure: [1.1, 1.15, 1.2, 1.25],
  }, {
    nom: 'Réserve', decor: 'reserve',
    vagues: [{ fantome: 5, serpilliere: 2 }, { fantome: 6, araignee: 4 }, { fantome: 6, araignee: 3, serpilliere: 2 }, { fantome: 7, araignee: 4, serpilliere: 2 }],
    groupes: [4, 5, 6, 7], patience: 11, rythme: .15, ensemble: 12, fragilite: .75,
    renfort: [1.45, 1.55, 1.65, 1.75], allure: [1.2, 1.25, 1.25, 1.3],
  }, {
    nom: 'Chambre', decor: 'chambre',
    vagues: [{ fantome: 8, araignee: 4, serpilliere: 2 }, { fantome: 9, araignee: 4, serpilliere: 3 }],
    groupes: [6, 7], patience: 11, rythme: .15, ensemble: 13, fragilite: .75,
    renfort: [1.85, 2], allure: [1.3, 1.35],
    portail: true,
  }, {
    nom: 'Le monde des rêves', decor: 'chaufferie', vagues: [], renfort: [1.95], allure: [1.3], boss: 'chaudiere',
  }],
};
