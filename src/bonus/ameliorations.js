/* Les améliorations proposées après chaque salle : le joueur en choisit une parmi trois. Elles durent jusqu'à la fin de la partie.
   Une entrée : nom, texte (ce qu'elle fait), icone (image), possible(partie) et appliquer(partie).
   `partie` est ce que le chat garde d'une salle à l'autre : vie, coeursPlus, niveaux, jauge, sommeil, calme, ronron, dashs. */
(() => {
  const niveau = (cle, texte) => ({
    nom: NM.bonus[cle].nom, texte, icone: 'bonus-' + cle,
    possible: (p, chat) => (p.niveaux[cle] ?? 0) < NM.bonus[cle].max,
    appliquer: p => { p.niveaux[cle] = (p.niveaux[cle] ?? 0) + 1; },
  });
  NM.ameliorations = [
    niveau('griffes', 'Dégâts +20 %\net les spectres brûlent'),
    niveau('patte', 'Portée\n+10 %'),
    niveau('croquettes', 'Vitesse\n+20 %'),
    niveau('herbe', 'Attaque spéciale\nrechargée bien plus vite'),
    { nom: 'Neuf vies', texte: '+1 cœur au maximum\net tous les cœurs rendus', icone: 'bonus-coeur', possible: p => p.coeursPlus < 2, appliquer: (p, chat) => { p.coeursPlus++; p.vie = chat.vie + p.coeursPlus; } },
    { nom: 'Boules Quies', texte: 'Le sommeil baisse\n30 % moins vite', icone: 'amelio-quies', possible: p => p.calme < 1, appliquer: p => { p.calme++; } },
    { nom: 'Ronron', texte: 'La jauge du coup ultime\nmonte 40 % plus vite', icone: 'amelio-ronron', possible: p => p.ronron < 2, appliquer: p => { p.ronron++; } },
    { nom: 'Sieste éclair', texte: '+1 dash\nd\'affilée', icone: 'amelio-dash', possible: p => p.dashs < 1, appliquer: p => { p.dashs++; } },
  ];
  /* Images des améliorations qui n'ont pas de bonus correspondant */
  const { disc, encre } = NM.dessin, { P, E, L } = encre;
  NM.iconesAmeliorations = {
    quies() { E(9, 14, 5, 7.5, '#ffb050'); E(19, 11, 5, 7.5, '#ffb050'); disc(7.5, 11, 1.5, 2, '#ffe0a0'); disc(17.5, 8, 1.5, 2, '#ffe0a0'); },
    ronron() { E(13, 13, 9, 9, '#ff60d0'); L('M8 10 q5 -5 10 0 M7 15 q6 5 12 0', '#ffe0f8', 1.6); },
    dash() { for (const [x, c] of [[4, '#4870c0'], [10, '#90c8ff']]) P(`M${x} 5 L${x + 11} 13 L${x} 21 L${x + 4} 13 Z`, c, 1.3); },
  };
  NM.partieNeuve = () => ({ vie: null, coeursPlus: 0, niveaux: {}, jauge: 0, sommeil: 100, calme: 0, ronron: 0, dashs: 0 });
})();
