/* Monde 1 : le cauchemar de l'examen. Le prototype n'a que la chambre ; cuisine, salon et boss viendront ici. */
NM.mondes.examen = {
  nom: "Le cauchemar de l'examen",
  cinematique: null, boss: null, musique: 'examen',
  pieces: [{
    nom: 'Chambre', decor: 'chambre',
    /* Toujours plus de spectres : 5, 8, 10, 12, 14, 16, 19 puis 22 */
    vagues: [
      { copie: 5 },
      { copie: 5, stylo: 2, reveil: 1 },
      { copie: 4, reveil: 3, stylo: 2, manuels: 1 },
      { copie: 5, manuels: 2, reveil: 3, stylo: 2 },
      { copie: 7, reveil: 3, stylo: 3, manuels: 1 },
      { copie: 7, manuels: 3, stylo: 3, reveil: 3 },
      { copie: 9, reveil: 5, stylo: 3, manuels: 2 },
      { copie: 10, manuels: 4, reveil: 4, stylo: 4 },
    ],
    /* Ils arrivent en groupes, de plus en plus gros. Le groupe suivant vient quand il ne reste que deux spectres,
       ou au bout de `patience` secondes. */
    groupes: [3, 4, 5, 6, 6, 7, 7, 8],
    patience: 11,
    fragilite: 1.2, /* plus c'est haut, plus chaque coup sur le dormeur fait baisser son sommeil */
    /* Points de vie des spectres, vague par vague : ils suivent les bonus que le chat accumule */
    renfort: [1, 1.1, 1.25, 1.4, 1.6, 1.8, 2, 2.3],
    /* Vitesse des spectres, vague par vague */
    allure: [1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4],
    rythme: .15, /* secondes entre deux arrivées d'un même groupe */
    ensemble: 13, /* spectres présents en même temps, au plus */
  }],
};
