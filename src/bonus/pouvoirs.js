/* Les pouvoirs offerts aux chats : un nouveau tous les deux niveaux, gardé pour toute la suite. Le premier arrive donc avant
   la cave (niveau 3), le suivant arrivera avant le niveau 5. PROPOSITIONS : à valider.
   Pour en ajouter un : une entrée à la suite dans la liste du chat, et son effet dans le moteur sous la même `cle`. */
NM.aidePouvoir = bouton => NM.tactile ? `Bouton « ${bouton} »` : 'Touche F, ou LB / RB à la manette';
NM.pouvoirs = {
  bouboule: [{ cle: 'geant', nom: 'Gros Matou', texte: 'Il devient géant\net écrase tout !', aide: NM.aidePouvoir('Géant') }],
  sidonie: [{ cle: 'chercheuses', nom: 'Pelotes chercheuses', texte: 'Une volée de pelotes enflammées\npoursuit les spectres !', aide: NM.aidePouvoir('Chercheuses') }],
  plume: [{ cle: 'cafe', nom: 'Traînée de café', texte: 'Sa traînée de café en feu\nbrûle les spectres !', aide: NM.aidePouvoir('Traînée') }],
};
/* Ceux que ce chat possède dans ce monde (0 = premier niveau) */
NM.pouvoirsDe = (chat, monde) => NM.pouvoirs[chat].slice(0, Math.floor(monde / 2));
/* Les pouvoirs qui se déclenchent avec un bouton : durée et recharge en secondes. */
NM.ACTIFS = {
  geant: { nom: 'Gros Matou', bouton: 'Géant', duree: 6, recharge: 20 },
  chercheuses: { nom: 'Pelotes chercheuses', bouton: 'Chercheuses', duree: .8, recharge: 14 },
  cafe: { nom: 'Traînée de café', bouton: 'Traînée', duree: 5, recharge: 12 },
};
/* Le géant : taille du dessin, et ce qu'il ajoute à ses coups */
NM.GEANT = { taille: 2.1, degats: 1.4, portee: 1.4 };
