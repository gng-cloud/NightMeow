/* Les pouvoirs offerts aux chats : un nouveau tous les deux niveaux, gardé pour toute la suite. Le premier arrive donc avant
   la cave (niveau 3), le second avant le niveau 5 (ceux-là choisis par
   Gilbert). Le premier se déclenche avec F, le second avec G.
   Pour en ajouter un : une entrée à la suite dans la liste du chat, et son effet dans le moteur sous la même `cle`. */
NM.aidePouvoir = (bouton, rang = 0) => NM.tactile ? `Bouton « ${bouton} »` : rang ? 'Touche G, ou RB à la manette' : 'Touche F, ou LB à la manette';
NM.pouvoirs = {
  bouboule: [{ cle: 'geant', nom: 'Gros Matou', details: ["Bouboule devient un chat-ours géant qui écrase les spectres sous ses pattes.", "Tant qu'il est géant, rien ne peut le blesser."] },
    { cle: 'onde', nom: 'Onde de choc', details: ["Il frappe le sol de toutes ses forces : une onde part tout autour de lui.", "De grandes flammes jaillissent : les spectres sont brûlés, repoussés et sonnés."] }],
  sidonie: [{ cle: 'chercheuses', nom: 'Pelotes chercheuses', details: ["Dix pelotes enflammées jaillissent tout autour de Sidonie.", "Elles poursuivent les spectres jusqu'à les toucher et y mettent le feu."] },
    { cle: 'double', nom: 'Double pelote', details: ["Pendant 8 secondes, Sidonie lance toute seule des paires de pelotes enflammées.", "Elles visent le spectre le plus proche, et tes propres lancers sont doublés."] }],
  plume: [{ cle: 'cafe', nom: 'Traînée de café', details: ["En courant, Plume laisse derrière lui une traînée de café en feu.", "Tout spectre qui passe dessus brûle, et l'encre s'évapore."] },
    { cle: 'dash', nom: 'Dash enflammé', details: ["Plume prend feu et file tout seul partout dans la pièce, à toute vitesse.", "Il enflamme tout ce qu'il touche, et ne craint rien pendant sa course."] }],
};
/* Ceux que ce chat possède dans ce monde (0 = premier niveau) */
NM.pouvoirsDe = (chat, monde) => NM.pouvoirs[chat].slice(0, Math.floor(monde / 2));
/* Les pouvoirs qui se déclenchent avec un bouton : durée et recharge en secondes. */
NM.ACTIFS = {
  geant: { nom: 'Gros Matou', bouton: 'Géant', duree: 6, recharge: 20 },
  chercheuses: { nom: 'Pelotes chercheuses', bouton: 'Chercheuses', duree: .8, recharge: 14 },
  cafe: { nom: 'Traînée de café', bouton: 'Traînée', duree: 5, recharge: 12 },
  onde: { nom: 'Onde de choc', bouton: 'Onde', duree: .5, recharge: 12 },
  double: { nom: 'Double pelote', bouton: 'Double', duree: 8, recharge: 16 },
  dash: { nom: 'Dash enflammé', bouton: 'Feu', duree: 3, recharge: 14 },
};
/* Le géant : taille du dessin, et ce qu'il ajoute à ses coups */
NM.GEANT = { taille: 2.1, degats: 1.4, portee: 1.4 };
