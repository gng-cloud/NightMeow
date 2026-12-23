/* Bonus laissés par les spectres vaincus, comme les options d'un shoot'em up. Ils durent jusqu'à la fin de la partie.
   Pour en ajouter un : une entrée ici, avec ce qu'un niveau change dans `effet`. Les effets possibles sont
   degats, portee, vitesse et recharge (part ajoutée par niveau), brulure (dégâts par demi-seconde), ou soin (cœurs rendus).
   `annonce` s'affiche en grand quand on le ramasse. Chaque pouvoir se voit aussi sur le chat : voir montrerPouvoirs dans src/jeu/Chat.js. */
(() => {
  const { R, disc, encre } = NM.dessin, { P, E, L } = encre;
  NM.bonus = {
    griffes: { nom: 'Griffes de feu', annonce: 'DÉGÂTS +50 %', effet: { degats: .5, portee: .12, brulure: 1 }, max: 3, poids: 3, couleur: 0xff8c30,
      dessiner() { for (const x of [7, 13, 19]) { P(`M${x - 2} 5 Q${x + 4} 12 ${x - 3} 21 Q${x + 1} 13 ${x - 2} 5 Z`, '#ff8c28', 1.2); L(`M${x} 9 Q${x + 1.5} 13 ${x - 1} 17`, '#ffe066', 1.2); } } },
    patte: { nom: 'Grosse patte', annonce: 'PORTÉE +30 %', effet: { portee: .3 }, max: 3, poids: 3, couleur: 0xffd8a0,
      dessiner() { E(13, 17, 6.5, 5, '#fff2d8', 1.2); for (const [x, y] of [[5.5, 11], [10, 6.5], [16, 6.5], [20.5, 11]]) E(x, y, 2.4, 2.9, '#fff2d8', 1.2); E(13, 17.5, 3.6, 2.6, '#f08898', 0); } },
    croquettes: { nom: 'Croquettes', annonce: 'VITESSE +20 %', effet: { vitesse: .2 }, max: 3, poids: 3, couleur: 0x6fd6ff,
      dessiner() { P('M15 3 L6 15 L12 15 L10 23 L20 10 L14 10 Z', '#6fd6ff', 1.3); L('M14 6 L10 12', '#ffffff', 1.3); } },
    herbe: { nom: 'Herbe à chat', annonce: 'SAUT PRÊT !', effet: { recharge: .6, special: true }, max: 3, poids: 3, couleur: 0x80f080,
      dessiner() { L('M13 23 V11', '#2e8048', 2); P('M13 15 Q3 16 4 7 Q12 7 13 15 Z', '#58c868', 1.2); P('M13 15 Q23 16 22 7 Q14 7 13 15 Z', '#58c868', 1.2); P('M13 11 Q8 6 13 2 Q18 6 13 11 Z', '#90f090', 1.2); } },
    coeur: { nom: 'Cœur', annonce: '+1 CŒUR', effet: { soin: 1 }, poids: 3, couleur: 0xff5a78,
      dessiner() { P('M13 21 L4 12 Q2 5 8 5 Q12 5 13 9 Q14 5 18 5 Q24 5 22 12 Z', '#ff5a78', 1.4); disc(8.5, 8.5, 1.8, 1.4, '#ffd0d8'); } },
  };
})();
