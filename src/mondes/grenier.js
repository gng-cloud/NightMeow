/* Monde 5 : le cauchemar du grenier. L'escalier du grenier, le coin des vieux jouets, puis la chambre et le portail vers
   le vieux coffre. Même principe que le monde 1 : voir src/mondes/examen.js pour le sens de chaque réglage. */
NM.mondes.grenier = {
  nom: 'Le cauchemar du grenier',
  /* En attendant que les musiques du niveau 5 soient choisies (propositions/), il reprend celles du niveau 3 */
  cinematique: NM.cinematiques.grenier, musique: 'cave', musiqueBoss: 'boss-cave',
  /* La photo dans le grenier impeccable, après la victoire */
  photo: 'grenier',
  pieces: [{
    nom: 'Escalier du grenier', decor: 'combles',
    vagues: [{ mite: 6, poupee: 2 }, { mite: 6, poupee: 3, manteau: 1 }, { mite: 7, poupee: 3, manteau: 2 }, { mite: 7, poupee: 4, manteau: 2, mannequin: 1 }],
    groupes: [3, 4, 5, 6], patience: 11, rythme: .15, ensemble: 11, fragilite: .75,
    renfort: [1.3, 1.35, 1.45, 1.55], allure: [1.12, 1.17, 1.22, 1.27],
  }, {
    nom: 'Vieux jouets', decor: 'jouets',
    vagues: [{ poupee: 4, mannequin: 2 }, { poupee: 4, boiteamusique: 1, mite: 5 }, { poupee: 4, mygale: 1, mannequin: 2, mite: 4 }, { poupee: 5, mygale: 2, boiteamusique: 1, mannequin: 2 }],
    groupes: [4, 5, 6, 7], patience: 11, rythme: .15, ensemble: 11, fragilite: .75,
    renfort: [1.6, 1.7, 1.8, 1.9], allure: [1.22, 1.27, 1.27, 1.32],
  }, {
    nom: 'Chambre', decor: 'chambre',
    vagues: [{ mite: 7, poupee: 3, manteau: 2, mannequin: 2 }, { mite: 6, poupee: 3, mygale: 1, manteau: 2, boiteamusique: 1, mannequin: 2 }],
    groupes: [6, 7], patience: 11, rythme: .15, ensemble: 13, fragilite: .75,
    renfort: [2, 2.15], allure: [1.32, 1.37],
    portail: true,
  }, {
    nom: 'Le monde des rêves', decor: 'champ', vagues: [], renfort: [2.05], allure: [1.32], boss: 'coffre',
  }],
};
