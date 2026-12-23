/* Monde 1 : le cauchemar de l'examen. Le prototype n'a que la chambre ; cuisine, salon et boss viendront ici. */
NM.mondes.examen = {
  nom: "Le cauchemar de l'examen",
  cinematique: null, boss: null, musique: 'gardien',
  pieces: [{
    nom: 'Chambre', decor: 'chambre',
    vagues: [
      { copie: 5 },
      { copie: 5, stylo: 2, reveil: 1 },
      { copie: 4, reveil: 3, stylo: 2, manuels: 1 },
      { copie: 5, manuels: 3, reveil: 2, stylo: 2 },
    ],
    rythme: .8, /* secondes entre deux arrivées */
  }],
};
