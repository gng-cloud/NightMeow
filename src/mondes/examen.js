/* Monde 1 : le cauchemar de l'examen. La cuisine, le salon, puis la chambre où le Prof s'en prend au dormeur.
   Chaque pièce a ses vagues. `renfort` multiplie la vie des spectres et `allure` leur vitesse, vague par vague.
   Ils arrivent en groupes : le suivant vient quand il ne reste que deux spectres, ou au bout de `patience` secondes.
   `fragilite` : plus c'est haut, plus chaque coup sur le dormeur fait baisser son sommeil, qui ne remonte jamais. */
NM.mondes.examen = {
  nom: "Le cauchemar de l'examen",
  cinematique: NM.cinematiques.examen, musique: 'examen',
  pieces: [{
    nom: 'Cuisine', decor: 'cuisine',
    vagues: [{ copie: 5 }, { copie: 5, stylo: 2 }, { copie: 6, reveil: 2, stylo: 1 }, { copie: 7, reveil: 2, stylo: 2 }],
    groupes: [3, 4, 5, 6], patience: 11, rythme: .15, ensemble: 11, fragilite: .75,
    renfort: [1, 1.05, 1.15, 1.25], allure: [1.05, 1.1, 1.15, 1.2],
  }, {
    nom: 'Salon', decor: 'salon',
    vagues: [{ copie: 5, manuels: 1 }, { copie: 5, reveil: 3, stylo: 2 }, { copie: 6, manuels: 2, stylo: 3 }, { copie: 8, reveil: 3, stylo: 2, manuels: 2 }],
    groupes: [4, 5, 6, 7], patience: 11, rythme: .15, ensemble: 13, fragilite: .75,
    renfort: [1.35, 1.45, 1.55, 1.7], allure: [1.15, 1.2, 1.25, 1.3],
  }, {
    nom: 'Chambre', decor: 'chambre',
    vagues: [{ copie: 7, reveil: 3, stylo: 2, manuels: 1 }, { copie: 8, reveil: 4, stylo: 3, manuels: 2 }],
    groupes: [6, 7], patience: 11, rythme: .15, ensemble: 13, fragilite: .75,
    renfort: [1.8, 1.95], allure: [1.3, 1.35],
    /* La porte de la chambre est un portail vers le rêve */
    portail: true,
  }, {
    /* Le boss, seul dans le monde des rêves. `renfort` et `allure` valent pour les copies qu'il appelle. */
    nom: 'Le monde des rêves', decor: 'reves', vagues: [], renfort: [1.9], allure: [1.3], boss: 'prof',
  }],
};
