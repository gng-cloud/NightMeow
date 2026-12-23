/* Les pouvoirs offerts aux chats : un nouveau tous les deux niveaux, gardé pour toute la suite. Le premier arrive donc avant
   la cave (niveau 3), le suivant arrivera avant le niveau 5. PROPOSITIONS : à valider.
   Pour en ajouter un : une entrée à la suite dans la liste du chat, et son effet dans le moteur sous la même `cle`. */
NM.pouvoirs = {
  bouboule: [{ cle: 'geant', nom: 'Gros Matou', texte: 'Il devient géant\net écrase tout !', aide: NM.tactile ? 'Bouton « Géant »' : 'Touche F, ou LB / RB à la manette' }],
  sidonie: [{ cle: 'chercheuses', nom: 'Pelotes chercheuses', texte: 'Ses pelotes poursuivent\nles spectres !', aide: 'Toujours actif' }],
  plume: [{ cle: 'cafe', nom: 'Traînée de café', texte: 'Sa traînée de café\nralentit les spectres !', aide: 'Toujours actif' }],
};
/* Ceux que ce chat possède dans ce monde (0 = premier niveau) */
NM.pouvoirsDe = (chat, monde) => NM.pouvoirs[chat].slice(0, Math.floor(monde / 2));
/* Le géant : durée et recharge en secondes, taille du dessin, et ce qu'il ajoute à ses coups */
NM.GEANT = { duree: 6, recharge: 20, taille: 2.1, degats: 1.4, portee: 1.4 };
